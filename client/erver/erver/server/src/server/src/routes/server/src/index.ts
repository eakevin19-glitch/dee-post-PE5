import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import publishRouter from "./routes/publish";

dotenv.config();

const app = express();

app.use(cors({
origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/api/health", (_req, res) => {
res.json({
success: true,
app: "KEVIN OFFICIAL SOCIAL PRO"
});
});

app.use("/api/publish", publishRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(Server running on port ${PORT});
});
