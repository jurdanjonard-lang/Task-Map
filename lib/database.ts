import * as SQLite from 'expo-sqlite';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
}

let db: SQLite.SQLiteDatabase | null = null;

export const getDb = async () => {
  if (db) return db;
  db = await SQLite.openDatabaseAsync('tasks.db');
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      status TEXT NOT NULL
    );
  `);
  return db;
};

export const addTask = async (title: string, description: string, status: string) => {
  const database = await getDb();
  await database.runAsync(
    'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)',
    [title, description, status]
  );
};

export const getTasks = async (): Promise<Task[]> => {
  const database = await getDb();
  return await database.getAllAsync<Task>('SELECT * FROM tasks ORDER BY id DESC');
};

export const getTaskById = async (id: number): Promise<Task | null> => {
  const database = await getDb();
  const task = await database.getFirstAsync<Task>('SELECT * FROM tasks WHERE id = ?', [id]);
  return task;
};

export const deleteTask = async (id: number) => {
  const database = await getDb();
  await database.runAsync('DELETE FROM tasks WHERE id = ?', [id]);
};
