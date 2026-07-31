import { Router } from "express";
import {
  createProjectController,
  deleteProjectController,
  getAllProjectsController,
  getProjectByIdController,
  updateProjectController,
} from "../controllers/project.controller";
import { authenticateUser } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware";

const router = Router();

router.post("/", authenticateUser, requireRole("organization"), createProjectController);
router.get("/", getAllProjectsController);
router.get("/:id", getProjectByIdController);
router.put("/:id", authenticateUser, requireRole("organization"), updateProjectController);
router.delete("/:id", authenticateUser, requireRole("organization"), deleteProjectController);

export default router;
