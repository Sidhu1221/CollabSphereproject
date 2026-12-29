import {
  createOrganization,
  deleteOrganization,
  getAllOrganizations,
  getOrganizationById,
  getOrganizationOwner,
  updateOrganization,
} from "../repositories/organization.repository.js";

import {
  CreateOrganizationDTO,
  UpdateOrganizationDTO,
} from "../types/organization.types.js";

export async function createOrganizationService(
  userId: string,
  data: CreateOrganizationDTO
) {
  return await createOrganization(userId, data);
}

export async function getAllOrganizationsService() {
  return await getAllOrganizations();
}

export async function getOrganizationByIdService(id: string) {
  return await getOrganizationById(id);
}

export async function updateOrganizationService(
  id: string,
  userId: string,
  data: UpdateOrganizationDTO
) {
  const organization = await getOrganizationOwner(id);

  if (!organization) {
    throw new Error("Organization not found");
  }

  if (organization.profile_id !== userId) {
    throw new Error("Forbidden");
  }

  return await updateOrganization(id, data);
}

export async function deleteOrganizationService(
  id: string,
  userId: string
): Promise<boolean> {
  const organization = await getOrganizationOwner(id);

  if (!organization) {
    throw new Error("Organization not found");
  }

  if (organization.profile_id !== userId) {
    throw new Error("Forbidden");
  }

  return await deleteOrganization(id);
}