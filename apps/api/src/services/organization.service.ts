import {
  createOrganization,
  deleteOrganization,
  getAllOrganizations,
  getOrganizationById,
  updateOrganization,
} from "../repositories/organization.repository";
import { CreateOrganizationDTO, UpdateOrganizationDTO } from "../types/organization.types";

export async function createOrganizationService(data: CreateOrganizationDTO) {
  return await createOrganization(data);
}

export async function getAllOrganizationsService() {
  return await getAllOrganizations();
}

export async function getOrganizationByIdService(id: string) {
  return await getOrganizationById(id);
}

export async function updateOrganizationService(id: string, data: UpdateOrganizationDTO) {
  return await updateOrganization(id, data);
}

export async function deleteOrganizationService(id: string): Promise<boolean> {
  return await deleteOrganization(id);
}
