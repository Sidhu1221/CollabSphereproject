import "dotenv/config";
import express from "express";
import projectRoutes from "./routes/project.routes";

const app = express();

app.use(express.json());

app.use("/projects", projectRoutes);

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

app.listen(5000, () => {
  console.log("API running");
});