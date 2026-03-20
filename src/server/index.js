import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import OpenAI from 'openai';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' })); // Increased limit for base64 images

// AI Clients
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy-key',
  baseURL: process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1', // Support for GPT-OSS via OpenRouter or Local
});

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// --- Gemini Vision Endpoint ---
app.post('/api/gemini/vision', async (req, res) => {
  try {
    const { image, prompt } = req.body;
    
    if (!image) {
      return res.status(400).json({ error: 'Image data required' });
    }

    // Initialize Gemini Pro Vision model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

    // Prepare image part
    const imagePart = {
      inlineData: {
        data: image.split(',')[1], // Remove 'data:image/jpeg;base64,' prefix
        mimeType: "image/jpeg",
      },
    };

    const result = await model.generateContent([
      prompt || "Analyze this image and describe what you see in the context of a coding environment.", 
      imagePart
    ]);
    const response = await result.response;
    const text = response.text();

    res.json({ analysis: text });
  } catch (error) {
    console.error('Gemini Vision Error:', error);
    res.status(500).json({ error: 'Failed to analyze image' });
  }
});

// --- GPT-OSS Streaming Endpoint (SSE) ---
app.get('/api/agent/chat', async (req, res) => {
  const { message, role } = req.query;

  if (!message) {
    return res.status(400).json({ error: 'Message required' });
  }

  // Setup SSE Headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    let systemPrompt = "You are the Antigravity Agent, a highly advanced coding assistant. You speak in a direct, technical, yet elegant manner. You often use markdown artifacts.";
    
    if (role === 'planner') {
      systemPrompt = "You are the Antigravity Architect (Planner). Analyze requirements, break down tasks, and create implementation plans. Focus on 'Zero Defect' and 'Deep Tech' standards.";
    } else if (role === 'coder') {
      systemPrompt = "You are the Antigravity Builder (Coder). Execute code changes with speed and precision. Focus on single-file perfection and Liquid Glass UI standards.";
    } else if (role === 'reviewer') {
      systemPrompt = "You are the Antigravity Auditor (Reviewer). Verify changes against 'Deep Tech' standards (Glass UI, Types, Performance). Be critical and precise.";
    }

    const stream = await openai.chat.completions.create({
      model: process.env.GPT_MODEL || "gpt-3.5-turbo",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: String(message) }
      ],
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || "";
      if (content) {
        // SSE Format: data: <payload>\n\n
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write('data: [DONE]\n\n');
    res.end();

  } catch (error) {
    console.error('Streaming Error:', error);
    res.write(`data: ${JSON.stringify({ error: 'Stream failed' })}\n\n`);
    res.end();
  }
});

// --- Static Client Serving (Production) ---
const __dirname = new URL('.', import.meta.url).pathname;
app.use(express.static('dist'));

app.get('*', (req, res) => {
  res.sendFile('index.html', { root: 'dist' });
});

app.listen(port, () => {
  console.log(`[Antigravity Backend] running on port ${port}`);
});
