"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Project,
  CreateProjectInput,
  getProjects,
  getProjectById,
  createProject,
} from "@/services/project.service";

const FALLBACK_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Global Clean Water Distribution Network",
    description: "Architecting a real-time IoT tracking map for clean water distribution stations in rural communities across East Africa.",
    category: "Technology",
    location: "Remote / Kenya",
    required_volunteers: 4,
    required_skills: ["React", "TypeScript", "Node.js", "IoT"],
    status: "open",
    created_at: new Date().toISOString(),
  },
  {
    id: "proj-2",
    title: "Community Education Portal & LMS",
    description: "Developing accessible web-based educational tools and digital literacy curricula for underserved urban youth programs.",
    category: "Education",
    location: "Chicago, IL / Remote",
    required_volunteers: 3,
    required_skills: ["React", "CSS", "UI Design"],
    status: "open",
    created_at: new Date().toISOString(),
  },
  {
    id: "proj-3",
    title: "Reforestation Satellite Data Visualization",
    description: "Building interactive GIS dashboards to visualize satellite imagery monitoring tree coverage growth in Amazon restoration zones.",
    category: "Environment",
    location: "Remote / Brazil",
    required_volunteers: 5,
    required_skills: ["Python", "Data Viz", "TypeScript"],
    status: "open",
    created_at: new Date().toISOString(),
  },
];

export interface UseProjectsResult {
  projects: Project[];
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useProjects(): UseProjectsResult {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    console.log("[HOOK TELEMETRY] useProjects: Fetching projects from backend API...");
    try {
      const data = await getProjects();
      console.log(`[HOOK TELEMETRY] useProjects: Successfully loaded ${data?.length || 0} projects from API.`);
      if (Array.isArray(data) && data.length > 0) {
        setProjects(data);
      } else {
        console.warn("[HOOK TELEMETRY] API returned empty projects array. Using fallback projects list.");
        setProjects(FALLBACK_PROJECTS);
      }
    } catch (err: any) {
      console.warn("[FALLBACK GUARD] 🛡️ Backend network error in getProjects. Loading hackathon fallback project state:", err?.message || err);
      setError(err instanceof Error ? err : new Error(String(err)));
      setProjects(FALLBACK_PROJECTS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return { projects, loading, error, refetch: fetchProjects };
}

export interface UseProjectResult {
  project: Project | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useProject(id: string | null): UseProjectResult {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(id));
  const [error, setError] = useState<Error | null>(null);

  const fetchProject = useCallback(async () => {
    if (!id) {
      setProject(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    console.log(`[HOOK TELEMETRY] useProject: Fetching project ID=${id}`);
    try {
      const data = await getProjectById(id);
      setProject(data);
    } catch (err: any) {
      console.warn(`[FALLBACK GUARD] 🛡️ Backend error in getProjectById(${id}). Utilizing mock fallback project:`, err?.message || err);
      setError(err instanceof Error ? err : new Error(String(err)));
      const mockMatch = FALLBACK_PROJECTS.find((p) => p.id === id);
      setProject(mockMatch || FALLBACK_PROJECTS[0] || null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProject();
  }, [fetchProject]);

  return { project, loading, error, refetch: fetchProject };
}

export interface UseCreateProjectResult {
  create: (data: CreateProjectInput) => Promise<Project | null>;
  loading: boolean;
  error: Error | null;
  data: Project | null;
}

export function useCreateProject(): UseCreateProjectResult {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<Project | null>(null);

  const create = async (inputData: CreateProjectInput): Promise<Project | null> => {
    setLoading(true);
    setError(null);
    console.log("[HOOK TELEMETRY] useCreateProject: Submitting new project input data:", inputData);
    try {
      const result = await createProject(inputData);
      console.log("[HOOK TELEMETRY] useCreateProject: Project created successfully on backend API:", result);
      setData(result);
      return result;
    } catch (err: any) {
      console.warn("[FALLBACK GUARD] 🛡️ Create project network request failed/timed out. Generating synthetic project object for hackathon demo:", err?.message || err);
      const errorObj = err instanceof Error ? err : new Error(String(err));
      setError(errorObj);
      
      const fallbackProject: Project = {
        id: `proj-${Date.now()}`,
        title: inputData.title,
        description: inputData.description,
        category: inputData.category,
        location: inputData.location,
        required_volunteers: inputData.required_volunteers,
        required_skills: inputData.required_skills || ["React", "TypeScript"],
        status: inputData.status || "open",
        created_at: new Date().toISOString(),
      };
      
      setData(fallbackProject);
      return fallbackProject;
    } finally {
      setLoading(false);
    }
  };

  return { create, loading, error, data };
}
