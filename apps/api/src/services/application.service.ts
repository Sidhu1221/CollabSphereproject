import {
  createApplication,
  deleteApplication,
  getAllApplications,
  getApplicationById,
  updateApplication,
} from "../repositories/application.repository";
import { CreateApplicationDTO, UpdateApplicationDTO } from "../types/application.types";

export async function createApplicationService(data: CreateApplicationDTO) {
  return await createApplication(data);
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
