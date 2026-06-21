import { NextResponse } from "next/server";
import { allUsers } from "@/lib/db";
import { cosineSimilarity } from "@/lib/vector";

const MATCH_THRESHOLD = 0.7;

export async function POST(req: Request) {
  let body: { embedding?: number[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }
  const { embedding } = body;
  if (!Array.isArray(embedding) || embedding.length === 0) {
    return NextResponse.json({ error: "embedding required" }, { status: 400 });
  }

  const users = allUsers();
  if (users.length === 0) {
    return NextResponse.json({ matched: false, reason: "no users registered yet" });
  }

  let bestUser = users[0];
  let bestScore = -Infinity;
  for (const u of users) {
    const score = cosineSimilarity(embedding, u.embedding);
    if (score > bestScore) {
      bestScore = score;
      bestUser = u;
    }
  }

  const matched = bestScore >= MATCH_THRESHOLD;
  return NextResponse.json({
    matched,
    username: matched ? bestUser.username : null,
    score: Number(bestScore.toFixed(4)),
    threshold: MATCH_THRESHOLD,
  });
}
