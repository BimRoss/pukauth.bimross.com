import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-black">Биометрия по пуку</h1>
      <p className="text-lg">
        Зарегистрируйся пуком. Войди пуком. Без паролей.
      </p>
      <p className="text-sm text-slate-600">
        Под капотом: запись микрофона 3 секунды → MFCC-фичи на клиенте →
        косинусная близость к сохранённому профилю. Никакой магии, просто DSP.
      </p>
      <div className="flex gap-3">
        <Link
          href="/register"
          className="px-5 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700"
        >
          Зарегистрировать пук
        </Link>
        <Link
          href="/login"
          className="px-5 py-3 bg-white border border-slate-300 rounded-lg font-bold hover:bg-slate-50"
        >
          Войти пуком
        </Link>
      </div>
      <div className="pt-6 text-sm text-slate-500 italic">
        Disclaimer: для развлечения. Один и тот же человек выдаёт сильно
        разные пуки, false reject будет высокий. Не используй для входа в
        банк, медицинскую карту, ядерный чемоданчик.
      </div>
    </div>
  );
}
