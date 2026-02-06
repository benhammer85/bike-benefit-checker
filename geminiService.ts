
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";
import { AnalysisResult } from "../types";

export const analyzeBikePurchase = async (
  input: string | { data: string; mimeType: string }
): Promise<AnalysisResult> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    throw new Error("API Key is missing. Please configure the environment variable API_KEY.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const contents: any[] = [];
  
  if (typeof input === 'string') {
    contents.push({ text: `User Input: ${input}\n\nTask: Analyze this description for bike benefit eligibility.` });
  } else {
    contents.push({
      inlineData: input
    });
    contents.push({ text: "Task: Analyze this image. If it is a receipt, extract the items and name. If it is a product, determine its eligibility. Return JSON." });
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: contents },
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING },
            itemName: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            isReceiptDetected: { type: Type.BOOLEAN },
            estimatedCost: { type: Type.STRING }
          },
          required: ["status", "reasoning", "recommendations", "isReceiptDetected"]
        }
      },
    });

    const text = response.text;
    if (!text) throw new Error("The AI provided an empty response.");
    
    return JSON.parse(text) as AnalysisResult;
  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    
    // Provide user-friendly error messages
    if (error.message?.includes("API_KEY_INVALID")) {
      throw new Error("The provided API key is invalid. Please check your configuration.");
    }
    
    throw new Error(error.message || "Failed to analyze the item. Please try again.");
  }
};
