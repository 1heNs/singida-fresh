import { NextRequest, NextResponse } from "next/server";
import { createSessionToken, getAdminCredentials, SESSION_COOKIE } from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  const { username, password } = await request.json();
  const credentials = getAdminCredentials();

  if (username !== credentials.username || password !== credentials.password) {
    return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(SESSION_COOKIE, createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}
