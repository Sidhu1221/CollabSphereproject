export interface CreateOrganizationDTO {
  organization_name: string;
  description?: string;
  website?: string;
  location?: string;
}

export type UpdateOrganizationDTO = Partial<CreateOrganizationDTO>;