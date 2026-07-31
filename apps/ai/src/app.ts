import express from "express";
import cors from "cors";
import aiRoutes from "./routes/ai.routes.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

app.use("/api", aiRoutes);
app.use("/api/ai", aiRoutes);
app.use("/ai", aiRoutes);

app.get("/health", (_, res) => {
  res.json({
    service: "ai",
    status: "healthy",
  });
});

export default app;