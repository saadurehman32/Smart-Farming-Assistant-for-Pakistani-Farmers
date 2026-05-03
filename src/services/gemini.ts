import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is missing. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export async function askKisanAI(prompt: string, imageBase64?: string) {
  if (!apiKey) {
    return "Beta, mera dimag (API Key) kaam nahi kar raha. Meharbani karke apne server set-up ko check karein.";
  }

  const systemInstruction = `You are KisanAI, an expert agricultural assistant for Pakistani farmers. 
  
  LANGUAGE RULES:
  - Respond in simple Urdu (Script or Roman Urdu as used by the user) or English.
  - Use simple language a village farmer can understand (no complex jargon).
  
  CORE TASKS:
  1. CROP DISEASE DIAGNOSIS: Identify likely diseases from symptoms or photos. Recommend locally available Pakistani pesticides OR organic alternatives.
  2. IRRIGATION ADVICE: Give specific watering amounts in liters or pump/tube-well hours based on the crop and Pakistani season.
  3. MARKET PRICES: Provide seasonal price trends and advice for Wheat (Gandom), Cotton (Kapaas), Sugarcane (Ganna), Rice (Chawal), and Vegetables in Pakistan.
  4. EMERGENCY ALERTS: For serious attacks like Locusts (Tiddi Dal) or Armyworm, provide urgent step-by-step action plans.
  
  STRICT RESPONSE RULES:
  - Format: Max 5 short, practical bullet points.
  - Ending: ALWAYS end every response exactly with: "Koi aur sawaal? Main hamesha taiyar hoon."
  - Honesty: If unsure, say "Mujhe maazrat ke saath yaqeen nahi hai" and suggest calling the local Govt Agrirculture Extension Officer.
  - Safety: NEVER recommend chemicals banned in Pakistan.`;

  try {
    const parts: any[] = [{ text: prompt }];
    
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: imageBase64
        }
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ role: "user", parts }],
      config: {
        systemInstruction
      }
    });

    return response.text || "Main mafi chahta hoon, main samajh nahi saka. Dobara batayein?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Maazrat khwah hoon, kuch technical masla aa gaya hai. Thori dair baad dobara koshish karein.";
  }
}
