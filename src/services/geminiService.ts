import { GoogleGenAI, Type } from "@google/genai";
import { Level, Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateAIQuestions(topic: string, level: Level, count: number = 5): Promise<Question[]> {
  const prompt = `Generate ${count} English grammar questions for ${level} level on the topic "${topic}".
  The response must be in JSON format as an array of objects.
  Each object should have:
  - id: unique string
  - type: one of 'mcq', 'fill', 'correction', 'translation'
  - text: the question text
  - options: array of 4 strings (only for mcq)
  - answer: the correct answer string
  - explanation: simple explanation in English
  - hindiExplanation: simple explanation in Hindi
  - difficulty: "${level}"

  Ensure the questions are high quality and follow the topic rules.
  For 'translation', provide a Hindi sentence and ask for the English translation.
  For 'correction', provide an incorrect English sentence and ask for the correct one.
  For 'fill', provide a sentence with a blank (e.g., "I ___ to school.") and ask for the missing word.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING },
              text: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              answer: { type: Type.STRING },
              explanation: { type: Type.STRING },
              hindiExplanation: { type: Type.STRING },
              difficulty: { type: Type.STRING }
            },
            required: ["id", "type", "text", "answer", "explanation", "hindiExplanation", "difficulty"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("AI Generation Error:", error);
    return [];
  }
}
