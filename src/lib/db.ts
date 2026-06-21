import Database from "better-sqlite3";
import path from "node:path";
import fs from "node:fs";

const DB_PATH = process.env.PUKAUTH_DB_PATH || "/data/pukauth.db";

let _db: Database.Database | null = null;

function getDb(): Database.Database {
  if (_db) return _db;
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      embedding TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);
  _db = db;
  return db;
}

export type UserRow = {
  id: number;
  username: string;
  embedding: number[];
  created_at: number;
};

export function createUser(username: string, embedding: number[]): UserRow {
  const db = getDb();
  const stmt = db.prepare(
    "INSERT INTO users (username, embedding, created_at) VALUES (?, ?, ?)",
  );
  const now = Date.now();
  const info = stmt.run(username, JSON.stringify(embedding), now);
  return {
    id: Number(info.lastInsertRowid),
    username,
    embedding,
    created_at: now,
  };
}

export function getUserByName(username: string): UserRow | null {
  const db = getDb();
  const row = db
    .prepare("SELECT id, username, embedding, created_at FROM users WHERE username = ?")
    .get(username) as { id: number; username: string; embedding: string; created_at: number } | undefined;
  if (!row) return null;
  return { ...row, embedding: JSON.parse(row.embedding) };
}

export function allUsers(): UserRow[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT id, username, embedding, created_at FROM users")
    .all() as { id: number; username: string; embedding: string; created_at: number }[];
  return rows.map((r) => ({ ...r, embedding: JSON.parse(r.embedding) }));
}

export function userCount(): number {
  const db = getDb();
  const row = db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number };
  return row.c;
}
