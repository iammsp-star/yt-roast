import { GoogleGenAI, Type } from "@google/genai";
import { YouTubeData } from "./youtube";

export interface RoastReport {
  roastTitle: string;
  brainRotScore: number;
  redFlags: string[];
  brutalPersonalityDescription: string;
  topObsession: string;
  prescription: string;
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function generateYouTubeRoast(
  youtubeData: YouTubeData,
): Promise<RoastReport> {
  const payload = JSON.stringify(youtubeData, null, 2);

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `You are an unhinged, sarcastic internet comedian and psychologist. Analyze this user's YouTube subscriptions and video data and roast them mercilessly with dark humor, internet slang, and psychological accuracy.

Data:
${payload}

Return ONLY a strict JSON object matching this schema. No markdown code blocks, no extra prose, no explanations.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          roastTitle: { type: Type.STRING },
          brainRotScore: { type: Type.INTEGER },
          redFlags: { type: Type.ARRAY, items: { type: Type.STRING } },
          brutalPersonalityDescription: { type: Type.STRING },
          topObsession: { type: Type.STRING },
          prescription: { type: Type.STRING },
        },
        required: [
          "roastTitle",
          "brainRotScore",
          "redFlags",
          "brutalPersonalityDescription",
          "topObsession",
          "prescription",
        ],
      },
    },
  });

  const raw = response.text ?? "";
  const cleaned = raw.replace(/```json\n|```\n|```/g, "").trim();
  return JSON.parse(cleaned) as RoastReport;
}
