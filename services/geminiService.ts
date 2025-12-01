import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateEmailDraft = async (userInput: string): Promise<string> => {
  try {
    const prompt = `
      You are an expert professional communication assistant for a UI/UX Designer's portfolio website.
      
      Task:
      Draft a polite, concise, and professional inquiry email based on the user's rough input.
      The email is intended to be sent TO the designer (me) FROM the user.
      
      User Input: "${userInput}"
      
      Requirements:
      - Subject line included.
      - Tone: Professional, enthusiastic, yet direct.
      - Max words: 150.
      - Do not include placeholders like "[Your Name]" unless absolutely necessary, try to keep it generic enough to copy-paste or just use "I".
      - Return ONLY the drafted email content (Subject + Body).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate draft. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating draft. Please try manually writing the email.";
  }
};