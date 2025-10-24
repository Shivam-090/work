import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const router = express.Router();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Helper function for consistent error responses
const handleError = (err) => {
  if (err.message.includes("API key")) return "API key configuration error.";
  if (err.message.includes("quota")) return "API quota exceeded.";
  if (err.message.includes("safety")) return "Content blocked by safety filters.";
  return "Something went wrong. Please try again.";
};

// Single message chat route
router.post("/", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ reply: "Message is required", error: true });
  }

  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not configured");
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(message);
    const reply = result.response.text();

    res.status(200).json({ reply });
  } catch (err) {
    res.status(500).json({
      reply: handleError(err),
      error: true,
      details: err.message,
    });
  }
});

// Multi-turn conversation route
router.post("/stream", async (req, res) => {
  const { message, conversationHistory = [] } = req.body;

  if (!message) {
    return res.status(400).json({ reply: "Message is required", error: true });
  }

  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not configured");
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const history = conversationHistory.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(message);
    const reply = result.response.text();

    res.status(200).json({ reply });
  } catch (err) {
    res.status(500).json({
      reply: handleError(err),
      error: true,
      details: err.message,
    });
  }
});

export default router;
