import {
  createProject,
  deleteProject,
  getAllProjects,
  getProjectById,
  updateProject,
} from "../repositories/project.repository";
import { CreateProjectDTO, UpdateProjectDTO } from "../types/project.types";

export async function createProjectService(
  data: CreateProjectDTO
) {
  return await createProject(data);
}

export async function getAllProjectsService() {
  return await getAllProjects();
}

export async function getProjectByIdService(id: string) {
  return await getProjectById(id);
}

export async function updateProjectService(
  id: string,
  data: UpdateProjectDTO
) {
  return await updateProject(id, data);
}

export async function deleteProjectService(id: string): Promise<boolean> {
  return await deleteProject(id);
}
