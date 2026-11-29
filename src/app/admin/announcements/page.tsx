import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireStaff } from "@/lib/supabase/server";
import { noticeCategories, noticeDate, schoolDate, type NoticeCategory } from "@/lib/notice-fields";
import { AdminShell } from "../admin-shell";
import { NoticeControls, NoticeForm } from "../notice-form";

export const metadata: Metadata = { title: "Announcements & alerts", robots: { index: false, follow: false } };

type StaffNotice = {
  id: string;
  title: string;
  body: string;
  category: NoticeCategory;
  published: boolean;
  updated_at: string;
  urgent: boolean;
  expires_on: string | null;
};

async function StaffNotices() {
  const { client } = await requireStaff();
  const { data, error } = await client.from("notifications").select("id, title, body, category, published, updated_at, urgent, expires_on")
    .order("updated_at", { ascending: false })
    .order("id");

  return (
    <AdminShell active="/admin/announcements" title="Announcements & alerts">
      <Link href="/notices" className="btn btn-outline">View notice board</Link>
      {error ? (
        <p role="alert" className="card p-5">The announcement list could not be loaded. Check that the alerts migration is applied and reload the page.</p>
      ) : (
        <NoticeWorkspace notices={data as StaffNotice[]} />
      )}
    </AdminShell>
  );
}

function NoticeWorkspace({ notices }: { notices: StaffNotice[] }) {
  const today = schoolDate();
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <section id="new-announcement" className="card min-w-0 p-5 md:p-6" aria-labelledby="new-notice">
        <h2 id="new-notice" className="mb-4 text-2xl font-semibold">New announcement</h2>
        <NoticeForm id={crypto.randomUUID()} />
      </section>

      <section className="min-w-0" aria-labelledby="manage-notices">
        <h2 id="manage-notices" className="mb-4 text-2xl font-semibold">Manage announcements</h2>
        {notices.length === 0 ? (
          <p className="card p-5 text-muted">There are no notices yet.</p>
        ) : (
          <ul className="space-y-3">
            {notices.map((notice) => {
              const expired = Boolean(notice.expires_on && notice.expires_on < today);
              const status = notice.published ? (expired ? "Expired" : "Published") : "Draft";
              return (
                <li key={notice.id} className="card space-y-3 p-5">
                  <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-brand">
                    <span>{noticeCategories[notice.category]} · {status}</span>
                    {notice.urgent && <span className="rounded-full bg-amber-soft px-2 py-1 text-amber-hover">Urgent</span>}
                  </div>
                  <h3 className="text-xl font-semibold [overflow-wrap:anywhere]">{notice.title}</h3>
                  <p className="text-sm text-muted">Updated {noticeDate.format(new Date(notice.updated_at))}</p>
                  {notice.expires_on && <p className="text-sm text-muted">Last day visible {noticeDate.format(new Date(notice.expires_on))}</p>}
                  <details>
                    <summary className="min-h-11 cursor-pointer py-2 font-semibold text-brand">Edit notice</summary>
                    <NoticeForm key={notice.updated_at} id={notice.id} notice={notice} />
                  </details>
                  <NoticeControls key={notice.updated_at} id={notice.id} notice={notice} expired={expired} />
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

export default function AnnouncementsPage() {
  return (
    <Suspense fallback={<p className="wrap py-8" role="status">Loading announcements…</p>}>
      <StaffNotices />
    </Suspense>
  );
}
