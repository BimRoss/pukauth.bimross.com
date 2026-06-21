"use client";

import { useState } from "react";
import { FartRecorder } from "@/components/FartRecorder";

type LoginResult = {
  matched: boolean;
  username: string | null;
  score?: number;
  threshold?: number;
  reason?: string;
};

export default function LoginPage() {
  const [result, setResult] = useState<LoginResult | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  async function handleEmbedding(embedding: number[]) {
    setStatus("Сверяю с базой...");
    setResult(null);
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ embedding }),
    });
    const data: LoginResult = await res.json();
    setResult(data);
    setStatus(null);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Вход пуком</h1>
      <p className="text-slate-600 text-sm">
        Пукни. Сравним с сохранёнными профилями. Совпадение по косинусу ≥ 0.7 = ты.
      </p>
      <FartRecorder onEmbedding={handleEmbedding} label="Пукни" />
      {status && <p className="text-center text-sm">{status}</p>}
      {result && (
        <div className="rounded-lg p-4 bg-white border border-slate-200">
          {result.matched ? (
            <p className="text-2xl">
              ✅ Привет, <span className="font-black">{result.username}</span>!
              <span className="block text-sm text-slate-500 mt-1">
                Совпадение: {result.score}
              </span>
            </p>
          ) : (
            <p className="text-lg">
              ❌ Не узнал.
              {result.reason && (
                <span className="block text-sm text-slate-500 mt-1">
                  {result.reason}
                </span>
              )}
              {result.score !== undefined && (
                <span className="block text-sm text-slate-500 mt-1">
                  Лучший score: {result.score}, нужен ≥ {result.threshold}
                </span>
              )}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
