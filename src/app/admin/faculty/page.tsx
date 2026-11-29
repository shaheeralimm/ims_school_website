import type { Metadata } from "next";
import { Suspense } from "react";
import { requireStaff } from "@/lib/supabase/server";
import { AdminShell } from "../admin-shell";
import { ProfileManager } from "../profile-manager";

export const metadata: Metadata = { title: "Faculty & staff management", robots: { index: false, follow: false } };

async function FacultyEditor() {
  const { client } = await requireStaff();
  return (
    <AdminShell active="/admin/faculty" title="Faculty & staff">
      <ProfileManager client={client} section="faculty" />
    </AdminShell>
  );
}

export default function AdminFacultyPage() {
  return <Suspense fallback={<p className="wrap py-8" role="status">Loading faculty editor…</p>}><FacultyEditor /></Suspense>;
}
