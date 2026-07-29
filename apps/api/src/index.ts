import express from "express";

const app = express();
const PORT = 5000;

app.get("/health", (_, res) => {
    res.json({ status: "ok" });
});

app.listen(PORT, () => {
    console.log(`API running on http://localhost:${PORT}`);
});