import {
  createProject,
  deleteProject,
  getAllProjects,
  getProjectById,
  getProjectOwner,
  updateProject,
} from "../repositories/project.repository.js";

import { getOrganizationByProfileId } from "../repositories/organization.repository.js";

import {
  CreateProjectDTO,
  UpdateProjectDTO,
} from "../types/project.types.js";

export async function createProjectService(
  userId: string,
  data: CreateProjectDTO
) {
  const organization = await getOrganizationByProfileId(userId);

  if (!organization) {
    throw new Error("Organization not found");
  }

  return await createProject({
    ...data,
    organization_id: organization.id,
  });
}

export async function getAllProjectsService() {
  return await getAllProjects();
}

export async function getProjectByIdService(id: string) {
  return await getProjectById(id);
}

export async function updateProjectService(
  id: string,
  userId: string,
  data: UpdateProjectDTO
) {
  const project = await getProjectOwner(id);

  if (!project) {
    throw new Error("Project not found");
  }

  const organization = await getOrganizationByProfileId(userId);

  if (!organization || project.organization_id !== organization.id) {
    throw new Error("Forbidden");
  }

  return await updateProject(id, data);
}

export async function deleteProjectService(
  id: string,
  userId: string
): Promise<boolean> {
  const project = await getProjectOwner(id);

  if (!project) {
    throw new Error("Project not found");
  }

  const organization = await getOrganizationByProfileId(userId);

  if (!organization || project.organization_id !== organization.id) {
    throw new Error("Forbidden");
  }

  return await deleteProject(id);
}