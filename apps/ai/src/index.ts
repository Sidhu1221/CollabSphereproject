import app from "./app.js";

const PORT = 5001;

app.listen(PORT, () => {
    console.log(`AI Service running on http://localhost:${PORT}`);
});