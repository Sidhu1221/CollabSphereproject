import express from "express";
import projectRoutes from "./routes/project.routes";
import organizationRoutes from "./routes/organization.routes";
import applicationRoutes from "./routes/application.routes";

const app = express();

app.use(express.json());

app.use("/projects", projectRoutes);
app.use("/organizations", organizationRoutes);
app.use("/applications", applicationRoutes);

app.get("/health", (_, res) => {
  res.json({
    status: "ok",
    service: "api",
  });
});

export default app;