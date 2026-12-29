import { Router } from "express";
import {
  createApplicationController,
  deleteApplicationController,
  getAllApplicationsController,
  getApplicationByIdController,
  updateApplicationController,
} from "../controllers/application.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";

const router = Router();

router.post("/", authenticateUser, requireRole("volunteer"), createApplicationController);
router.get("/", authenticateUser, getAllApplicationsController);
router.get("/project/:projectId", authenticateUser, getAllApplicationsController);
router.get("/:id", authenticateUser, getApplicationByIdController);
router.put("/:id/status", authenticateUser, updateApplicationController);
router.put("/:id", authenticateUser, requireRole("volunteer"), updateApplicationController);
router.delete("/:id", authenticateUser, requireRole("volunteer"), deleteApplicationController);

export default router;
