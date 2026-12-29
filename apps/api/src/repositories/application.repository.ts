import supabase from "../lib/supabase.js";
import { CreateApplicationDTO, UpdateApplicationDTO } from "../types/application.types.js";

export async function createApplication(data: CreateApplicationDTO) {
  const { data: application, error } = await supabase
    .from("applications")
    .insert(data)
    .select()
    .single();

  if (error) throw error;

  return application;
}

export async function getAllApplications() {
  const { data, error } = await supabase
    .from("applications")
    .select("*");

  if (error) throw error;

  return data ?? [];
}

export async function getApplicationById(id: string) {
  const { data, error } = await supabase
    .from("applications")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;

  return data;
}

export async function getApplicationByProjectAndVolunteer(
  projectId: string,
  volunteerId: string
) {
  const { data, error } = await supabase
    .from("applications")
    .select("*")
    .eq("project_id", projectId)
    .eq("volunteer_id", volunteerId)
    .maybeSingle();

  if (error) throw error;

  return data;
}

export async function updateApplication(id: string, data: UpdateApplicationDTO) {
  const { data: application, error } = await supabase
    .from("applications")
    .update(data)
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) throw error;

  return application;
}

export async function getApplicationVolunteer(id: string) {
  const { data, error } = await supabase
    .from("applications")
    .select("volunteer_id")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;

  return data;
}

export async function deleteApplication(id: string): Promise<boolean> {
  const { data, error } = await supabase
    .from("applications")
    .delete()
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) throw error;

  return Boolean(data);
}

