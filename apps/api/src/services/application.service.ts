import {
  createApplication,
  deleteApplication,
  getAllApplications,
  getApplicationById,
  getApplicationByProjectAndVolunteer,
  getApplicationVolunteer,
  updateApplication,
} from "../repositories/application.repository.js";

import { getProjectStatus } from "../repositories/project.repository.js";
import { CreateApplicationDTO, UpdateApplicationDTO } from "../types/application.types.js";

export async function createApplicationService(
  userId: string,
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
      userId
    );

  if (existingApplication) {
    throw new Error("Volunteer has already applied to this project");
  }

  // 4. Set default status
  const applicationData = {
    ...data,
    volunteer_id: userId,
    status: "pending"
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
  userId: string,
  data: UpdateApplicationDTO
) {
  const application = await getApplicationVolunteer(id);

  if (!application) {
    throw new Error("Application not found");
  }

  if (application.volunteer_id !== userId) {
    throw new Error("Forbidden");
  }

  const updated = await updateApplication(id, data);

  if (!updated) {
    throw new Error("Application not found");
  }

  return updated;
}

export async function deleteApplicationService(
  id: string,
  userId: string
): Promise<boolean> {
  const application = await getApplicationVolunteer(id);

  if (!application) {
    throw new Error("Application not found");
  }

  if (application.volunteer_id !== userId) {
    throw new Error("Forbidden");
  }

  const isDeleted = await deleteApplication(id);

  if (!isDeleted) {
    throw new Error("Application not found");
  }

  return isDeleted;
}
