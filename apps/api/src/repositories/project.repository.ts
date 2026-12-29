import supabase from "../lib/supabase.js";
import { CreateProjectDTO, UpdateProjectDTO } from "../types/project.types.js";

export async function createProject(data: CreateProjectDTO) {
  const { data: project, error } = await supabase
    .from("projects")
    .insert(data)
    .select()
    .single();

  if (error) throw error;

  return project;
}

export async function getAllProjects() {
  const { data, error } = await supabase
    .from("projects")
    .select("*");

  if (error) throw error;

  return data ?? [];
}

export async function getProjectById(id: string) {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;

  return data;
}

export async function updateProject(id: string, data: UpdateProjectDTO) {
  const { data: project, error } = await supabase
    .from("projects")
    .update(data)
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) throw error;

  return project;
}

export async function deleteProject(id: string): Promise<boolean> {
  const { data, error } = await supabase
    .from("projects")
    .delete()
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) throw error;

  return Boolean(data);
}
export async function getProjectStatus(id: string) {
  const { data, error } = await supabase
    .from("projects")
    .select("status")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;

  return data;
}

export async function getProjectOwner(id: string) {
  const { data, error } = await supabase
    .from("projects")
    .select("organization_id")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;

  return data;
}