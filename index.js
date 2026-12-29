require("dotenv").config();

const express = require("express");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        reply: "API key connect nahi hai."
      });
    }

    const message = String(req.body.message || "").trim();

    if (!message) {
      return res.status(400).json({
        reply: "Message likho."
      });
    }

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
      config: { maxOutputTokens: 256 }
    });

    res.json({
      reply: result.text || "Jawab nahi mila."
    });

  } catch (error) {
    console.log("AI Error:", error.message);

    res.status(500).json({
      reply: "AI connection error. Dobara try karo."
    });
  }
});

app.listen(3000, "0.0.0.0", () => {
  console.log("NoAh AI server started!");
});
