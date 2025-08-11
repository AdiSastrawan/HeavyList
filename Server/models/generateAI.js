import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.

export async function generateDesc(bandName) {
  const ai = new GoogleGenAI({});
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Write a concise band biodata in 2–3 sentences for ${bandName}, mentioning their origin, genre, notable achievements, and any unique facts about them.`,
  });
  return response.text;
}
