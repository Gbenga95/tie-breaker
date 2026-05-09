import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisType, DecisionAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeDecision(
  decision: string,
  type: AnalysisType
): Promise<DecisionAnalysis> {
  const model = "gemini-3-flash-preview";

  let systemInstruction = "";
  let responseSchema: any = {};

  if (type === 'pros-cons') {
    systemInstruction = "You are a logical decision analyst. Divide the user's dilemma into a clear Pros vs Cons breakdown. Be nuanced, considering secondary effects and long-term implications. The summary should be a punchy synthesis of the overall trade-off.";
    responseSchema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        data: {
          type: Type.OBJECT,
          properties: {
            pros: { type: Type.ARRAY, items: { type: Type.STRING } },
            cons: { type: Type.ARRAY, items: { type: Type.STRING } },
            summary: { type: Type.STRING }
          },
          required: ["pros", "cons", "summary"]
        }
      },
      required: ["title", "data"]
    };
  } else if (type === 'swot') {
    systemInstruction = "You are a strategic business analyst. Conduct a formal SWOT analysis. Focus on realistic internal factors (Strengths/Weaknesses) and external market/environment factors (Opportunities/Threats). Provide a high-level strategic overview in the summary.";
    responseSchema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        data: {
          type: Type.OBJECT,
          properties: {
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
            opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
            threats: { type: Type.ARRAY, items: { type: Type.STRING } },
            summary: { type: Type.STRING }
          },
          required: ["strengths", "weaknesses", "opportunities", "threats", "summary"]
        }
      },
      required: ["title", "data"]
    };
  } else if (type === 'comparison') {
    systemInstruction = "You are a comparison expert. Identify 2-3 distinct paths or options from the user's input. Compare them across critical metrics (e.g., Cost, Time, Emotional Toll, Potential Upside). Return a structured table and a balanced recommendation summary.";
    responseSchema = {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        data: {
          type: Type.OBJECT,
          properties: {
            headers: { type: Type.ARRAY, items: { type: Type.STRING }, description: "First header should be 'Feature', followed by the names of the options being compared." },
            rows: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                   feature: { type: Type.STRING }
                },
                additionalProperties: { type: Type.STRING },
                required: ["feature"]
              }
            },
            summary: { type: Type.STRING }
          },
          required: ["headers", "rows", "summary"]
        }
      },
      required: ["title", "data"]
    };
  }

  const response = await ai.models.generateContent({
    model,
    contents: [{ parts: [{ text: decision }] }],
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema
    },
  });

  const analysis = JSON.parse(response.text) as DecisionAnalysis;
  analysis.type = type;
  return analysis;
}
