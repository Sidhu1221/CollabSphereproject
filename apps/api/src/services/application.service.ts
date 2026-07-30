import {
  createApplication,
  deleteApplication,
  getAllApplications,
  getApplicationById,
  getApplicationByProjectAndVolunteer,
  updateApplication,
} from "../repositories/application.repository";

import { getProjectStatus } from "../repositories/project.repository";
import { CreateApplicationDTO, UpdateApplicationDTO } from "../types/application.types";

export async function createApplicationService(
  data: CreateApplicationDTO
) {
  // 1. Check if project exists
  const project = await getProjectStatus(data.project_id);

  if (!project) {
    throw new Error("Project not found");
  }

  // 2. Check if project is open
  if (project.status.toLowerCase() !== "open") {
    throw new Error("Applications are closed for this project");
  }

  // 3. Check for duplicate application
  const existingApplication =
    await getApplicationByProjectAndVolunteer(
      data.project_id,
      data.volunteer_id
    );

  if (existingApplication) {
    throw new Error("Volunteer has already applied to this project");
  }

  // 4. Set default status
  const applicationData = {
    ...data,
    status: data.status ?? "pending",
  };

  // 5. Create application
  return await createApplication(applicationData);
}

export async function getAllApplicationsService() {
  return await getAllApplications();
}

export async function getApplicationByIdService(id: string) {
  return await getApplicationById(id);
}

export async function updateApplicationService(
  id: string,
  data: UpdateApplicationDTO
) {
  return await updateApplication(id, data);
}

export async function deleteApplicationService(id: string): Promise<boolean> {
  return await deleteApplication(id);
}
