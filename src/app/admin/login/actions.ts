"use server";

import { redirect } from "next/navigation";
import { createStaffClient } from "@/lib/supabase/server";
import { getSiteOrigin } from "@/lib/urls";

export async function emailSignIn(form: FormData) {
  const email = form.get("email");
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    redirect("/admin/login?error=email");
  }

  const client = await createStaffClient();
  const origin = getSiteOrigin();
  if (!client || !origin) redirect("/admin/login?error=unavailable");

  const { error } = await client.auth.signInWithOtp({
    email: email.trim(),
    options: { shouldCreateUser: false, emailRedirectTo: origin + "/admin/callback" },
  });
  if (error?.status && (error.status >= 500 || error.status === 429)) {
    redirect("/admin/login?error=unavailable");
  }

  // Return the same confirmation for addresses with and without a staff account.
  redirect("/admin/login?sent=1");
}

export async function googleSignIn() {
  const client = await createStaffClient();
  const origin = getSiteOrigin();
  if (!client || !origin) redirect("/admin/login?error=unavailable");

  const { data, error } = await client.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: origin + "/admin/callback" },
  });
  if (error || !data.url) redirect("/admin/login?error=unavailable");
  redirect(data.url);
}
