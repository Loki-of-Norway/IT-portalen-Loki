import { GoogleGenAI } from "@google/genai";
import { KNOWLEDGE_BASE } from "../constants";

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const sendMessageToGemini = async (
  userMessage: string,
  history: { role: 'user' | 'model'; text: string }[] = []
) => {
  const ai = getAiClient();
  
  // Format history for the API
  const historyForApi = history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.text }],
  }));

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview', // Using Flash for faster chat responses
      config: {
        systemInstruction: KNOWLEDGE_BASE,
        temperature: 0.7, // Slightly creative/playful for Loki persona
      },
      history: historyForApi
    });

    const response = await chat.sendMessage({ message: userMessage });
    return response.text;
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    throw error;
  }
};