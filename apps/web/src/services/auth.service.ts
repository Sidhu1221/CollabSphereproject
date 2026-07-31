import { supabase } from "@/lib/supabase";

export type UserRole = "volunteer" | "organization";

export async function signUp(
  fullName: string,
  email: string,
  password: string,
  role: UserRole,
  skills: string[] = []
) {
  return supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role,
        skills,
      },
    },
  });
}

export async function signIn(email: string, password: string) {
  return supabase.auth.signInWithPassword({
    email,
    password,
  });
}

export async function signOut() {
  return supabase.auth.signOut();
}

export async function getCurrentUser() {
  return supabase.auth.getUser();
}

export async function getSession() {
  return supabase.auth.getSession();
}