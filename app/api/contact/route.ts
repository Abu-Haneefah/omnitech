import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/src/lib/contact-schema";

const attempts = new Map<string, { count: number; expires: number }>();

export async function POST(request: NextRequest) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 }); }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please check the form fields and try again." }, { status: 400 });
  if (parsed.data.website) return new NextResponse(null, { status: 204 });

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
  const now = Date.now();
  const record = attempts.get(ip);
  if (record && record.expires > now && record.count >= 5) {
    return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }
  attempts.set(ip, record && record.expires > now ? { count: record.count + 1, expires: record.expires } : { count: 1, expires: now + 10 * 60 * 1000 });

  const apiKey = process.env.BREVO_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return NextResponse.json({ error: "Email delivery is not configured yet." }, { status: 503 });

  let response: Response;
  try {
    response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        sender: { name: "OmniTech", email: from },
        to: [{ email: to }],
        replyTo: { email: parsed.data.email },
        subject: `New project inquiry: ${parsed.data.service}`,
        textContent: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nPhone: ${parsed.data.phone || "Not provided"}\nService: ${parsed.data.service}\n\nMessage:\n${parsed.data.message}`,
      }),
    });
  } catch {
    return NextResponse.json({ error: "We could not reach the email service. Please use the email or WhatsApp option." }, { status: 502 });
  }
  if (!response.ok) return NextResponse.json({ error: "We could not send that message right now. Please use the email or WhatsApp option." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
