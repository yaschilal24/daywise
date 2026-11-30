import { db } from "./db";

export type Task = {
  id: number; title: string; subject: string; planned_at: string | null;
  duration_minutes: number; completed: number;
};
export type Word = { id:number; word:string; meaning:string; amharic:string; example:string; pronunciation:string };

export async function getTasks(): Promise<Task[]> {
  return db.getAllAsync<Task>("SELECT * FROM tasks ORDER BY completed, planned_at");
}
export async function addTask(title: string, subject = "React Native", duration = 30) {
  const clean = title.trim();
  if (!clean) throw new Error("Task title is required.");
  await db.runAsync("INSERT INTO tasks(title,subject,duration_minutes) VALUES(?,?,?)", clean, subject, duration);
}
export async function toggleTask(id: number, completed: number) {
  await db.runAsync("UPDATE tasks SET completed=? WHERE id=?", completed ? 0 : 1, id);
}
export async function removeTask(id: number) {
  await db.runAsync("DELETE FROM tasks WHERE id=?", id);
}
export async function getWords(): Promise<Word[]> {
  return db.getAllAsync<Word>("SELECT * FROM vocabulary ORDER BY word");
}
export async function getTodaySessions() {
  const today = new Date().toLocaleDateString("en-CA");
  return db.getAllAsync<{session_number:number;completed:number;topic:string}>(
    "SELECT session_number,completed,topic FROM speaking_sessions WHERE session_date=? ORDER BY session_number", today
  );
}
export async function completeSpeaking(sessionNumber: number, topic: string, seconds: number) {
  const today = new Date().toLocaleDateString("en-CA");
  await db.runAsync(
    `INSERT INTO speaking_sessions(session_date,session_number,topic,duration_seconds,completed)
     VALUES(?,?,?,?,1) ON CONFLICT(session_date,session_number)
     DO UPDATE SET topic=excluded.topic,duration_seconds=excluded.duration_seconds,completed=1`,
    today, sessionNumber, topic, seconds
  );
}
export async function saveReview(data: {
  study_status:string; english_status:string; learned:string; difficulty:string; tomorrow:string;
}) {
  const today = new Date().toLocaleDateString("en-CA");
  await db.runAsync(
    `INSERT INTO daily_reviews(review_date,study_status,english_status,learned,difficulty,tomorrow)
     VALUES(?,?,?,?,?,?) ON CONFLICT(review_date) DO UPDATE SET
     study_status=excluded.study_status,english_status=excluded.english_status,
     learned=excluded.learned,difficulty=excluded.difficulty,tomorrow=excluded.tomorrow`,
    today, data.study_status, data.english_status, data.learned, data.difficulty, data.tomorrow
  );
}
