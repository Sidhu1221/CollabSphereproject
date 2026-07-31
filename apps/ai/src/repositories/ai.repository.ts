import { ai, hasApiKey } from "../config/gemini.js";

export class AiRepository {
  async generateStructuredResponse(
    systemInstruction: string,
    prompt: string
  ): Promise<string | null> {
    if (!hasApiKey || !ai) {
      console.warn("[GEMINI AI REPOSITORY] ⚠️ GEMINI_API_KEY is missing or unconfigured. Triggering offline AI fallback.");
      return null;
    }

    try {
      console.log(`[GEMINI AI REPOSITORY] 🤖 Invoking model 'gemini-2.5-flash' with structured JSON response config...`);
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
        },
      });

      const rawText = response.text ?? null;
      console.log(`[GEMINI AI REPOSITORY] ✓ Received response from Gemini (length: ${rawText ? rawText.length : 0} chars)`);
      return rawText;
    } catch (error) {
      console.error("[GEMINI AI REPOSITORY] ❌ Exception in generateStructuredResponse:", error);
      return null;
    }
  }
}

export default AiRepository;
