export interface CreateProjectDTO {
  organization_id?: string;
  title: string;
  description: string;
  category?: string;
  location?: string;
  required_volunteers?: number;
  start_date?: string;
  end_date?: string;
  status?: string;
}

export type UpdateProjectDTO = Partial<CreateProjectDTO>;
