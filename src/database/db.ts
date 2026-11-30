import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("daywise.db");

export async function initializeDatabase() {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      subject TEXT NOT NULL DEFAULT 'General',
      planned_at TEXT,
      duration_minutes INTEGER NOT NULL DEFAULT 30,
      completed INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS vocabulary (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      word TEXT NOT NULL UNIQUE,
      meaning TEXT NOT NULL,
      amharic TEXT NOT NULL DEFAULT '',
      example TEXT NOT NULL DEFAULT '',
      pronunciation TEXT NOT NULL DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS speaking_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_date TEXT NOT NULL,
      session_number INTEGER NOT NULL,
      topic TEXT NOT NULL,
      duration_seconds INTEGER NOT NULL DEFAULT 0,
      completed INTEGER NOT NULL DEFAULT 0,
      UNIQUE(session_date, session_number)
    );
    CREATE TABLE IF NOT EXISTS daily_reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      review_date TEXT NOT NULL UNIQUE,
      study_status TEXT NOT NULL DEFAULT 'partial',
      english_status TEXT NOT NULL DEFAULT 'partial',
      learned TEXT NOT NULL DEFAULT '',
      difficulty TEXT NOT NULL DEFAULT '',
      tomorrow TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const count = await db.getFirstAsync<{ count: number }>("SELECT COUNT(*) as count FROM vocabulary");
  if (!count?.count) {
    const words = [
      ["Consistent","Doing something regularly without giving up.","በቋሚነት","I am consistent in studying.","kun-SIS-tent"],
      ["Improve","To make something better.","ማሻሻል","I improve my English every day.","im-PROOV"],
      ["Practice","To repeat an activity to become better.","መለማመድ","I practice speaking English.","PRAK-tis"],
      ["Focus","To give attention to one thing.","ትኩረት መስጠት","I focus on my mobile project.","FOH-kus"],
      ["Goal","Something you want to achieve.","ግብ","My goal is to become a developer.","gohl"]
    ];
    const insert = await db.prepareAsync("INSERT INTO vocabulary (word,meaning,amharic,example,pronunciation) VALUES (?,?,?,?,?)");
    try {
      for (const w of words) await insert.executeAsync(w);
    } finally { await insert.finalizeAsync(); }
  }
}
