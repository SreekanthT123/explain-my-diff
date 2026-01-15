import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import explainDiffRoutes from "./routes/explain-diff.route.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "10kb" }));

app.use("/api", explainDiffRoutes);

app.get("/health", (_, res) => {
  res.json({ status: "ok123" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
