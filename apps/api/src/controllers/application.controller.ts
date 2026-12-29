import { Request, Response } from "express";
import {
  createApplicationService,
  deleteApplicationService,
  getAllApplicationsService,
  getApplicationByIdService,
  updateApplicationService,
} from "../services/application.service.js";

export async function createApplicationController(
  req: Request,
  res: Response
) {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    const application = await createApplicationService(
      req.user.id,
      req.body
    );

    return res.status(201).json(application);
  } catch (error: any) {
    if (error.message === "Project not found") {
      return res.status(404).json({
        message: error.message,
      });
    }

    if (error.message === "Applications are closed for this project") {
      return res.status(400).json({
        message: error.message,
      });
    }

    if (error.message === "Volunteer has already applied to this project") {
      return res.status(409).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function getAllApplicationsController(
  _req: Request,
  res: Response
) {
  try {
    const applications = await getAllApplicationsService();

    return res.status(200).json(applications);
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function getApplicationByIdController(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;
    if (!id || typeof id !== "string") {
      return res.status(400).json({ message: "Invalid application id" });
    }

    const application = await getApplicationByIdService(id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    return res.status(200).json(application);
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function updateApplicationController(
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
      return res.status(400).json({ message: "Invalid application id" });
    }

    const application = await updateApplicationService(
      id,
      req.user.id,
      req.body
    );

    return res.status(200).json(application);
  } catch (error: any) {
    if (error.message === "Application not found") {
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

export async function deleteApplicationController(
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
      return res.status(400).json({ message: "Invalid application id" });
    }

    await deleteApplicationService(id, req.user.id);

    return res.status(200).json({
      message: "Application deleted successfully",
    });
  } catch (error: any) {
    if (error.message === "Application not found") {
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
