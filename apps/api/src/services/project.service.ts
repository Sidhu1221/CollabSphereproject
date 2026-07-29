import { createProject } from "../repositories/project.repository";
import { CreateProjectDTO } from "../types/project.types";

export async function createProjectService(
  data: CreateProjectDTO
) {
  return await createProject(data);
}