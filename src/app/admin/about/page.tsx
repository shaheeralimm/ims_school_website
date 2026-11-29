import type { Metadata } from "next";
import { Suspense } from "react";
import { defaultAbout } from "@/lib/school-content-fields";
import { requireStaff } from "@/lib/supabase/server";
import { AdminShell } from "../admin-shell";
import { ProfileManager } from "../profile-manager";
import { AboutForm } from "../school-content-forms";

export const metadata: Metadata = { title: "About & management", robots: { index: false, follow: false } };

async function AboutEditor() {
  const { client } = await requireStaff();
  const { data, error } = await client.from("school_about").select("story, vision, mission, revision").eq("id", 1).maybeSingle();
  return (
    <AdminShell active="/admin/about" title="About & management">
      <section className="card p-5" aria-labelledby="about-copy">
        <h2 id="about-copy" className="mb-4 text-2xl font-semibold">About page text</h2>
        {error ? <p role="alert">About copy could not be loaded. Check the school content migration in Supabase.</p>
          : <AboutForm copy={data ? { story: data.story, vision: data.vision, mission: data.mission } : defaultAbout}
            revision={data?.revision} />}
      </section>
      <ProfileManager client={client} section="management" />
    </AdminShell>
  );
}

export default function AdminAboutPage() {
  return <Suspense fallback={<p className="wrap py-8" role="status">Loading About editor…</p>}><AboutEditor /></Suspense>;
}
