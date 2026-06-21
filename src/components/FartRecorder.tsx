"use client";

import { useRef, useState } from "react";
import { embedFromBlob, type Embedding } from "@/lib/embed";

type Props = {
  onEmbedding: (embedding: Embedding) => void;
  label?: string;
};

export function FartRecorder({ onEmbedding, label = "Запиши пук" }: Props) {
  const [state, setState] = useState<"idle" | "recording" | "processing" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  async function start() {
    setError(null);
    setState("recording");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mr.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        setState("processing");
        try {
          const blob = new Blob(chunksRef.current, { type: mr.mimeType || "audio/webm" });
          const emb = await embedFromBlob(blob);
          onEmbedding(emb);
          setState("idle");
        } catch (err) {
          setError(err instanceof Error ? err.message : "embedding failed");
          setState("error");
        }
      };
      mr.start();
      mediaRecorderRef.current = mr;
      // Auto-stop after 3 seconds
      setTimeout(() => {
        if (mr.state === "recording") mr.stop();
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "microphone access denied");
      setState("error");
    }
  }

  function stop() {
    mediaRecorderRef.current?.stop();
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={state === "recording" ? stop : start}
        disabled={state === "processing"}
        className={`rounded-full w-32 h-32 text-lg font-bold transition-all ${
          state === "recording"
            ? "bg-red-600 animate-pulse text-white"
            : state === "processing"
            ? "bg-yellow-500 text-white cursor-wait"
            : "bg-blue-600 hover:bg-blue-700 text-white"
        }`}
      >
        {state === "recording" ? "СТОП" : state === "processing" ? "..." : label}
      </button>
      {error && <p className="text-red-500 text-sm max-w-sm text-center">{error}</p>}
      {state === "recording" && <p className="text-sm text-gray-500">3 секунды на пук</p>}
    </div>
  );
}
