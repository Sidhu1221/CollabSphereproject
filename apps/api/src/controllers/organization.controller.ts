import { Request, Response } from "express";
import {
  createOrganizationService,
  deleteOrganizationService,
  getAllOrganizationsService,
  getOrganizationByIdService,
  updateOrganizationService,
} from "../services/organization.service.js";

export async function createOrganizationController(
  req: Request,
  res: Response
) {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const organization = await createOrganizationService(
      req.user.id,
      req.body
    );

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
      return res.status(400).json({
        message: "Invalid organization id",
      });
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
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return res.status(400).json({
        message: "Invalid organization id",
      });
    }

    const organization = await updateOrganizationService(
      id,
      req.user.id,
      req.body
    );

    return res.status(200).json(organization);
  } catch (error: any) {
    if (error.message === "Organization not found") {
      return res.status(404).json({
        message: error.message,
      });
    }

    if (error.message === "Forbidden") {
      return res.status(403).json({
        message: error.message,
      });
    }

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
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return res.status(400).json({
        message: "Invalid organization id",
      });
    }

    await deleteOrganizationService(id, req.user.id);

    return res.status(200).json({
      message: "Organization deleted successfully",
    });
  } catch (error: any) {
    if (error.message === "Organization not found") {
      return res.status(404).json({
        message: error.message,
      });
    }

    if (error.message === "Forbidden") {
      return res.status(403).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: error.message,
    });
  }
}