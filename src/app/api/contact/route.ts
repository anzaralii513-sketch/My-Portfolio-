import { Resend } from "resend";
import { z } from "zod";

/* ─── Resend client is created once at module level — server-only file ─── */
const resend = new Resend(process.env.RESEND_API_KEY);

const bodySchema = z.object({
  name:     z.string().min(2),
  email:    z.string().email(),
  subject:  z.string().min(4),
  message:  z.string().min(20),
  honeypot: z.string().max(0), // must be empty; bots usually fill this
});

export async function POST(req: Request): Promise<Response> {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(raw);
  if (!parsed.success) {
    /* Intentionally vague — don't leak validation details for honeypot */
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const { name, email, subject, message } = parsed.data;

  const { error } = await resend.emails.send({
    /* TODO: Anzar — replace with a verified sender domain once DNS is set up.
       Until then, onboarding@resend.dev only delivers to the Resend account owner. */
    from:    "Portfolio Contact <onboarding@resend.dev>",
    to:      [process.env.CONTACT_TO_EMAIL!],
    subject: `[Portfolio] ${subject}`,
    replyTo: email,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      `Message:`,
      message,
    ].join("\n"),
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return Response.json({ error: "Failed to send email" }, { status: 500 });
  }

  return Response.json({ ok: true });
}
