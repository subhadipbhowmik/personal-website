import { connect } from "cloudflare:sockets";
import { env } from "cloudflare:workers";

interface SendMailOptions {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export interface ContactEmailData {
  submissionId: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  createdAt: string;
}

function getSmtpConfig(): { user: string; pass: string } | null {
  const workerEnv = env as unknown as Record<string, string | undefined>;
  const user = (workerEnv.SMTP_USER || process.env.SMTP_USER || "").trim();
  const pass = (workerEnv.SMTP_PASS || process.env.SMTP_PASS || "").replace(/\s+/g, "").trim();
  if (!user || !pass) return null;
  return { user, pass };
}

function encodeBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function dotStuffBody(raw: string): string {
  return raw
    .replace(/\r?\n/g, "\r\n")
    .split("\r\n")
    .map((line) => (line.startsWith(".") ? `.${line}` : line))
    .join("\r\n");
}

class SmtpLineReader {
  private reader: ReadableStreamDefaultReader<Uint8Array>;
  private buffer = "";
  private decoder = new TextDecoder();

  constructor(readable: ReadableStream<Uint8Array>) {
    this.reader = readable.getReader();
  }

  async readResponse(expectedPrefix: string): Promise<string> {
    const lines: string[] = [];
    while (true) {
      let newlineIdx = this.buffer.indexOf("\n");
      while (newlineIdx === -1) {
        const { value, done } = await this.reader.read();
        if (done) {
          throw new Error(`SMTP connection closed while waiting for ${expectedPrefix}`);
        }
        this.buffer += this.decoder.decode(value, { stream: true });
        newlineIdx = this.buffer.indexOf("\n");
      }

      const line = this.buffer.slice(0, newlineIdx).replace(/\r$/, "");
      this.buffer = this.buffer.slice(newlineIdx + 1);
      lines.push(line);

      // Multiline SMTP responses use "XXX-", final line uses "XXX "
      if (/^\d{3}( |$)/.test(line)) {
        const code = line.slice(0, 3);
        if (!code.startsWith(expectedPrefix)) {
          throw new Error(`SMTP unexpected response (${expectedPrefix}): ${lines.join(" | ")}`);
        }
        return lines.join("\n");
      }
    }
  }

  async release(): Promise<void> {
    try {
      await this.reader.cancel();
    } catch {
      // ignore cleanup errors
    }
  }
}

export async function sendMailViaGmailSmtp(options: SendMailOptions): Promise<void> {
  const creds = getSmtpConfig();
  if (!creds) {
    throw new Error("SMTP credentials (SMTP_USER / SMTP_PASS) are missing.");
  }

  const socket = connect(
    { hostname: "smtp.gmail.com", port: 465 },
    { secureTransport: "on", allowHalfOpen: false }
  );
  const writer = socket.writable.getWriter();
  const reader = new SmtpLineReader(socket.readable);
  const encoder = new TextEncoder();

  const sendLine = async (line: string) => {
    await writer.write(encoder.encode(`${line}\r\n`));
  };

  try {
    await reader.readResponse("220");
    await sendLine("EHLO shubhadipbhowmik.in");
    await reader.readResponse("250");

    await sendLine("AUTH LOGIN");
    await reader.readResponse("334");
    await sendLine(encodeBase64Utf8(creds.user));
    await reader.readResponse("334");
    await sendLine(encodeBase64Utf8(creds.pass));
    await reader.readResponse("235");

    await sendLine(`MAIL FROM:<${creds.user}>`);
    await reader.readResponse("250");

    await sendLine(`RCPT TO:<${options.to}>`);
    await reader.readResponse("250");

    await sendLine("DATA");
    await reader.readResponse("354");

    const boundary = `----=_Part_${crypto.randomUUID().replace(/-/g, "")}`;
    const safeSubject = `=?UTF-8?B?${encodeBase64Utf8(options.subject)}?=`;
    const headers = [
      `From: "Shubhadip Bhowmik" <${creds.user}>`,
      `To: <${options.to}>`,
      ...(options.replyTo ? [`Reply-To: <${options.replyTo}>`] : []),
      `Subject: ${safeSubject}`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${crypto.randomUUID()}@shubhadipbhowmik.in>`,
      "MIME-Version: 1.0",
      `Content-Type: multipart/alternative; boundary="${boundary}"`,
    ];

    const mimeMessage = [
      ...headers,
      "",
      `--${boundary}`,
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      dotStuffBody(options.text),
      "",
      `--${boundary}`,
      "Content-Type: text/html; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      dotStuffBody(options.html),
      "",
      `--${boundary}--`,
      ".",
      "",
    ].join("\r\n");

    await writer.write(encoder.encode(mimeMessage));
    await reader.readResponse("250");

    await sendLine("QUIT");
  } finally {
    await reader.release();
    try {
      writer.releaseLock();
    } catch {
      // ignore
    }
    try {
      await socket.close();
    } catch {
      // ignore
    }
  }
}

function formatDateIst(iso: string): string {
  try {
    return new Date(iso).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export function buildOwnerAlertHtml(data: ContactEmailData): string {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePhone = data.phone ? escapeHtml(data.phone) : "Not provided";
  const safeMsg = escapeHtml(data.message).replace(/\r?\n/g, "<br />");
  const dateStr = escapeHtml(formatDateIst(data.createdAt));

  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background-color:#F8F7FC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1D1929;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8F7FC;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #E2DDF0;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="height:5px;background:linear-gradient(90deg,#5409DA 0%,#D97706 100%);"></td>
            </tr>
            <tr>
              <td style="padding:28px 32px 16px;">
                <span style="display:inline-block;padding:4px 10px;border-radius:6px;background-color:#F3EEFE;color:#5409DA;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">New Portfolio Inquiry</span>
                <h1 style="margin:14px 0 6px;font-size:22px;line-height:28px;color:#1D1929;">Message from ${safeName}</h1>
                <p style="margin:0;font-size:13px;color:#615C6E;">Submitted via shubhadipbhowmik.in on ${dateStr} (IST)</p>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 32px 24px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8F7FC;border:1px solid #E2DDF0;border-radius:10px;">
                  <tr>
                    <td style="padding:14px 18px;border-bottom:1px solid #E2DDF0;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Name</div>
                      <div style="font-size:15px;font-weight:600;color:#1D1929;margin-top:3px;">${safeName}</div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 18px;border-bottom:1px solid #E2DDF0;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Email</div>
                      <div style="font-size:15px;color:#5409DA;margin-top:3px;"><a href="mailto:${safeEmail}" style="color:#5409DA;text-decoration:none;font-weight:600;">${safeEmail}</a></div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 18px;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Phone / WhatsApp</div>
                      <div style="font-size:15px;color:#1D1929;margin-top:3px;">${safePhone}</div>
                    </td>
                  </tr>
                </table>

                <div style="margin-top:18px;padding:18px;background-color:#FFFDF8;border:1px solid #FDE68A;border-radius:10px;">
                  <div style="font-size:11px;font-weight:700;color:#D97706;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Project / Message Details</div>
                  <div style="font-size:14px;line-height:22px;color:#1D1929;">${safeMsg}</div>
                </div>

                <div style="margin-top:24px;">
                  <a href="https://shubhadipbhowmik.in/admin/submissions" style="display:inline-block;padding:11px 20px;border-radius:8px;background-color:#5409DA;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;">Open Admin Inbox</a>
                  <a href="mailto:${safeEmail}" style="display:inline-block;margin-left:10px;padding:11px 20px;border-radius:8px;border:1px solid #E2DDF0;background-color:#FFFFFF;color:#1D1929;font-size:13px;font-weight:600;text-decoration:none;">Reply Directly</a>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px;background-color:#F8F7FC;border-top:1px solid #E2DDF0;font-size:12px;color:#615C6E;">
                Ref ID: ${escapeHtml(data.submissionId)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildVisitorConfirmHtml(data: ContactEmailData): string {
  const safeName = escapeHtml(data.name);
  const safeMsg = escapeHtml(data.message).replace(/\r?\n/g, "<br />");

  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background-color:#F8F7FC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1D1929;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8F7FC;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #E2DDF0;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="height:5px;background:linear-gradient(90deg,#5409DA 0%,#D97706 100%);"></td>
            </tr>
            <tr>
              <td style="padding:30px 32px 16px;">
                <span style="display:inline-block;padding:4px 10px;border-radius:6px;background-color:#F3EEFE;color:#5409DA;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">Message Received</span>
                <h1 style="margin:14px 0 8px;font-size:22px;line-height:28px;color:#1D1929;">Thanks for reaching out, ${safeName}.</h1>
                <p style="margin:0;font-size:15px;line-height:23px;color:#4B4659;">
                  I have received your message on my portfolio and will review it shortly. Expect a reply within 24 hours.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 32px 26px;">
                <div style="margin-top:12px;padding:18px;background-color:#F8F7FC;border:1px solid #E2DDF0;border-radius:10px;">
                  <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Copy of Your Message</div>
                  <div style="font-size:14px;line-height:22px;color:#1D1929;">${safeMsg}</div>
                </div>

                <p style="margin:22px 0 12px;font-size:14px;color:#4B4659;">
                  Need a quick discussion right away? You can book a 1:1 call or ping me on WhatsApp:
                </p>

                <div>
                  <a href="https://topmate.io/shubhadip_bhowmik" style="display:inline-block;padding:10px 18px;border-radius:8px;background-color:#5409DA;color:#FFFFFF;font-size:13px;font-weight:600;text-decoration:none;">Book a 1:1 Call</a>
                  <a href="https://shubhadipbhowmik.in/projects" style="display:inline-block;margin-left:10px;padding:10px 18px;border-radius:8px;border:1px solid #E2DDF0;background-color:#FFFFFF;color:#1D1929;font-size:13px;font-weight:600;text-decoration:none;">Explore Projects</a>
                </div>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 32px;background-color:#F8F7FC;border-top:1px solid #E2DDF0;font-size:12px;color:#615C6E;">
                Best regards,<br />
                <strong style="color:#1D1929;">Shubhadip Bhowmik</strong> - Web Developer &amp; Designer
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function dispatchContactEmails(data: ContactEmailData): Promise<{
  ownerSent: boolean;
  visitorSent: boolean;
  errors: string[];
}> {
  const creds = getSmtpConfig();
  if (!creds) {
    return {
      ownerSent: false,
      visitorSent: false,
      errors: ["SMTP credentials are not configured."],
    };
  }

  const errors: string[] = [];
  const ownerPromise = sendMailViaGmailSmtp({
    to: creds.user,
    replyTo: data.email,
    subject: `New Portfolio Inquiry from ${data.name}`,
    html: buildOwnerAlertHtml(data),
    text: `New Portfolio Inquiry\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "Not provided"}\nDate: ${data.createdAt}\n\nMessage:\n${data.message}`,
  });

  const visitorPromise = sendMailViaGmailSmtp({
    to: data.email,
    replyTo: creds.user,
    subject: "Thanks for contacting Shubhadip Bhowmik",
    html: buildVisitorConfirmHtml(data),
    text: `Hi ${data.name},\n\nThanks for reaching out via shubhadipbhowmik.in! I received your message and will reply shortly.\n\nCopy of your message:\n${data.message}\n\nBest regards,\nShubhadip Bhowmik`,
  });

  const [ownerRes, visitorRes] = await Promise.allSettled([ownerPromise, visitorPromise]);

  if (ownerRes.status === "rejected") {
    errors.push(`Owner email failed: ${String(ownerRes.reason)}`);
  }
  if (visitorRes.status === "rejected") {
    errors.push(`Visitor confirmation failed: ${String(visitorRes.reason)}`);
  }

  return {
    ownerSent: ownerRes.status === "fulfilled",
    visitorSent: visitorRes.status === "fulfilled",
    errors,
  };
}
