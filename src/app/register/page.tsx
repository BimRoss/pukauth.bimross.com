"use client";

import { useState } from "react";
import { FartRecorder } from "@/components/FartRecorder";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleEmbedding(embedding: number[]) {
    if (!username.trim()) {
      setStatus("Сначала введи имя");
      return;
    }
    setStatus("Отправляю...");
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username: username.trim(), embedding }),
    });
    const data = await res.json();
    if (!res.ok) {
      setStatus(`Ошибка: ${data.error}`);
      return;
    }
    setStatus(`Готово! ${data.username} зарегистрирован.`);
    setDone(true);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Регистрация пуком</h1>
      <input
        type="text"
        placeholder="Имя"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        disabled={done}
        className="w-full px-4 py-3 rounded-lg border border-slate-300 disabled:bg-slate-100"
        maxLength={32}
      />
      {!done && (
        <FartRecorder onEmbedding={handleEmbedding} label="Пукни" />
      )}
      {status && <p className="text-center text-sm">{status}</p>}
      {done && (
        <p className="text-center text-sm">
          Теперь можно <a href="/login" className="underline">войти</a>.
        </p>
      )}
    </div>
  );
}
