import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import db from './db.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Get all posts
app.get('/api/posts', (req, res) => {
    const sql = "SELECT * FROM posts";
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": rows
        })
    });
});

// Get a single post
app.get('/api/posts/:id', (req, res) => {
    const sql = "SELECT * FROM posts WHERE id = ?";
    const params = [req.params.id];
    db.get(sql, params, (err, row) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": row
        })
    });
});

// Create a post
app.post('/api/posts', (req, res) => {
    const { title, content, userId } = req.body;
    const sql = 'INSERT INTO posts (title, content, userId) VALUES (?,?,?)';
    const params = [title, content, userId || 1]; // Default to user 1 for now
    db.run(sql, params, function (err, result) {
        if (err) {
            res.status(400).json({ "error": err.message })
            return;
        }
        res.json({
            "message": "success",
            "data": {
                id: this.lastID
            }
        })
    });
});

// Status check
app.get('/api/status', (req, res) => {
    res.json({ message: 'Backend is running!' });
});

// Get materials
app.get('/api/materials', (req, res) => {
    const sql = "SELECT * FROM materials";
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": rows
        })
    });
});

// Get AI insights
app.get('/api/ai-insights', (req, res) => {
    const sql = "SELECT * FROM ai_insights LIMIT 1";
    db.get(sql, [], (err, row) => {
        if (err) {
            res.status(400).json({ "error": err.message });
            return;
        }
        res.json({
            "message": "success",
            "data": row
        })
    });
});

// Chat endpoint
app.post('/api/chat', async (req, res) => {
    const { message } = req.body;

    if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
            message: "error",
            error: "API key not configured"
        });
    }

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                system_instruction: {
                    parts: { text: "You are a helpful, encouraging, and knowledgeable software engineering mentor. Your goal is to help students learn web development, specifically React, Node.js, and modern web technologies. Keep your answers concise, practical, and easy to understand." }
                },
                contents: [{
                    parts: [{ text: message }]
                }]
            })
        });

        const data = await response.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        const aiResponse = data.candidates[0].content.parts[0].text;

        res.json({
            "message": "success",
            "data": {
                response: aiResponse
            }
        });

    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({
            message: "error",
            error: "Failed to get AI response"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
