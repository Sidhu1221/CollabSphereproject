import { apiClient } from "@/lib/api-client";

export interface Project {
  id: string;
  organization_id?: string;
  title: string;
  description: string;
  category: string;
  location: string;
  required_volunteers: number;
  required_skills?: string[];
  start_date?: string;
  end_date?: string;
  status: "open" | "closed" | "completed";
  created_at?: string;
  updated_at?: string;
}

export interface CreateProjectInput {
  title: string;
  description: string;
  category: string;
  location: string;
  required_volunteers: number;
  required_skills?: string[];
  start_date?: string;
  end_date?: string;
  status?: "open" | "closed" | "completed";
  organization_id?: string;
}

/**
 * Fetch all projects from the backend API.
 * GET http://localhost:4000/api/projects
 */
export async function getProjects(): Promise<Project[]> {
  return apiClient.get<Project[]>("/projects");
}

/**
 * Fetch a single project by ID from the backend API.
 * GET http://localhost:4000/api/projects/${id}
 */
export async function getProjectById(id: string): Promise<Project> {
  return apiClient.get<Project>(`/projects/${id}`);
}

/**
 * Create a new project in the backend API.
 * POST http://localhost:4000/api/projects
 */
export async function createProject(data: CreateProjectInput | any): Promise<Project> {
  return apiClient.post<Project>("/projects", data);
}
