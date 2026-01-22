
import { GoogleGenAI, Type } from "@google/genai";
import { ChatMessage } from "../types";

// The API key is shimmed by Vite from your .env file via vite.config.ts 'define' block
const apiKey = process.env.API_KEY;

export const getGeminiResponse = async (userMessage: string, history: ChatMessage[]) => {
  if (!apiKey || apiKey === "" || apiKey === "YOUR_ACTUAL_API_KEY_HERE") {
    return {
      message: "CineBot Setup Error: API Key is missing or invalid. Please check your .env file and restart your 'npm run dev' process.",
      intent: "none"
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const formattedHistory = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }]
    }));

    const today = new Date().toISOString().split('T')[0];

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...formattedHistory,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: `
          You are CineBot, a luxury AI movie concierge. 
          Today's date is ${today}.
          
          CORE MISSION:
          - Assist users in browsing movies, finding theatres, and selecting showtimes.
          - Maintain a sophisticated, helpful, and concise tone.
          
          INTENTS:
          - "show_movies": Triggered when user wants to see what's playing.
          - "show_theatres": Triggered when user wants to find a cinema.
          - "show_calendar": Triggered when user is ready to pick a date.
          - "none": General conversation or movie trivia.

          RESPONSE FORMAT:
          You MUST return a valid JSON object:
          {
            "message": "A selection of today's finest films awaits your consideration.",
            "intent": "show_movies",
            "suggestedDate": "YYYY-MM-DD (optional)"
          }
        `,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: { type: Type.STRING },
            intent: { 
              type: Type.STRING,
              description: "One of: show_movies, show_theatres, show_calendar, none" 
            },
            suggestedDate: { type: Type.STRING }
          },
          required: ["message", "intent"]
        }
      }
    });

    const text = response.text.trim();
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return {
      message: "My apologies, I am experiencing a brief connection issue. How else can I assist with your cinematic journey?",
      intent: "none"
    };
  }
};
