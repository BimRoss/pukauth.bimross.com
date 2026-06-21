type Entry = { username: string; rarity: number; created_at: number };
type LeaderboardResponse = { entries: Entry[]; total: number };

async function fetchLeaderboard(): Promise<LeaderboardResponse> {
  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const res = await fetch(`${base}/api/leaderboard`, { cache: "no-store" });
  if (!res.ok) return { entries: [], total: 0 };
  return res.json();
}

export const dynamic = "force-dynamic";

export default async function LeaderboardPage() {
  const { entries, total } = await fetchLeaderboard();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Топ-10 редчайших пуков</h1>
      <p className="text-slate-600 text-sm">
        Редкость = косинусная дистанция до среднего пука. Чем дальше от
        нормы, тем уникальнее. Всего профилей: {total}.
      </p>
      {entries.length === 0 ? (
        <p className="text-slate-500">Ещё никто не зарегистрировался. Будь первым.</p>
      ) : (
        <ol className="space-y-2">
          {entries.map((e, i) => (
            <li
              key={e.username}
              className="flex items-center justify-between p-3 rounded-lg bg-white border border-slate-200"
            >
              <span>
                <span className="font-mono text-slate-400 mr-3">#{i + 1}</span>
                <span className="font-bold">{e.username}</span>
              </span>
              <span className="font-mono text-sm text-slate-600">
                {e.rarity.toFixed(4)}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
