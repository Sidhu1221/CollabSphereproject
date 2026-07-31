import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 4001;

try {
  app.listen(PORT, () => {
    console.log(`[AI SERVICE] 🤖 Gemini AI Microservice running on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("[AI SERVICE] ❌ Critical failure starting AI Microservice:", error);
}