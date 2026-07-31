import { Request, Response } from "express";
import {
  enhanceProjectDescription,
  getVolunteerRecommendations,
} from "../services/ai.service.js";

export async function getRecommendationsController(req: Request, res: Response) {
  try {
    const { skills = [], projects = [] } = req.body;

    const recommendations = await getVolunteerRecommendations(skills, projects);

    return res.status(200).json({
      success: true,
      recommendations,
    });
  } catch (error: any) {
    console.error("Error in getRecommendationsController:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
}

export async function enhanceDescriptionController(req: Request, res: Response) {
  try {
    const { title = "", description = "" } = req.body;

    if (!title && !description) {
      return res.status(400).json({
        success: false,
        message: "Title or description is required",
      });
    }

    const enhanced = await enhanceProjectDescription(title, description);

    return res.status(200).json({
      success: true,
      enhanced,
    });
  } catch (error: any) {
    console.error("Error in enhanceDescriptionController:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
}
