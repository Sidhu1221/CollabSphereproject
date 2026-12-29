import { Router } from "express";
import {
  createOrganizationController,
  deleteOrganizationController,
  getAllOrganizationsController,
  getOrganizationByIdController,
  updateOrganizationController,
} from "../controllers/organization.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";
import { requireRole } from "../middleware/role.middleware.js";

const router = Router();

router.post("/", authenticateUser, requireRole("organization"), createOrganizationController);
router.get("/", getAllOrganizationsController);
router.get("/:id", getOrganizationByIdController);
router.put("/:id", authenticateUser, requireRole("organization"), updateOrganizationController);
router.delete("/:id", authenticateUser, requireRole("organization"), deleteOrganizationController);

export default router;
