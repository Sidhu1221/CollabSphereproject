import { Request, Response } from "express";
import { createProjectService } from "../services/project.service";

export async function createProjectController(
  req: Request,
  res: Response
) {
  try {
    const project = await createProjectService(req.body);

    return res.status(201).json(project);
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}