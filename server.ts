import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy Gemini API Client Initialization
let aiClient: GoogleGenAI | null = null;
function getGeminiAI() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API endpoint 1: Pattern Predictor
app.post("/api/tools/pattern-predictor", async (req, res) => {
  try {
    const { problemStatement } = req.body;
    if (!problemStatement || problemStatement.trim() === "") {
      return res.status(400).json({ error: "Problem statement is required" });
    }

    const ai = getGeminiAI();
    const prompt = `You are a world-class DSA interviewer and algorithmic researcher.
Analyze the following LeetCode/DSA problem statement:
"${problemStatement}"

Provide your assessment in a clean JSON format with these exact keys:
- "patternName": Name of the primary pattern (e.g., "Two Pointers", "Sliding Window", "Monotonic Stack", "Dynamic Programming")
- "intuition": Why this pattern fits the problem (Explain in 2-3 sentences in clear Hinglish)
- "suggestedApproach": Clear step-by-step logic in Hinglish (2-3 bullet points)
- "complexity": {"time": "e.g. O(N)", "space": "e.g. O(1)"}

Ensure the output is valid JSON. Return ONLY the JSON object. Do not wrap in markdown code blocks or add any other text.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Pattern Predictor Error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze pattern" });
  }
});

// API endpoint 2: Mock Interviewer Evaluation
app.post("/api/tools/mock-interviewer", async (req, res) => {
  try {
    const { questionTitle, userExplanation } = req.body;
    if (!questionTitle || !userExplanation) {
      return res.status(400).json({ error: "Question title and user explanation are required" });
    }

    const ai = getGeminiAI();
    const prompt = `You are an elite software engineering interviewer at Google or Meta.
Evaluate the user's explanation of their approach to the problem: "${questionTitle}".
The user's explanation is:
"${userExplanation}"

Provide feedback in a clean JSON format with these exact keys:
- "clarityScore": An integer from 0 to 100 representing how clear and structural their explanation is
- "strengths": A string describing what they did well in their approach and communication
- "gaps": A string describing what was missing or incorrect (e.g., didn't mention edge cases, brute force optimization, etc.)
- "suggestions": A list of 2-3 actionable tips in friendly Hinglish for how they can improve their score in a real interview
- "nextQuestion": A typical follow-up question an interviewer would ask next (e.g., "How would you optimize if memory is constrained?")

Ensure the output is valid JSON. Return ONLY the JSON object. Do not wrap in markdown code blocks.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Mock Interviewer Error:", error);
    res.status(500).json({ error: error.message || "Failed to evaluate explanation" });
  }
});

// API endpoint 3: Complexity Analyzer
app.post("/api/tools/complexity-analyzer", async (req, res) => {
  try {
    const { code } = req.body;
    if (!code || code.trim() === "") {
      return res.status(400).json({ error: "Code block is required" });
    }

    const ai = getGeminiAI();
    const prompt = `You are an expert static analyzer and complexity assessor.
Analyze the following code block:
\`\`\`
${code}
\`\`\`

Provide your assessment in a clean JSON format with these exact keys:
- "timeComplexity": e.g., "O(N log N)"
- "spaceComplexity": e.g., "O(N)"
- "timeExplanation": 1-2 sentences in Hinglish explaining the time complexity (e.g., "Outer loop runs N times and inner binary search takes log N, so total is O(N log N).")
- "spaceExplanation": 1-2 sentences in Hinglish explaining the auxiliary space (e.g., "Recursion stack depth reaches H, so space is O(H).")
- "optimizationHint": A short 1-sentence tip on whether it can be optimized further (e.g. "We can reduce space to O(1) by using sliding pointers.")

Ensure the output is valid JSON. Return ONLY the JSON object. Do not wrap in markdown code blocks.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Complexity Analyzer Error:", error);
    res.status(500).json({ error: error.message || "Failed to analyze complexity" });
  }
});

// API endpoint 4: Similar Question Finder
app.post("/api/tools/similar-finder", async (req, res) => {
  try {
    const { questionName } = req.body;
    if (!questionName) {
      return res.status(400).json({ error: "Question name is required" });
    }

    const ai = getGeminiAI();
    const prompt = `You are a DSA pattern mapping engine.
For the question: "${questionName}", find other standard DSA questions from Striver's sheet that use the exact same pattern or logic.

Provide your findings in a clean JSON format with these exact keys:
- "pattern": e.g. "Monotonic Stack", "Two Pointers"
- "similarQuestions": A list of objects, each with:
  - "name": Name of the similar question
  - "leetcodeNumber": LeetCode number (integer)
  - "reason": Why it uses the same pattern (explained in 1 sentence in Hinglish)

Ensure the output is valid JSON and returns a maximum of 3 similar questions. Return ONLY the JSON object. Do not wrap in markdown code blocks.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Similar Finder Error:", error);
    res.status(500).json({ error: error.message || "Failed to find similar questions" });
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", geminiConfigured: !!process.env.GEMINI_API_KEY });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server loaded as middleware.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
