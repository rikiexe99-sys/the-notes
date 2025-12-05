import { GoogleGenAI, Type } from "@google/genai";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Model to be used for text tasks
const MODEL_NAME = 'gemini-2.5-flash';

/**
 * Generates a thoughtful, intriguing icebreaker question using Gemini.
 */
export const generateIcebreaker = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: "Generate a short, thoughtful, and intriguing question to ask someone anonymously. It should have a vintage, classic vibe. Avoid slang. Max 15 words. Just the question, no quotes.",
    });

    return response.text?.trim() || "What is a memory you cherish?";
  } catch (error) {
    console.error("Gemini Icebreaker Error:", error);
    return "What keeps you up at night?"; // Fallback
  }
};

/**
 * Checks if a message is toxic or harmful.
 */
export const moderateMessage = async (message: string): Promise<{ isSafe: boolean; reason?: string }> => {
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Analyze the following anonymous message for bullying, hate speech, severe toxicity, or sexual harassment. 
      Message: "${message}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isSafe: { type: Type.BOOLEAN, description: "True if the message is safe to send, False if it contains hate speech, bullying, or severe toxicity." },
            reason: { type: Type.STRING, description: "A very short explanation of why it was flagged, if applicable." },
          },
        },
      },
    });

    const jsonText = response.text;
    if (!jsonText) return { isSafe: true };
    
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Gemini Moderation Error:", error);
    // In case of error, we fail safe (or fail closed depending on policy, here we allow to avoid blocking valid users if API is down)
    return { isSafe: true }; 
  }
};