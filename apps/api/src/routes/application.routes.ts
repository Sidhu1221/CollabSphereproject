import { Router } from "express";
import {
  createApplicationController,
  deleteApplicationController,
  getAllApplicationsController,
  getApplicationByIdController,
  updateApplicationController,
} from "../controllers/application.controller";

const router = Router();

router.post("/", createApplicationController);
router.get("/", getAllApplicationsController);
router.get("/:id", getApplicationByIdController);
router.put("/:id", updateApplicationController);
router.delete("/:id", deleteApplicationController);

export default router;
