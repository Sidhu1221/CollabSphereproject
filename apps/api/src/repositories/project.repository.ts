import  supabase  from "../lib/supabase";
import { CreateProjectDTO } from "../types/project.types";

export async function createProject(data: CreateProjectDTO) {
  const { data: project, error } = await supabase
    .from("projects")
    .insert(data)
    .select()
    .single();

  if (error) throw error;

  return project;
}