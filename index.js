/**
 * Gemini Context-Based Chat Server (No FS)
 * 
 * Install:
 * npm install express @google/genai dotenv
 * 
 * Run:
 * GOOGLE_API_KEY=your_key node server.js
 */

import express from "express";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";


dotenv.config();

const app = express();
app.use(express.json());

const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(__dirname));

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

// Directly embedded context (your portfolio brain)

app.post("/api/chat", async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: `
${CONTEXT}

User Question:
${prompt}

Answer as Kashyap's AI assistant. Do not answer any out of context questions. If out of context scope, say Please reach out to kashyapkvh@gmail.com.
      `,
    });

    res.json({ answer: response.text });

  } catch (err) {
    console.error("Gemini error:", err);
    res.status(500).json({
      error: "Something went wrong",
      message: err.message,
    });
  }
});

app.listen(3000, () => {
  console.log("🚀 KVH AI Assistant running on http://localhost:3000");
});