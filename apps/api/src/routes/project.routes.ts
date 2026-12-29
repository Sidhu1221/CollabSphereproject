import { Router } from "express";
import {
  createProjectController,
  deleteProjectController,
  getAllProjectsController,
  getProjectByIdController,
  updateProjectController,
} from "../controllers/project.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";

const router = Router();

router.post("/", authenticateUser, requireRole("organization"), createProjectController);
router.get("/", getAllProjectsController);
router.get("/:id", getProjectByIdController);
router.put("/:id", authenticateUser, requireRole("organization"), updateProjectController);
router.delete("/:id", authenticateUser, requireRole("organization"), deleteProjectController);

export default router;
