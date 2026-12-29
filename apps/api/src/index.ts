import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;

try {
  app.listen(PORT, () => {
    console.log(`[API SERVER] 🚀 Core Express API running on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("[API SERVER] ❌ Critical failure starting Express API server:", error);
}