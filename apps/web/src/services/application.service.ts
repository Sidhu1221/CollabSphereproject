import { apiClient } from "@/lib/api-client";

export type ApplicationStatus = "pending" | "approved" | "rejected";

export interface Application {
  id: string;
  project_id: string;
  projectId?: string;
  volunteer_id?: string;
  volunteerId?: string;
  status: ApplicationStatus;
  applied_at?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ApplyToProjectPayload {
  projectId: string;
  project_id?: string;
}

export interface UpdateApplicationStatusPayload {
  status: ApplicationStatus;
}

/**
 * Apply to a project.
 * POST http://localhost:4000/api/applications (Payload: { projectId })
 */
export async function applyToProject(projectId: string): Promise<Application> {
  return apiClient.post<Application>("/applications", {
    projectId,
    project_id: projectId,
  });
}

/**
 * Get applications by project ID.
 * GET http://localhost:4000/api/applications/project/${projectId}
 */
export async function getApplicationsByProject(projectId: string): Promise<Application[]> {
  return apiClient.get<Application[]>(`/applications/project/${projectId}`);
}

/**
 * Update status of an application.
 * PUT http://localhost:4000/api/applications/${id}/status
 */
export async function updateApplicationStatus(
  id: string,
  status: "approved" | "rejected"
): Promise<Application> {
  return apiClient.put<Application>(`/applications/${id}/status`, { status });
}
