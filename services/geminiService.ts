
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the Google GenAI client directly using the environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTrainingRecommendation = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user is interested in healthcare training courses. They say: "${query}". 
      Analyze their need and suggest one of our primary courses (Safeguarding, Dementia, Infection Control, Medication, etc.).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            specialty: { type: Type.STRING, description: "The course title or training area recommended." },
            recommendation: { type: Type.STRING, description: "Why this course is essential for their stated goal or role." },
            suggestedAction: { type: Type.STRING, description: "Next step (e.g. Enroll in Adult Safeguarding)." }
          },
          required: ["specialty", "recommendation", "suggestedAction"]
        }
      }
    });

    // Access the text property directly without calling it as a function.
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Training Advisor Error:", error);
    return null;
  }
};
