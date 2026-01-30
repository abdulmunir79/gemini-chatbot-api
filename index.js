import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const GEMINI_MODEL = 'gemini-2.5-flash';

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const port = process.env.PORT || 3000;
app.listen(port, () => 
  console.log(`Server is running on port ${port}`));

app.post('/api/chat', async (req, res) => {
  const { conversation } = req.body;
    try {
        if (!Array.isArray(conversation)) {
            throw new Error('Message must be an array');
        }

        const contents = conversation.map(({ role, text }, index) => { 
            if(!text || typeof text !== 'string') {
                throw new Error('Each message must have a valid text string');
            }
            return {
                role: role === "model" ? "model" : "user",
                parts: [{ text }]
            };
        });
        
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents,
            config: { 
                temperature: 0.9, 
                systemInstruction: 'Jawab hanya menggunakan bahasa Indonesia.',
            },
        });

        res.status(200).json({ result: response.text });
    } catch (e) {
        res.status(500).json({ error: e.message || 'Failed to process chat' });  
    }
});