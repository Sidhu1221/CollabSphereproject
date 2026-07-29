import { Router } from "express";
import {
  createOrganizationController,
  deleteOrganizationController,
  getAllOrganizationsController,
  getOrganizationByIdController,
  updateOrganizationController,
} from "../controllers/organization.controller";

const router = Router();

router.post("/", createOrganizationController);
router.get("/", getAllOrganizationsController);
router.get("/:id", getOrganizationByIdController);
router.put("/:id", updateOrganizationController);
router.delete("/:id", deleteOrganizationController);

export default router;
