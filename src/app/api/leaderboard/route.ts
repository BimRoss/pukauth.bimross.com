import { NextResponse } from "next/server";
import { allUsers } from "@/lib/db";
import { centroid, rarity } from "@/lib/vector";

export async function GET() {
  const users = allUsers();
  if (users.length === 0) {
    return NextResponse.json({ entries: [], total: 0 });
  }
  const c = centroid(users.map((u) => u.embedding));
  if (!c) return NextResponse.json({ entries: [], total: 0 });

  const entries = users
    .map((u) => ({
      username: u.username,
      rarity: Number(rarity(u.embedding, c).toFixed(4)),
      created_at: u.created_at,
    }))
    .sort((a, b) => b.rarity - a.rarity)
    .slice(0, 10);

  return NextResponse.json({ entries, total: users.length });
}
