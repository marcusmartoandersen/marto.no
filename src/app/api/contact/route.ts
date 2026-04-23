import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  // Replace with your preferred email service (Resend, SendGrid, Nodemailer, etc.)
  // For now we log and return success so the form works end-to-end during development.
  console.log("Contact form submission:", { name, email, message });

  return NextResponse.json({ ok: true });
}
