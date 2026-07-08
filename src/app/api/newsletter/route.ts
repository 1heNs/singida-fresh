import { NextRequest, NextResponse } from "next/server";
import { sendEmail } from "@/lib/email";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const email = typeof body.email === "string" ? body.email.trim() : "";

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
  }

  await sendEmail({
    subject: "New Newsletter Signup — Singida Fresh",
    html: `
      <div style="font-family:sans-serif;max-width:520px;margin:0 auto">
        <h2 style="color:#123B22">New Newsletter Signup</h2>
        <p><strong>Email:</strong> ${email}</p>
      </div>
    `,
  });

  return NextResponse.json({ success: true });
}
