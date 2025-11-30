import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const sqlite = sqlite3.verbose();

const dbPath = path.resolve(__dirname, 'database.sqlite');

const db = new sqlite.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database ' + dbPath + ': ' + err.message);
    } else {
        console.log('Connected to the SQLite database.');

        db.serialize(() => {
            db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        email TEXT UNIQUE,
        password TEXT
      )`);

            db.run(`CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        content TEXT,
        userId INTEGER,
        FOREIGN KEY(userId) REFERENCES users(id)
      )`);

            db.run(`CREATE TABLE IF NOT EXISTS materials (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        subtitle TEXT,
        status TEXT
      )`);

            db.run(`CREATE TABLE IF NOT EXISTS ai_insights (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT,
        topics TEXT
      )`);

            // Insert some sample data if empty
            db.get("SELECT count(*) as count FROM posts", (err, row) => {
                if (row.count === 0) {
                    console.log("Seeding database...");
                    db.run(`INSERT INTO users (username, email, password) VALUES ('admin', 'admin@example.com', 'password123')`);
                    db.run(`INSERT INTO posts (title, content, userId) VALUES ('First Post', 'This is the first post content.', 1)`);
                    db.run(`INSERT INTO posts (title, content, userId) VALUES ('Second Post', 'Another interesting post.', 1)`);
                }
            });

            db.get("SELECT count(*) as count FROM materials", (err, row) => {
                if (row.count === 0) {
                    console.log("Seeding materials...");
                    db.run(`INSERT INTO materials (title, subtitle, status) VALUES ('Complete React Basics', 'Recommended: 2 days left', 'active')`);
                    db.run(`INSERT INTO materials (title, subtitle, status) VALUES ('Build a Todo App', 'Project based learning', 'pending')`);
                    db.run(`INSERT INTO materials (title, subtitle, status) VALUES ('Learn Redux Toolkit', 'Suggested next step', 'future')`);
                }
            });

            db.get("SELECT count(*) as count FROM ai_insights", (err, row) => {
                if (row.count === 0) {
                    console.log("Seeding AI insights...");
                    db.run(`INSERT INTO ai_insights (text, topics) VALUES ('Based on your recent activity, our AI suggests focusing on', 'State Management,API Integration')`);
                }
            });
        });
    }
});

export default db;
