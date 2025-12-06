import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const sqlite = sqlite3.verbose();

const dbPath = path.resolve(__dirname, 'database.sqlite');

const db = new sqlite.Database(dbPath, (err) => {
    if (err) console.error('Error opening database:', err.message);
    else {
        console.log('Connected to the SQLite database.');

        db.serialize(() => {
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

            db.get("SELECT count(*) as count FROM materials", (err, row) => {
                if (row.count === 0) {
                    db.run(`INSERT INTO materials (title, subtitle, status) VALUES 
                        ('Complete React Basics', 'Recommended: 2 days left', 'active'),
                        ('Build a Todo App', 'Project based learning', 'pending'),
                        ('Learn Redux Toolkit', 'Suggested next step', 'future')`);
                }
            });

            db.get("SELECT count(*) as count FROM ai_insights", (err, row) => {
                if (row.count === 0) {
                    db.run(`INSERT INTO ai_insights (text, topics) VALUES 
                        ('Based on your recent activity, focus on:', 'State Management, API Integration')`);
                }
            });
        });
    }
});

export default db;
