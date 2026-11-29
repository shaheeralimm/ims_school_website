import "server-only";
import { createClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";
import { defaultAbout, profileFields, schoolContentTag, type AboutCopy, type ProfileSection, type SchoolProfile } from "./school-content-fields";
import { getSupabaseConfig } from "./supabase/config";

function publicClient() {
  const config = getSupabaseConfig();
  return config && createClient(config.url, config.key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function getAboutCopy(): Promise<AboutCopy> {
  "use cache";
  cacheTag(schoolContentTag);
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });
  const client = publicClient();
  if (!client) return defaultAbout;
  const { data, error } = await client.from("school_about").select("story, vision, mission").eq("id", 1)
    .abortSignal(AbortSignal.timeout(5000)).maybeSingle();
  if (error) console.error("Could not load public About copy", error.code);
  return data ?? defaultAbout;
}

export async function getSchoolProfiles(section: ProfileSection): Promise<SchoolProfile[] | null> {
  "use cache";
  cacheTag(schoolContentTag);
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });
  const client = publicClient();
  if (!client) return null;
  const { data, error } = await client.from("school_profiles").select(profileFields)
    .eq("section", section).eq("published", true).order("display_order").order("name").order("id")
    .abortSignal(AbortSignal.timeout(5000));
  if (error) console.error("Could not load public school profiles", error.code);
  return data as SchoolProfile[] | null;
}
