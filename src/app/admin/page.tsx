import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { schoolDate } from "@/lib/notice-fields";
import { requireStaff } from "@/lib/supabase/server";
import { AdminShell } from "./admin-shell";

export const metadata: Metadata = { title: "Staff dashboard", robots: { index: false, follow: false } };

async function Dashboard() {
  const { client } = await requireStaff();
  const today = schoolDate();
  const [live, urgent, drafts] = await Promise.all([
    client.from("notifications").select("id", { count: "exact", head: true })
      .eq("published", true).or(`expires_on.is.null,expires_on.gte.${today}`),
    client.from("notifications").select("id", { count: "exact", head: true })
      .eq("published", true).eq("urgent", true).or(`expires_on.is.null,expires_on.gte.${today}`),
    client.from("notifications").select("id", { count: "exact", head: true }).eq("published", false),
  ]);
  const stats = [
    { label: "Live announcements", count: live.count },
    { label: "Urgent alerts live", count: urgent.count },
    { label: "Drafts", count: drafts.count },
  ];

  return (
    <AdminShell active="/admin" title="Dashboard overview">
      <dl className="grid gap-3 sm:grid-cols-3">
        {stats.map(({ label, count }) => (
          <div className="card p-5" key={label}>
            <dt className="text-sm font-semibold text-muted">{label}</dt>
            <dd className="mt-2 font-display text-4xl font-semibold text-navy">{count ?? "Unavailable"}</dd>
          </div>
        ))}
      </dl>
      <section className="card flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6" aria-labelledby="announcement-heading">
        <div>
          <h2 id="announcement-heading" className="text-2xl font-semibold text-navy">Announcements & alerts</h2>
          <p className="mt-1 text-sm text-muted">Publish updates to the homepage and the public notice board.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/announcements" className="btn btn-outline">Manage announcements</Link>
          <Link href="/admin/announcements#new-announcement" className="btn btn-primary">New announcement</Link>
        </div>
      </section>
    </AdminShell>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="wrap py-8" role="status">Loading dashboard…</p>}>
      <Dashboard />
    </Suspense>
  );
}
