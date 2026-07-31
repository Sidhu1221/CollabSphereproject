import { Router } from "express";
import {
  enhanceDescriptionController,
  getRecommendationsController,
} from "../controllers/ai.controller.js";

const router = Router();

router.post("/recommend", getRecommendationsController);
router.post("/enhance", enhanceDescriptionController);

export default router;
