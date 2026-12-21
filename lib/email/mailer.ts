import { connect } from "cloudflare:sockets";
import { env } from "cloudflare:workers";
import {
  buildGoogleCalendarTemplateUrl,
  buildIcsInvite,
  type CalendarEventInput,
} from "@/lib/calendar/google-calendar";

interface MailAttachment {
  filename: string;
  contentType: string;
  content: string;
}

interface SendMailOptions {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  attachments?: MailAttachment[];
}

export interface ContactEmailData {
  submissionId: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  createdAt: string;
}

export interface BookingEmailData {
  bookingId: string;
  title: string;
  meetingType: string;
  durationMinutes: number;
  startTimeIso: string;
  endTimeIso: string;
  timezone: string;
  attendeeName: string;
  attendeeEmail: string;
  attendeePhone: string | null;
  notes: string;
  location: string;
  meetLink?: string | null;
  calendarEventCreated?: boolean;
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

function wrapBase64(b64: string): string {
  return b64.match(/.{1,76}/g)?.join("\r\n") || b64;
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

    const hasAttachments = Boolean(options.attachments && options.attachments.length > 0);
    const mixedBoundary = `----=_Mixed_${crypto.randomUUID().replace(/-/g, "")}`;
    const altBoundary = `----=_Alt_${crypto.randomUUID().replace(/-/g, "")}`;
    const safeSubject = `=?UTF-8?B?${encodeBase64Utf8(options.subject)}?=`;

    const headers = [
      `From: "Shubhadip Bhowmik" <${creds.user}>`,
      `To: <${options.to}>`,
      ...(options.replyTo ? [`Reply-To: <${options.replyTo}>`] : []),
      `Subject: ${safeSubject}`,
      `Date: ${new Date().toUTCString()}`,
      `Message-ID: <${crypto.randomUUID()}@shubhadipbhowmik.in>`,
      "MIME-Version: 1.0",
      hasAttachments
        ? `Content-Type: multipart/mixed; boundary="${mixedBoundary}"`
        : `Content-Type: multipart/alternative; boundary="${altBoundary}"`,
    ];

    const altSection = [
      `--${altBoundary}`,
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      dotStuffBody(options.text),
      "",
      `--${altBoundary}`,
      "Content-Type: text/html; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
      "",
      dotStuffBody(options.html),
      "",
      `--${altBoundary}--`,
    ];

    const bodyLines: string[] = [...headers, ""];

    if (hasAttachments) {
      bodyLines.push(`--${mixedBoundary}`);
      bodyLines.push(`Content-Type: multipart/alternative; boundary="${altBoundary}"`);
      bodyLines.push("");
      bodyLines.push(...altSection);
      bodyLines.push("");

      for (const att of options.attachments || []) {
        bodyLines.push(`--${mixedBoundary}`);
        bodyLines.push(`Content-Type: ${att.contentType}; name="${att.filename}"`);
        bodyLines.push("Content-Transfer-Encoding: base64");
        bodyLines.push(`Content-Disposition: attachment; filename="${att.filename}"`);
        bodyLines.push("");
        bodyLines.push(wrapBase64(encodeBase64Utf8(att.content)));
        bodyLines.push("");
      }
      bodyLines.push(`--${mixedBoundary}--`);
    } else {
      bodyLines.push(...altSection);
    }

    bodyLines.push(".");
    bodyLines.push("");

    await writer.write(encoder.encode(bodyLines.join("\r\n")));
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

function formatBookingWindow(isoStart: string, isoEnd: string, timeZone: string): string {
  try {
    const start = new Date(isoStart);
    const end = new Date(isoEnd);
    const datePart = new Intl.DateTimeFormat("en-IN", {
      timeZone,
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(start);
    const startTimePart = new Intl.DateTimeFormat("en-IN", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(start);
    const endTimePart = new Intl.DateTimeFormat("en-IN", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(end);
    return `${datePart}, ${startTimePart} - ${endTimePart}`;
  } catch {
    return `${isoStart} - ${isoEnd}`;
  }
}

const RESPONSIVE_EMAIL_HEAD = `
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style type="text/css">
    body, table, td { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
    .email-wrap { padding: 24px 12px !important; }
    .email-card { width: 100% !important; max-width: 600px !important; }
    .email-pad { padding: 24px 28px !important; }
    .email-foot { padding: 16px 28px !important; }
    .btn-cell { display: inline-block; padding: 0 10px 10px 0; vertical-align: top; }
    @media only screen and (max-width: 600px) {
      .email-wrap { padding: 12px 6px !important; }
      .email-pad { padding: 18px 16px !important; }
      .email-foot { padding: 14px 16px !important; }
      .email-h1 { font-size: 20px !important; line-height: 26px !important; }
      .btn-cell { display: block !important; width: 100% !important; padding: 0 0 10px 0 !important; box-sizing: border-box !important; }
      .btn-link { display: block !important; width: 100% !important; text-align: center !important; box-sizing: border-box !important; }
    }
  </style>
`;

function renderButtonRow(
  buttons: Array<{ label: string; href: string; variant: "primary" | "secondary" }>
): string {
  const cells = buttons
    .map((btn) => {
      const style =
        btn.variant === "primary"
          ? "display:inline-block;padding:12px 20px;border-radius:8px;background-color:#5409DA;color:#FFFFFF;font-size:14px;font-weight:600;text-decoration:none;text-align:center;"
          : "display:inline-block;padding:11px 20px;border-radius:8px;border:1px solid #D8D2E8;background-color:#FFFFFF;color:#1D1929;font-size:14px;font-weight:600;text-decoration:none;text-align:center;";
      return `<td class="btn-cell"><a href="${escapeHtml(btn.href)}" class="btn-link" style="${style}">${escapeHtml(btn.label)}</a></td>`;
    })
    .join("");
  return `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin-top:22px;"><tr>${cells}</tr></table>`;
}

export function buildOwnerAlertHtml(data: ContactEmailData): string {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePhone = data.phone ? escapeHtml(data.phone) : "Not provided";
  const safeMsg = escapeHtml(data.message).replace(/\r?\n/g, "<br />");
  const dateStr = escapeHtml(formatDateIst(data.createdAt));

  return `<!doctype html>
<html>
  <head>${RESPONSIVE_EMAIL_HEAD}</head>
  <body style="margin:0;padding:0;background-color:#F8F7FC;color:#1D1929;-webkit-text-size-adjust:100%;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" class="email-wrap" style="background-color:#F8F7FC;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" class="email-card" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #E2DDF0;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="height:5px;background:linear-gradient(90deg,#5409DA 0%,#D97706 100%);font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:24px 28px;">
                <span style="display:inline-block;padding:4px 10px;border-radius:6px;background-color:#F3EEFE;color:#5409DA;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">New Portfolio Inquiry</span>
                <h1 class="email-h1" style="margin:14px 0 6px;font-size:22px;line-height:28px;color:#1D1929;">Message from ${safeName}</h1>
                <p style="margin:0 0 18px;font-size:13px;line-height:19px;color:#615C6E;">Submitted via shubhadipbhowmik.in on ${dateStr} (IST)</p>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8F7FC;border:1px solid #E2DDF0;border-radius:10px;">
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #E2DDF0;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Name</div>
                      <div style="font-size:15px;font-weight:600;color:#1D1929;margin-top:3px;word-break:break-word;">${safeName}</div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #E2DDF0;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Email</div>
                      <div style="font-size:15px;color:#5409DA;margin-top:3px;word-break:break-all;"><a href="mailto:${safeEmail}" style="color:#5409DA;text-decoration:none;font-weight:600;">${safeEmail}</a></div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Phone / WhatsApp</div>
                      <div style="font-size:15px;color:#1D1929;margin-top:3px;">${safePhone}</div>
                    </td>
                  </tr>
                </table>

                <div style="margin-top:16px;padding:16px;background-color:#FFFDF8;border:1px solid #FDE68A;border-radius:10px;">
                  <div style="font-size:11px;font-weight:700;color:#D97706;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Project / Message Details</div>
                  <div style="font-size:14px;line-height:22px;color:#1D1929;word-break:break-word;">${safeMsg}</div>
                </div>

                ${renderButtonRow([
                  { label: "Open Admin Inbox", href: "https://shubhadipbhowmik.in/admin/submissions", variant: "primary" },
                  { label: "Reply Directly", href: `mailto:${data.email}`, variant: "secondary" },
                ])}
              </td>
            </tr>
            <tr>
              <td class="email-foot" style="padding:14px 28px;background-color:#F8F7FC;border-top:1px solid #E2DDF0;font-size:12px;color:#615C6E;word-break:break-all;">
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
  <head>${RESPONSIVE_EMAIL_HEAD}</head>
  <body style="margin:0;padding:0;background-color:#F8F7FC;color:#1D1929;-webkit-text-size-adjust:100%;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" class="email-wrap" style="background-color:#F8F7FC;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" class="email-card" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #E2DDF0;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="height:5px;background:linear-gradient(90deg,#5409DA 0%,#D97706 100%);font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:24px 28px;">
                <span style="display:inline-block;padding:4px 10px;border-radius:6px;background-color:#F3EEFE;color:#5409DA;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">Message Received</span>
                <h1 class="email-h1" style="margin:14px 0 8px;font-size:22px;line-height:28px;color:#1D1929;">Thanks for reaching out, ${safeName}.</h1>
                <p style="margin:0 0 18px;font-size:15px;line-height:23px;color:#4B4659;">
                  I have received your message on my portfolio and will review it shortly. Expect a reply within 24 hours.
                </p>

                <div style="padding:16px;background-color:#F8F7FC;border:1px solid #E2DDF0;border-radius:10px;">
                  <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Copy of Your Message</div>
                  <div style="font-size:14px;line-height:22px;color:#1D1929;word-break:break-word;">${safeMsg}</div>
                </div>

                <p style="margin:18px 0 0;font-size:14px;line-height:21px;color:#4B4659;">
                  Want to talk live instead? Pick a 1:1 time slot directly on my calendar:
                </p>

                ${renderButtonRow([
                  { label: "Book a 1:1 Call", href: "https://shubhadipbhowmik.in/book-meeting/", variant: "primary" },
                  { label: "Explore Projects", href: "https://shubhadipbhowmik.in/projects/", variant: "secondary" },
                ])}
              </td>
            </tr>
            <tr>
              <td class="email-foot" style="padding:16px 28px;background-color:#F8F7FC;border-top:1px solid #E2DDF0;font-size:12px;line-height:19px;color:#615C6E;">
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

export function buildBookingOwnerHtml(
  data: BookingEmailData,
  gcalTemplateUrl: string
): string {
  const safeName = escapeHtml(data.attendeeName);
  const safeEmail = escapeHtml(data.attendeeEmail);
  const safePhone = data.attendeePhone ? escapeHtml(data.attendeePhone) : "Not provided";
  const istWindow = escapeHtml(
    formatBookingWindow(data.startTimeIso, data.endTimeIso, "Asia/Kolkata")
  );
  const attendeeWindow = escapeHtml(
    formatBookingWindow(data.startTimeIso, data.endTimeIso, data.timezone || "Asia/Kolkata")
  );
  const safeNotes = data.notes
    ? escapeHtml(data.notes).replace(/\r?\n/g, "<br />")
    : "No extra notes provided.";

  return `<!doctype html>
<html>
  <head>${RESPONSIVE_EMAIL_HEAD}</head>
  <body style="margin:0;padding:0;background-color:#F8F7FC;color:#1D1929;-webkit-text-size-adjust:100%;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" class="email-wrap" style="background-color:#F8F7FC;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" class="email-card" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #E2DDF0;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="height:5px;background:linear-gradient(90deg,#5409DA 0%,#D97706 100%);font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:24px 28px;">
                <span style="display:inline-block;padding:4px 10px;border-radius:6px;background-color:#FFF4E6;color:#D97706;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">New 1:1 Meeting Booked</span>
                <h1 class="email-h1" style="margin:14px 0 6px;font-size:22px;line-height:28px;color:#1D1929;">${escapeHtml(data.title)}</h1>
                <p style="margin:0 0 18px;font-size:14px;line-height:20px;color:#615C6E;">${istWindow} (IST)</p>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8F7FC;border:1px solid #E2DDF0;border-radius:10px;">
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #E2DDF0;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Attendee</div>
                      <div style="font-size:15px;font-weight:600;color:#1D1929;margin-top:3px;">${safeName}</div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #E2DDF0;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Email &amp; Phone</div>
                      <div style="font-size:14px;color:#1D1929;margin-top:3px;word-break:break-all;">
                        <a href="mailto:${safeEmail}" style="color:#5409DA;font-weight:600;text-decoration:none;">${safeEmail}</a><br />
                        ${safePhone}
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #E2DDF0;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Schedule (${data.durationMinutes} min)</div>
                      <div style="font-size:14px;color:#1D1929;margin-top:3px;">
                        <strong>IST:</strong> ${istWindow}<br />
                        <strong>Guest (${escapeHtml(data.timezone)}):</strong> ${attendeeWindow}
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Google Calendar Sync</div>
                      <div style="font-size:14px;color:#1D1929;margin-top:3px;">
                        ${
                          data.calendarEventCreated
                            ? "Added directly to Google Calendar"
                            : "Attached as invite.ics (click Add to Google Calendar below)"
                        }
                        ${
                          data.meetLink
                            ? `<br /><a href="${escapeHtml(data.meetLink)}" style="color:#5409DA;font-weight:600;">${escapeHtml(data.meetLink)}</a>`
                            : ""
                        }
                      </div>
                    </td>
                  </tr>
                </table>

                <div style="margin-top:16px;padding:16px;background-color:#FFFDF8;border:1px solid #FDE68A;border-radius:10px;">
                  <div style="font-size:11px;font-weight:700;color:#D97706;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Agenda / Notes</div>
                  <div style="font-size:14px;line-height:22px;color:#1D1929;word-break:break-word;">${safeNotes}</div>
                </div>

                ${renderButtonRow([
                  { label: "Add to Google Calendar", href: gcalTemplateUrl, variant: "primary" },
                  { label: "Reply to Guest", href: `mailto:${data.attendeeEmail}`, variant: "secondary" },
                ])}
              </td>
            </tr>
            <tr>
              <td class="email-foot" style="padding:14px 28px;background-color:#F8F7FC;border-top:1px solid #E2DDF0;font-size:12px;color:#615C6E;word-break:break-all;">
                Booking ID: ${escapeHtml(data.bookingId)}
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function buildBookingAttendeeHtml(
  data: BookingEmailData,
  gcalTemplateUrl: string
): string {
  const safeName = escapeHtml(data.attendeeName);
  const localWindow = escapeHtml(
    formatBookingWindow(data.startTimeIso, data.endTimeIso, data.timezone || "Asia/Kolkata")
  );
  const istWindow = escapeHtml(
    formatBookingWindow(data.startTimeIso, data.endTimeIso, "Asia/Kolkata")
  );

  return `<!doctype html>
<html>
  <head>${RESPONSIVE_EMAIL_HEAD}</head>
  <body style="margin:0;padding:0;background-color:#F8F7FC;color:#1D1929;-webkit-text-size-adjust:100%;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" class="email-wrap" style="background-color:#F8F7FC;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" class="email-card" style="max-width:600px;width:100%;background-color:#FFFFFF;border:1px solid #E2DDF0;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="height:5px;background:linear-gradient(90deg,#5409DA 0%,#D97706 100%);font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td class="email-pad" style="padding:24px 28px;">
                <span style="display:inline-block;padding:4px 10px;border-radius:6px;background-color:#F3EEFE;color:#5409DA;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">Meeting Confirmed</span>
                <h1 class="email-h1" style="margin:14px 0 8px;font-size:22px;line-height:28px;color:#1D1929;">You are booked with Shubhadip, ${safeName}.</h1>
                <p style="margin:0 0 18px;font-size:15px;line-height:23px;color:#4B4659;">
                  Your 1:1 session is confirmed. I have attached a calendar invite (invite.ics) to this email so you can save it to your calendar.
                </p>

                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8F7FC;border:1px solid #E2DDF0;border-radius:10px;">
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #E2DDF0;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Session</div>
                      <div style="font-size:15px;font-weight:600;color:#1D1929;margin-top:3px;">${escapeHtml(data.title)} (${data.durationMinutes} min)</div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #E2DDF0;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">When</div>
                      <div style="font-size:14px;color:#1D1929;margin-top:3px;">
                        ${localWindow} (${escapeHtml(data.timezone)})<br />
                        <span style="color:#615C6E;font-size:12px;">Host time: ${istWindow} (IST)</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;">
                      <div style="font-size:11px;font-weight:700;color:#615C6E;text-transform:uppercase;letter-spacing:0.06em;">Location</div>
                      <div style="font-size:14px;color:#1D1929;margin-top:3px;">
                        ${escapeHtml(data.meetLink || data.location)}
                      </div>
                    </td>
                  </tr>
                </table>

                ${renderButtonRow([
                  { label: "Add to Google Calendar", href: gcalTemplateUrl, variant: "primary" },
                  ...(data.meetLink
                    ? [{ label: "Join Meeting Link", href: data.meetLink, variant: "secondary" as const }]
                    : [{ label: "Visit Portfolio", href: "https://shubhadipbhowmik.in/", variant: "secondary" as const }]),
                ])}
              </td>
            </tr>
            <tr>
              <td class="email-foot" style="padding:16px 28px;background-color:#F8F7FC;border-top:1px solid #E2DDF0;font-size:12px;line-height:19px;color:#615C6E;">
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

export async function dispatchBookingEmails(data: BookingEmailData): Promise<{
  ownerSent: boolean;
  attendeeSent: boolean;
  errors: string[];
}> {
  const creds = getSmtpConfig();
  if (!creds) {
    return {
      ownerSent: false,
      attendeeSent: false,
      errors: ["SMTP credentials are not configured."],
    };
  }

  const eventInput: CalendarEventInput = {
    bookingId: data.bookingId,
    title: data.title,
    description: `1:1 Session with ${data.attendeeName} (${data.attendeeEmail})${
      data.attendeePhone ? `\nPhone: ${data.attendeePhone}` : ""
    }${data.notes ? `\n\nAgenda:\n${data.notes}` : ""}`,
    startTimeIso: data.startTimeIso,
    endTimeIso: data.endTimeIso,
    attendeeName: data.attendeeName,
    attendeeEmail: data.attendeeEmail,
    ownerEmail: creds.user,
    location: data.meetLink || data.location,
  };

  const icsContent = buildIcsInvite(eventInput);
  const gcalTemplateUrl = buildGoogleCalendarTemplateUrl(eventInput);
  const istWindow = formatBookingWindow(data.startTimeIso, data.endTimeIso, "Asia/Kolkata");

  const attachments: MailAttachment[] = [
    {
      filename: "invite.ics",
      contentType: "text/calendar; method=REQUEST; charset=UTF-8",
      content: icsContent,
    },
  ];

  const errors: string[] = [];
  const ownerPromise = sendMailViaGmailSmtp({
    to: creds.user,
    replyTo: data.attendeeEmail,
    subject: `New 1:1 Booking: ${data.attendeeName} (${istWindow})`,
    html: buildBookingOwnerHtml(data, gcalTemplateUrl),
    text: `New 1:1 Meeting Booked\nTitle: ${data.title}\nWhen: ${istWindow} (IST)\nAttendee: ${data.attendeeName} (${data.attendeeEmail})\nPhone: ${data.attendeePhone || "Not provided"}\nNotes: ${data.notes || "None"}\nAdd to Google Calendar: ${gcalTemplateUrl}`,
    attachments,
  });

  const attendeePromise = sendMailViaGmailSmtp({
    to: data.attendeeEmail,
    replyTo: creds.user,
    subject: `Confirmed: ${data.title} with Shubhadip Bhowmik`,
    html: buildBookingAttendeeHtml(data, gcalTemplateUrl),
    text: `Hi ${data.attendeeName},\n\nYour 1:1 session with Shubhadip Bhowmik is confirmed!\nSession: ${data.title} (${data.durationMinutes} min)\nWhen: ${istWindow} (IST)\nLocation: ${data.meetLink || data.location}\n\nAdd to Google Calendar: ${gcalTemplateUrl}`,
    attachments,
  });

  const [ownerRes, attendeeRes] = await Promise.allSettled([ownerPromise, attendeePromise]);

  if (ownerRes.status === "rejected") {
    errors.push(`Owner booking email failed: ${String(ownerRes.reason)}`);
  }
  if (attendeeRes.status === "rejected") {
    errors.push(`Attendee booking email failed: ${String(attendeeRes.reason)}`);
  }

  return {
    ownerSent: ownerRes.status === "fulfilled",
    attendeeSent: attendeeRes.status === "fulfilled",
    errors,
  };
}
