import express from "express";
import cors from "cors";
import projectRoutes from "./routes/project.routes";
import organizationRoutes from "./routes/organization.routes";
import applicationRoutes from "./routes/application.routes";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

app.use("/projects", projectRoutes);
app.use("/organizations", organizationRoutes);
app.use("/applications", applicationRoutes);

app.use("/api/projects", projectRoutes);
app.use("/api/organizations", organizationRoutes);
app.use("/api/applications", applicationRoutes);

app.get("/health", (_, res) => {
  res.json({
    status: "ok",
    service: "api",
  });
});

export default app;