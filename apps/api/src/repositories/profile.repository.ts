import { createClient, SupabaseClient } from "@supabase/supabase-js";

export class ProfileRepository {
  private client?: SupabaseClient;

  private get supabase(): SupabaseClient {
    if (this.client) return this.client;

    const supabaseUrl = process.env.SUPABASE_URL || "";
    const supabaseKey =
      process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || "";

    this.client = createClient(supabaseUrl, supabaseKey);
    return this.client;
  }

  async getProfileById(userId: string): Promise<{ role: string } | null> {
    try {
      const { data, error } = await this.supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .maybeSingle();

      if (error) {
        console.error("Supabase query error in ProfileRepository.getProfileById:", error);
        throw error;
      }

      return data;
    } catch (error) {
      console.error("Error in getProfileById:", error);
      throw error;
    }
  }
}

export default ProfileRepository;
