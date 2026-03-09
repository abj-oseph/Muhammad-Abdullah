import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import db from './db.ts';
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || 'seo-ai-tools-secret-key';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json({ limit: '50mb' }));
  app.use(cookieParser());

  // Auth Middleware
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(' ')[1] || req.cookies.token;
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (err) {
      res.status(401).json({ error: 'Invalid token' });
    }
  };

  // --- Auth Routes ---
  app.post('/api/auth/signup', async (req, res) => {
    const { email, password } = req.body;
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const stmt = db.prepare('INSERT INTO users (email, password) VALUES (?, ?)');
      const info = stmt.run(email, hashedPassword);
      const token = jwt.sign({ id: info.lastInsertRowid, email }, JWT_SECRET);
      res.cookie('token', token, { httpOnly: true, secure: true, sameSite: 'none' });
      res.json({ token, user: { id: info.lastInsertRowid, email } });
    } catch (err: any) {
      res.status(400).json({ error: err.message.includes('UNIQUE') ? 'Email already exists' : 'Signup failed' });
    }
  });

  app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user: any = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
    res.cookie('token', token, { httpOnly: true, secure: true, sameSite: 'none' });
    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
  });

  app.get('/api/auth/me', authenticate, (req: any, res) => {
    res.json({ user: req.user });
  });

  // --- AI Tool Routes ---
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

  app.post('/api/tools/article-writer', authenticate, async (req: any, res) => {
    const { topic, keyword, wordCount, tone } = req.body;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `Write a full SEO optimized article about "${topic}". 
        Primary Keyword: ${keyword}. 
        Word Count: ${wordCount}. 
        Tone: ${tone}.
        Output format: JSON with fields: title, headings (array), introduction, body (markdown), conclusion.`,
        config: { 
          responseMimeType: "application/json",
          tools: [{ googleSearch: {} }] 
        },
      });
      
      const result = JSON.parse(response.text);
      
      // Save to DB
      const stmt = db.prepare('INSERT INTO articles (user_id, title, content, type, topic, keywords) VALUES (?, ?, ?, ?, ?, ?)');
      stmt.run(req.user.id, result.title, JSON.stringify(result), 'article', topic, keyword);
      
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/tools/blog-generator', authenticate, async (req: any, res) => {
    const { keyword } = req.body;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-pro-preview",
        contents: `Generate a blog post for the keyword: "${keyword}".
        Include: 5 title ideas, an SEO outline, and a full blog article.
        Output format: JSON with fields: titleIdeas (array), outline (array), content (markdown), keywords (array).`,
        config: { 
          responseMimeType: "application/json",
          tools: [{ googleSearch: {} }] 
        },
      });
      
      const result = JSON.parse(response.text);
      
      // Save to DB
      const stmt = db.prepare('INSERT INTO articles (user_id, title, content, type, topic, keywords) VALUES (?, ?, ?, ?, ?, ?)');
      stmt.run(req.user.id, result.titleIdeas[0], JSON.stringify(result), 'blog', keyword, keyword);
      
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/tools/seo-analyzer', authenticate, async (req: any, res) => {
    const { domain } = req.body;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Analyze the SEO metrics for domain: "${domain}". 
        Find (or estimate based on search data): Domain Authority (DA), Domain Rating (DR), Backlinks count, Referring domains, Organic traffic, and Domain Age.
        Also check for Spam Score and SEO risk level.
        Output format: JSON with fields: da, dr, backlinks, referringDomains, traffic, age, spamScore, riskLevel, suggestions (array).`,
        config: { 
          responseMimeType: "application/json",
          tools: [{ googleSearch: {} }] 
        },
      });
      
      const result = JSON.parse(response.text);
      
      // Save to history
      const stmt = db.prepare('INSERT INTO history (user_id, tool_name, input, output) VALUES (?, ?, ?, ?)');
      stmt.run(req.user.id, 'seo-analyzer', domain, JSON.stringify(result));
      
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/tools/keyword-research', authenticate, async (req: any, res) => {
    const { keyword } = req.body;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Perform keyword research for: "${keyword}".
        Find: Search volume, SEO difficulty (0-100), CPC, related keywords (array of objects with keyword, volume, difficulty), and long-tail keywords.
        Output format: JSON with fields: volume, difficulty, cpc, relatedKeywords, longTailKeywords (array).`,
        config: { 
          responseMimeType: "application/json",
          tools: [{ googleSearch: {} }] 
        },
      });
      
      const result = JSON.parse(response.text);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/tools/plagiarism-checker', authenticate, async (req: any, res) => {
    const { text } = req.body;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Check this text for plagiarism: "${text.substring(0, 2000)}".
        Identify duplicate content, similar sources, and originality percentage.
        Output format: JSON with fields: originalityPercentage, duplicateSources (array of {url, percentage}), highlightedText (array of {text, isDuplicate}).`,
        config: { 
          responseMimeType: "application/json",
          tools: [{ googleSearch: {} }] 
        },
      });
      
      const result = JSON.parse(response.text);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/tools/grammar-checker', authenticate, async (req: any, res) => {
    const { text } = req.body;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Check this text for grammar and spelling: "${text.substring(0, 2000)}".
        Detect errors and provide correction suggestions.
        Output format: JSON with fields: correctedText, errors (array of {original, suggestion, type, explanation}).`,
        config: { responseMimeType: "application/json" },
      });
      
      const result = JSON.parse(response.text);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/tools/meta-generator', authenticate, async (req: any, res) => {
    const { topic } = req.body;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate SEO meta tags for topic: "${topic}".
        Include: SEO title, meta description, keywords, and URL slug.
        Output format: JSON with fields: title, description, keywords (array), slug.`,
        config: { responseMimeType: "application/json" },
      });
      
      const result = JSON.parse(response.text);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // --- Image & Video Tools ---
  app.post('/api/tools/generate-image', authenticate, async (req: any, res) => {
    const { prompt } = req.body;
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: { parts: [{ text: prompt }] },
        config: { imageConfig: { aspectRatio: "16:9", imageSize: "1K" } },
      });
      
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return res.json({ imageUrl: `data:image/png;base64,${part.inlineData.data}` });
        }
      }
      res.status(500).json({ error: 'No image generated' });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // --- Dashboard & History ---
  app.get('/api/user/articles', authenticate, (req: any, res) => {
    const articles = db.prepare('SELECT * FROM articles WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
    res.json(articles);
  });

  app.get('/api/user/history', authenticate, (req: any, res) => {
    const history = db.prepare('SELECT * FROM history WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
    res.json(history);
  });

  // --- Admin Routes ---
  app.get('/api/admin/users', authenticate, (req: any, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const users = db.prepare('SELECT id, email, role, created_at FROM users').all();
    res.json(users);
  });

  app.get('/api/admin/stats', authenticate, (req: any, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get() as any;
    const articleCount = db.prepare('SELECT COUNT(*) as count FROM articles').get() as any;
    const toolUsage = db.prepare('SELECT tool_name, COUNT(*) as count FROM history GROUP BY tool_name').all();
    res.json({ userCount: userCount.count, articleCount: articleCount.count, toolUsage });
  });

  app.post('/api/tools/generate-video', authenticate, async (req: any, res: any) => {
    const { imageBase64, prompt } = req.body;
    try {
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt || 'Animate this image with subtle motion',
        image: {
          imageBytes: imageBase64.split(',')[1],
          mimeType: 'image/png',
        },
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      res.json({ videoUrl: `${downloadLink}&x-goog-api-key=${process.env.GEMINI_API_KEY}` });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
