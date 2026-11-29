import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getSupabaseConfig } from "./config";

export async function createStaffClient() {
  const config = getSupabaseConfig();
  if (!config) return undefined;

  // Supabase checks session expiry while creating its server client.
  await connection();
  const store = await cookies();
  return createServerClient(config.url, config.key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            store.set(name, value, options);
          }
        } catch {
          // The proxy refreshes sessions for server components, where cookies are read-only.
        }
      },
    },
  });
}

export async function requireStaff() {
  const client = await createStaffClient();
  if (!client) redirect("/admin/login");

  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) redirect("/admin/login");

  const { data: access } = await client.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!access) redirect("/admin/login?error=access");

  return { client, user };
}
