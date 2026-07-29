import express from "express";

const app = express();

app.use(express.json());

app.get("/health", (_, res) => {
    res.json({
        service: "ai",
        status: "healthy"
    });
});

export default app;