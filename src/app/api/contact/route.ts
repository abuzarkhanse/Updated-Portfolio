import nodemailer from "nodemailer";

export const runtime = "nodejs";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const field = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  // Hidden from people, so only bots fill it in. Pretend it worked.
  if (field(body?.website, 200)) return Response.json({ success: true });

  const name = field(body?.name, 100).replace(/[\r\n]+/g, " ");
  const email = field(body?.email, 200);
  const message = field(body?.message, 5000);

  if (!name || !message || !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)) {
    return Response.json({ success: false, error: "Please fill in every field." }, { status: 400 });
  }

  const { EMAIL_USER, EMAIL_PASS, EMAIL_TO } = process.env;
  if (!EMAIL_USER || !EMAIL_PASS) {
    console.error("Contact form: EMAIL_USER or EMAIL_PASS is not set");
    return Response.json({ success: false, error: "Email is not configured." }, { status: 503 });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    });
    await transporter.sendMail({
      from: EMAIL_USER,
      to: EMAIL_TO || EMAIL_USER,
      replyTo: { name, address: email },
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact form: sending failed", error);
    return Response.json({ success: false, error: "The message could not be sent." }, { status: 502 });
  }
}
