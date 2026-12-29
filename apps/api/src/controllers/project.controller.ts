import { Request, Response } from "express";
import {
  createProjectService,
  deleteProjectService,
  getAllProjectsService,
  getProjectByIdService,
  updateProjectService,
} from "../services/project.service.js";

export async function createProjectController(
  req: Request,
  res: Response
) {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const project = await createProjectService(req.user.id, req.body);

    return res.status(201).json(project);
  } catch (error: any) {
    if (error.message === "Organization not found") {
      return res.status(404).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function getAllProjectsController(
  _req: Request,
  res: Response
) {
  try {
    const projects = await getAllProjectsService();

    return res.status(200).json(projects);
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function getProjectByIdController(
  req: Request,
  res: Response
) {
  try {
    const { id } = req.params;

    if (!id || typeof id !== "string") {
      return res.status(400).json({
        message: "Invalid project id",
      });
    }

    const project = await getProjectByIdService(id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    return res.status(200).json(project);
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function updateProjectController(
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
        message: "Invalid project id",
      });
    }

    const project = await updateProjectService(
      id,
      req.user.id,
      req.body
    );

    return res.status(200).json(project);
  } catch (error: any) {
    if (error.message === "Project not found") {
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

export async function deleteProjectController(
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
        message: "Invalid project id",
      });
    }

    await deleteProjectService(id, req.user.id);

    return res.status(200).json({
      message: "Project deleted successfully",
    });
  } catch (error: any) {
    if (error.message === "Project not found") {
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