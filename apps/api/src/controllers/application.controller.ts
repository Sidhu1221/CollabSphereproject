import { Request, Response } from "express";
import {
  createApplicationService,
  deleteApplicationService,
  getAllApplicationsService,
  getApplicationByIdService,
  updateApplicationService,
} from "../services/application.service";

export async function createApplicationController(
  req: Request,
  res: Response
) {
  try {
    const application = await createApplicationService(req.body);

    return res.status(201).json(application);
  } catch (error: any) {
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
    const { id } = req.params;
    const application = await updateApplicationService(id, req.body);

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

export async function deleteApplicationController(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;
    const isDeleted = await deleteApplicationService(id);

    if (!isDeleted) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    return res.status(200).json({
      message: "Application deleted successfully",
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}
