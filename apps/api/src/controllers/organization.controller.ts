import { Request, Response } from "express";
import {
  createOrganizationService,
  deleteOrganizationService,
  getAllOrganizationsService,
  getOrganizationByIdService,
  updateOrganizationService,
} from "../services/organization.service";

export async function createOrganizationController(
  req: Request,
  res: Response
) {
  try {
    const organization = await createOrganizationService(req.body);

    return res.status(201).json(organization);
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function getAllOrganizationsController(
  _req: Request,
  res: Response
) {
  try {
    const organizations = await getAllOrganizationsService();

    return res.status(200).json(organizations);
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function getOrganizationByIdController(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;
    if (!id || typeof id !== "string") {
      return res.status(400).json({ message: "Invalid organization id" });
    }

    const organization = await getOrganizationByIdService(id);

    if (!organization) {
      return res.status(404).json({
        message: "Organization not found",
      });
    }

    return res.status(200).json(organization);
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function updateOrganizationController(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;
    if (!id || typeof id !== "string") {
      return res.status(400).json({ message: "Invalid organization id" });
    }

    const organization = await updateOrganizationService(id, req.body);

    if (!organization) {
      return res.status(404).json({
        message: "Organization not found",
      });
    }

    return res.status(200).json(organization);
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function deleteOrganizationController(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;
    if (!id || typeof id !== "string") {
      return res.status(400).json({ message: "Invalid organization id" });
    }

    const isDeleted = await deleteOrganizationService(id);

    if (!isDeleted) {
      return res.status(404).json({
        message: "Organization not found",
      });
    }

    return res.status(200).json({
      message: "Organization deleted successfully",
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}
