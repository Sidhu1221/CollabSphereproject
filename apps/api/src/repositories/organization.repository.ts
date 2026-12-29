import supabase from "../lib/supabase.js";
import { CreateOrganizationDTO, UpdateOrganizationDTO } from "../types/organization.types.js";

export async function createOrganization(
  userId: string,
  data: CreateOrganizationDTO
) {
  const { data: organization, error } = await supabase
    .from("organizations")
    .insert({
      ...data,
      profile_id: userId,
    })
    .select()
    .single();

  if (error) throw error;

  return organization;
}

export async function getAllOrganizations() {
  const { data, error } = await supabase
    .from("organizations")
    .select("*");
  if (error) throw error;

  return data ?? [];
}

export async function getOrganizationById(id: string) {
  const { data, error } = await supabase
    .from("organizations")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;

  return data;
}

export async function updateOrganization(id: string, data: UpdateOrganizationDTO) {
  const { data: organization, error } = await supabase
    .from("organizations")
    .update(data)
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) throw error;

  return organization;
}

export async function deleteOrganization(id: string): Promise<boolean> {
  const { data, error } = await supabase
    .from("organizations")
    .delete()
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) throw error;

  return Boolean(data);
}

export async function getOrganizationOwner(id: string) {
  const { data, error } = await supabase
    .from("organizations")
    .select("profile_id")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;

  return data;
}

export async function getOrganizationByProfileId(profileId: string) {
  const { data, error } = await supabase
    .from("organizations")
    .select("id")
    .eq("profile_id", profileId)
    .maybeSingle();

  if (error) throw error;

  return data;
}