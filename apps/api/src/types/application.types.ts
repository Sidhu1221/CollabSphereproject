export interface CreateApplicationDTO {
  project_id: string;
  volunteer_id: string;
  status?: string;
}

export type UpdateApplicationDTO = Partial<CreateApplicationDTO>;
