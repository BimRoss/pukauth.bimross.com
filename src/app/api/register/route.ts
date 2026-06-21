import { NextResponse } from "next/server";
import { createUser, getUserByName } from "@/lib/db";

export async function POST(req: Request) {
  let body: { username?: string; embedding?: number[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }
  const { username, embedding } = body;
  if (!username || typeof username !== "string" || username.length > 32) {
    return NextResponse.json({ error: "username required, max 32 chars" }, { status: 400 });
  }
  if (!Array.isArray(embedding) || embedding.length === 0) {
    return NextResponse.json({ error: "embedding required" }, { status: 400 });
  }
  if (getUserByName(username)) {
    return NextResponse.json({ error: "username taken" }, { status: 409 });
  }
  const user = createUser(username, embedding);
  return NextResponse.json({ id: user.id, username: user.username });
}
