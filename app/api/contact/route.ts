import { env } from "cloudflare:workers";
import { dispatchContactEmails } from "@/lib/email/mailer";

interface ContactRequestPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  company?: unknown;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request): Promise<Response> {
  try {
    let body: ContactRequestPayload;
    try {
      body = (await request.json()) as ContactRequestPayload;
    } catch {
      return Response.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    // Silently accept bot honeypot submissions without storing
    if (typeof body.company === "string" && body.company.trim().length > 0) {
      return Response.json({ ok: true });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone =
      typeof body.phone === "string" && body.phone.trim().length > 0
        ? body.phone.trim()
        : null;
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2 || name.length > 120) {
      return Response.json(
        { ok: false, error: "Please enter a valid name (2-120 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_PATTERN.test(email) || email.length > 160) {
      return Response.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (phone !== null && phone.length > 40) {
      return Response.json(
        { ok: false, error: "Phone number must be under 40 characters." },
        { status: 400 }
      );
    }

    if (message.length < 5 || message.length > 3000) {
      return Response.json(
        { ok: false, error: "Please write a message (5-3000 characters)." },
        { status: 400 }
      );
    }

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    const userAgent = request.headers.get("user-agent")?.slice(0, 300) ?? null;

    await env.DB.prepare(
      `INSERT INTO contact_submissions (id, name, email, phone, message, user_agent, status, admin_notes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, 'New', '', ?, ?)`
    )
      .bind(id, name, email, phone, message, userAgent, createdAt, createdAt)
      .run();

    // Send alert email to owner + confirmation email to visitor cleanly
    try {
      const emailResult = await dispatchContactEmails({
        submissionId: id,
        name,
        email,
        phone,
        message,
        createdAt,
      });
      console.log(
        JSON.stringify({
          event: "contact_submission_saved",
          id,
          hasPhone: phone !== null,
          ownerSent: emailResult.ownerSent,
          visitorSent: emailResult.visitorSent,
          emailErrors: emailResult.errors,
          createdAt,
        })
      );
    } catch (mailErr) {
      console.error("CONTACT_EMAIL_DISPATCH_ERROR:", mailErr);
    }

    return Response.json({ ok: true, id }, { status: 201 });
  } catch (err) {
    console.error(
      JSON.stringify({
        event: "contact_submission_failed",
        error: err instanceof Error ? err.message : String(err),
      })
    );

    return Response.json(
      { ok: false, error: "Unable to save your message right now. Please try again." },
      { status: 500 }
    );
  }
}
