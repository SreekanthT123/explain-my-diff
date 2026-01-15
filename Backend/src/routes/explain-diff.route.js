import express from "express";
import { explainDiff } from "../services/explain-diff.service.js";

const router = express.Router();

router.post("/explain-diff", async (req, res) => {
  const { before, after, context } = req.body;

  if (
    !before ||
    !after ||
    typeof before !== "string" ||
    typeof after !== "string" ||
    !before.trim() ||
    !after.trim()
  ) {
    return res.status(400).json({
      error: "Both before and after inputs are required"
    });
  }

  try {
    const result = await explainDiff(before, after, context);
    res.json(result);
  } catch {
    res.status(500).json({
      error: "Unable to explain diff"
    });
  }
});

export default router;
