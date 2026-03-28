import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export interface PredictedReaction {
  id: string;
  elements: string[];
  equation: string;
  result: string;
  explanation: string;
  type: 'safe' | 'explosive' | 'gas' | 'liquid';
  animation: 'bubble' | 'spark' | 'cloud' | 'glow';
}

export async function predictReaction(elementSymbols: string[]): Promise<PredictedReaction | null> {
  try {
    const prompt = `You are a fun chemistry teacher for kids. 
    Predict the chemical reaction when these elements are combined: ${elementSymbols.join(', ')}.
    
    CRITICAL: If no significant, common, or interesting chemical reaction occurs between these specific elements, 
    you MUST set the "result" field to exactly "No Chemical Reaction" and "type" to "safe".
    
    If a reaction occurs, provide a kid-friendly explanation.
    
    Return the result in JSON format matching this schema:
    {
      "id": "unique_id",
      "elements": ["Symbol1", "Symbol2"],
      "equation": "Balanced chemical equation or 'N/A'",
      "result": "Common name of the result or 'No Chemical Reaction'",
      "explanation": "Kid-friendly explanation (max 2 sentences)",
      "type": "safe" | "explosive" | "gas" | "liquid",
      "animation": "bubble" | "spark" | "cloud" | "glow",
      "imageUrl": "A descriptive keyword for the resulting compound to fetch an image (e.g., 'salt crystals', 'water splash'). Use 'none' if no reaction."
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            elements: { type: Type.ARRAY, items: { type: Type.STRING } },
            equation: { type: Type.STRING },
            result: { type: Type.STRING },
            explanation: { type: Type.STRING },
            type: { type: Type.STRING, enum: ['safe', 'explosive', 'gas', 'liquid'] },
            animation: { type: Type.STRING, enum: ['bubble', 'spark', 'cloud', 'glow'] },
            imageUrl: { type: Type.STRING }
          },
          required: ["id", "elements", "equation", "result", "explanation", "type", "animation", "imageUrl"]
        }
      }
    });

    const text = response.text;
    if (!text || text.includes('null')) return null;
    
    const parsed = JSON.parse(text);
    
    // Generate a real matching image using gemini-2.5-flash-image
    if (parsed.result && parsed.result !== "No Chemical Reaction") {
      try {
        const imageResponse = await ai.models.generateContent({
          model: "gemini-2.5-flash-image",
          contents: `A high-quality, realistic scientific photo of ${parsed.result}. ${parsed.explanation}. Professional laboratory photography, clean background, sharp focus.`,
          config: {
            imageConfig: {
              aspectRatio: "4:3"
            }
          }
        });

        for (const part of imageResponse.candidates[0].content.parts) {
          if (part.inlineData) {
            parsed.imageUrl = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
        }
      } catch (imgError) {
        console.error("Image Generation Error:", imgError);
        // Fallback to picsum if image generation fails
        if (parsed.imageUrl) {
          parsed.imageUrl = `https://picsum.photos/seed/${encodeURIComponent(parsed.imageUrl)}/400/300`;
        }
      }
    } else {
      parsed.imageUrl = undefined;
    }
    
    return parsed as PredictedReaction;
  } catch (error) {
    console.error("Gemini Reaction Prediction Error:", error);
    return null;
  }
}
