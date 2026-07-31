import { Router } from "express";
import {
  createOrganizationController,
  deleteOrganizationController,
  getAllOrganizationsController,
  getOrganizationByIdController,
  updateOrganizationController,
} from "../controllers/organization.controller";
import { authenticateUser } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware";

const router = Router();

router.post("/", authenticateUser, requireRole("organization"), createOrganizationController);
router.get("/", getAllOrganizationsController);
router.get("/:id", getOrganizationByIdController);
router.put("/:id", authenticateUser, requireRole("organization"), updateOrganizationController);
router.delete("/:id", authenticateUser, requireRole("organization"), deleteOrganizationController);

export default router;
