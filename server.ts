/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY is not configured or uses placeholder. AI features will fallback to client simulation.");
}

// Helper to handle AI responses with fallback
async function getGeminiAI() {
  if (!ai) {
    throw new Error("GEMINI_API_KEY is missing. Configure it in the AI Studio secrets panel to activate full AI features.");
  }
  return ai;
}

// Endpoint 1: Generate AI daily routine
app.post("/api/generate-routine", async (req, res) => {
  try {
    const { wakeUpTime, sleepTime, workHoursStart, workHoursEnd, gymHours, prayerTimes, goals, preferences } = req.body;
    let gemini;
    try {
      gemini = await getGeminiAI();
    } catch {
      // Simulate/fallback if Gemini not configured
      return res.json({
        success: true,
        source: "simulated_fallback",
        routine: generateFallbackRoutine(wakeUpTime, sleepTime, workHoursStart, workHoursEnd, gymHours, prayerTimes)
      });
    }

    const promptMessage = `
      Create a balanced, high-productivity daily routine structure as JSON.
      User Preferences & Parameters:
      - Wake up time: ${wakeUpTime || "06:00"}
      - Bedtime: ${sleepTime || "22:00"}
      - Work/Study hours: ${workHoursStart || "09:00"} to ${workHoursEnd || "17:00"}
      - Gym/Workout time: ${gymHours || "18:00"}
      - Prayer times: ${JSON.stringify(prayerTimes || ["Dawn", "Noon", "Afternoon", "Sunset", "Night"])}
      - Current primary goals: ${JSON.stringify(goals || ["Be productive", "Stay healthy"])}
      - Additional preferences: ${JSON.stringify(preferences || {})}

      Requirements:
      1. Distribute hours optimally to protect sleep quality, focus, prayer pauses, and study/work productivity.
      2. Set proper breaks (e.g. 15-30 minute pause slots).
      3. Use standard categories representing: "Work", "Study", "Gym", "Prayer", "Habit", "Personal", "Sleep", "Break".
      4. Return the result strictly in JSON as an array of items with:
         - time (format "HH:MM")
         - duration (number of minutes)
         - title (name of task/activity)
         - category (one of: Work, Study, Gym, Prayer, Habit, Personal, Sleep, Break)
    `;

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptMessage,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            routine: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  time: { type: Type.STRING, description: "Hour format HH:MM when it starts" },
                  duration: { type: Type.INTEGER, description: "Duration in minutes" },
                  title: { type: Type.STRING, description: "Actionable name" },
                  category: { type: Type.STRING, description: "Work / Study / Gym / Prayer / Habit / Personal / Sleep / Break" }
                },
                required: ["time", "duration", "title", "category"]
              }
            }
          },
          required: ["routine"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json({ success: true, source: "gemini", routine: parsedData.routine });
  } catch (err: any) {
    console.error("Routine Generation Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Endpoint 2: Generate Customized Study Revision Planner
app.post("/api/generate-study-plan", async (req, res) => {
  try {
    const { subject, examDate, priority, dailyStudyHours, topicsToCover } = req.body;
    let gemini;
    try {
      gemini = await getGeminiAI();
    } catch {
      return res.json({
        success: true,
        source: "simulated_fallback",
        plan: generateFallbackStudyPlan(subject, priority, topicsToCover)
      });
    }

    const promptMessage = `
      Create a highly actionable subject-specific study and revision plan as JSON.
      Parameters:
      - Subject: ${subject}
      - Exam Date: ${examDate}
      - Priority Level: ${priority || "Medium"}
      - Daily revision allocation: ${dailyStudyHours || 2} hours
      - Topics needing attention: ${JSON.stringify(topicsToCover || [])}

      Generate an array of study sessions. Balance deep study focus with smart spaced pauses.
      Return strictly in JSON format with an array of objects named 'sessions':
      - subject (string)
      - topic (string)
      - durationMinutes (integer)
      - priority (string, High/Medium/Low)
      - advice (string: short expert advice on study strategy or memory trick)
    `;

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptMessage,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sessions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  subject: { type: Type.STRING },
                  topic: { type: Type.STRING },
                  durationMinutes: { type: Type.INTEGER },
                  priority: { type: Type.STRING },
                  advice: { type: Type.STRING }
                },
                required: ["subject", "topic", "durationMinutes", "priority", "advice"]
              }
            }
          },
          required: ["sessions"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json({ success: true, source: "gemini", plan: parsedData.sessions });
  } catch (err: any) {
    console.error("Study Plan Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Endpoint 3: AI Assistant Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    let gemini;
    try {
      gemini = await getGeminiAI();
    } catch {
      return res.json({
        success: true,
        source: "simulated_fallback",
        text: generateFallbackReply(message),
        suggestions: [
          "Plan my daily work/study hours",
          "Suggest a water tracker daily goal",
          "Best method for Pomodoro cycles?",
          "How to stay consistent with gym streaks?"
        ]
      });
    }

    // Format chat history for Gemini
    const systemInstruction = `
      You are Atlas, a professional, supportive, and exceptionally wise AI productivity coach, habit specialist, and time-management expert.
      Your tone:
      - Clean, sophisticated, deeply encouraging, and direct (Notion-like and human-centered).
      - Bulleted lists or bold text when appropriate for easy reading.
      - Never sound robotic or clunky.
      - Provide practical hacks (Spaced Repetitions, Pomodoro mechanics, mindfulness habits, and routine balancing).
    `;

    const formattedContents = [];
    if (history && history.length > 0) {
      for (const h of history) {
        formattedContents.push({
          role: h.sender === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      }
    }
    // Add current user message
    formattedContents.push({
      role: "user",
      parts: [{ text: message }]
    });

    // We can also suggest 3 high-value following questions
    const combinedPrompt = message + ` \n\n[System directive: Include exactly 3 quick-reply suggestions for follow-up questions in a separate JSON block or structured ending if wanted, but since you are talking casually, let's keep it simple. Actually, we will query Gemini and parse suggestions or construct them dynamically.]`;

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    const botText = response.text || "I apologize, I'm having trouble analyzing your request. Ready back on track!";
    
    // Create smart suggestions based on response content
    const suggestions = generateSuggestionsForMessage(message, botText);

    res.json({ success: true, source: "gemini", text: botText, suggestions });
  } catch (err: any) {
    console.error("Chat Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Endpoint 4: AI productivity motivation quote generator
app.get("/api/motivation", async (req, res) => {
  try {
    let gemini;
    try {
      gemini = await getGeminiAI();
    } catch {
      const fallbackQuotes = [
        "Focus on progress, not perfection. Today is your canvas.",
        "A system is only as strong as its routine consistency.",
        "Your future self will thank you for the focus you cultivate right now."
      ];
      return res.json({ quote: fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)] });
    }

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "Generate a profound, exceptionally motivating single-sentence productivity quote. Do not add quotes marks, attribution, or titles. Keep it elegant, clear, and focused on systems, daily focus, or micro-habits."
    });

    res.json({ quote: response.text?.trim() || "Small daily disciplines breed exceptional lifelong outcomes." });
  } catch (err: any) {
    res.json({ quote: "Your discipline is the shield that preserves your potential. Keep building." });
  }
});

// Fallback / simulation algorithms
function generateFallbackRoutine(wakeUp: string, sleep: string, workS: string, workE: string, gymH: string, prayers: string[]) {
  const wakeVal = wakeUp || "06:00";
  const sleepVal = sleep || "22:00";
  const wStart = workS || "09:00";
  const wEnd = workE || "17:00";
  const gymVal = gymH || "18:00";

  return [
    { time: wakeVal, duration: 30, title: "Morning Rise & Hydrate", category: "Habit" },
    { time: incrementTime(wakeVal, 30), duration: 45, title: "Mindfulness & Deep Breathing", category: "Personal" },
    { time: incrementTime(wakeVal, 75), duration: 45, title: "Healthy breakfast & Water intake", category: "Habit" },
    { time: wStart, duration: 150, title: "Deep Work Block 1 (High Focus Task)", category: "Work" },
    { time: incrementTime(wStart, 150), duration: 30, title: "Mid-day Pause & Hydration Check", category: "Break" },
    { time: incrementTime(wStart, 180), duration: 120, title: "Collaborative Tasks & Active Correspondence", category: "Work" },
    { time: "13:30", duration: 60, title: "Nutritious Lunch & Quiet Reading pause", category: "Personal" },
    { time: "14:30", duration: 150, title: "Study / Coding / Skill Practice", category: "Study" },
    { time: gymVal, duration: 75, title: "Endurance & Strength Training (Gym)", category: "Gym" },
    { time: incrementTime(gymVal, 90), duration: 20, title: "Prayer / Meditation Transition", category: "Prayer" },
    { time: "20:00", duration: 60, title: "Light Supper & Screen Downtime", category: "Personal" },
    { time: sleepVal, duration: 480, title: "Reconstructive Sleep (Sleep deep)", category: "Sleep" }
  ];
}

function generateFallbackStudyPlan(subject: string, priority: string, topics: string[]) {
  const selectedTopics = topics && topics.length > 0 ? topics : ["Fundamentals", "Practice Problems", "Past Papers Analysis"];
  return selectedTopics.map((topic, index) => {
    const mins = index % 2 === 0 ? 50 : 35;
    return {
      subject,
      topic,
      durationMinutes: mins,
      priority: priority || "Medium",
      advice: index % 2 === 0 
        ? "Apply the Feynman Technique: explain this concept in 2 minutes to a hypothetical 5-year old." 
        : "Spaced retrieval practice: close the references and jot down 5 main key points from memory before writing again."
    };
  });
}

function generateFallbackReply(msg: string): string {
  const prompt = msg.toLowerCase();
  if (prompt.includes("plan") || prompt.includes("routin") || prompt.includes("day")) {
    return "To optimize your plan, focus on structural anchors. Anchor your day with a solid wake-up window, allocate 3 uninterrupted 'deep focus blocks' of 60-90 minutes, align your workout & prayer markers, and budget 8 hours of absolute sleep hygiene. Use the **Daily Planner** screen above, click 'Auto Plan with AI', and I will compile an agenda right in your active scheduler!";
  }
  if (prompt.includes("study") || prompt.includes("exam") || prompt.includes("priority")) {
    return "Great study plans prioritize Retrieval over passive reading. Try: \n\n1. **Structured Pomodoro intervals**: 45 mins study, 10 mins water break.\n2. **Immediate Self-Testing**: Reconstruct diagrams from scratch without peaking.\n3. **Subject Rotation**: Block-allocate 90 mins per high-priority topic. Generate a custom schedule inside the **Planner Page** with countdown trackers!";
  }
  if (prompt.includes("gym") || prompt.includes("train") || prompt.includes("fitness")) {
    return "Our productivity depends heavily on physical endurance and deep brain oxygenation. Keep a standard habit tracker streak going:\n- 4 sessions/week of active output (Gym/Strength/Yoga).\n- Target workout directly at transitions (e.g. 18:00 immediately post-work) to avoid procrastination.\n- Ensure high hydration (2-3L water). See your active **Habit Tracker** above to lock in your daily physical metrics!";
  }
  return "I am Atlas, your personal productivity architect here to help you design a frictionless life, build iron-clad streak consistency, and manage focus. Let me know what we are organizing next: daily study schedules, water habits, task prioritized boards, or custom routine optimization.";
}

function generateSuggestionsForMessage(msg: string, resp: string): string[] {
  const text = msg.toLowerCase() + " " + resp.toLowerCase();
  const options = [];
  if (text.includes("study") || text.includes("exam")) {
    options.push("What is the Feynman Technique?", "How can I block study burnout?", "Suggest a daily revision blueprint");
  } else if (text.includes("routine") || text.includes("plan")) {
    options.push("How to stick to a routine on weekends?", "What are micro-habits?", "Review my sleep cycles");
  } else if (text.includes("gym") || text.includes("habit")) {
    options.push("How to recover gym motivation?", "Set up a routine for reading", "Tips for habit stack cycles");
  } else {
    options.push("Suggest a water habit routine", "Plan my high-focus morning", "How to manage distractions?");
  }
  return options;
}

function incrementTime(timeStr: string, minutesToAdd: number): string {
  try {
    const [hours, mins] = timeStr.split(":").map(Number);
    let totalMins = hours * 60 + mins + minutesToAdd;
    let newHours = Math.floor(totalMins / 60) % 24;
    let newMins = totalMins % 60;
    const hString = String(newHours).padStart(2, "0");
    const mString = String(newMins).padStart(2, "0");
    return `${hString}:${mString}`;
  } catch {
    return "08:00";
  }
}

// Vite integration middleware & static host
if (process.env.NODE_ENV !== "production") {
  import("vite").then(async (viteModule) => {
    const vite = await viteModule.createServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    
    // Fallback for single-page applications
    app.use("*", (req, res, next) => {
      vite.middlewares(req, res, next);
    });
  });
} else {
  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

const serverHost = "0.0.0.0";
app.listen(PORT, serverHost, () => {
  console.log(`Server is booted at http://${serverHost}:${PORT}. Ready for productive flow.`);
});
