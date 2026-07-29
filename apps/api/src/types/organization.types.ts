export interface CreateOrganizationDTO {
  profile_id: string;
  organization_name: string;
  description?: string;
  website?: string;
  location?: string;
  verified?: boolean;
}

export type UpdateOrganizationDTO = Partial<CreateOrganizationDTO>;
