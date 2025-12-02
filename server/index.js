import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve('server/.env') });
console.log("GROQ_API_KEY:", process.env.GROQ_API_KEY);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/status', (req, res) => {
    res.json({ message: 'Backend is running!' });
});

app.post('/api/chat', async (req, res) => {
    const { message } = req.body;

    if (!message) return res.status(400).json({ error: 'Message is required' });

    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: "openai/gpt-oss-20b",  
                messages: [{ role: "user", content: message }],
                temperature: 1,
                max_completion_tokens: 500
            })
        });

        const data = await response.json();
        console.log("AI Response:", data);

        if (data.error) {
            return res.status(500).json({ message: "error", data: { response: data.error.message } });
        }

        const reply = data.choices?.[0]?.message?.content;

        if (!reply) return res.status(500).json({ message: "error", data: { response: "No response from model" } });

        res.json({ message: "success", data: { response: reply } });

    } catch (err) {
        console.error("Server Crash:", err);
        res.status(500).json({ message: "error", data: { response: "Server error occurred" } });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
