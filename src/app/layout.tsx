import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pukauth — биометрия по пуку",
  description: "Регистрация и вход по уникальному звучанию вашего пука. Не использовать в банках.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-b from-amber-50 to-amber-100 text-slate-900">
        <header className="px-6 py-4 border-b border-amber-200 flex items-center gap-6">
          <Link href="/" className="text-2xl font-black tracking-tight">
            💨 Pukauth
          </Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/register" className="hover:underline">Регистрация</Link>
            <Link href="/login" className="hover:underline">Вход</Link>
            <Link href="/leaderboard" className="hover:underline">Лидерборд</Link>
          </nav>
        </header>
        <main className="flex-1 px-6 py-10 max-w-3xl w-full mx-auto">
          {children}
        </main>
        <footer className="px-6 py-4 text-xs text-slate-500 border-t border-amber-200">
          v0 demo · не реальная биометрия · BimRoss
        </footer>
      </body>
    </html>
  );
}
