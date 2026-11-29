import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { requireStaff } from "@/lib/supabase/server";
import { noticeCategories, noticeDate, type NoticeCategory } from "@/lib/notice-fields";
import { signOut } from "./actions";
import { NoticeControls, NoticeForm } from "./notice-form";

export const metadata: Metadata = { title: "Staff notices", robots: { index: false, follow: false } };

type StaffNotice = {
  id: string;
  title: string;
  body: string;
  category: NoticeCategory;
  published: boolean;
  updated_at: string;
};

async function StaffNotices() {
  const { client } = await requireStaff();
  const { data, error } = await client.from("notifications").select("id, title, body, category, published, updated_at")
    .order("updated_at", { ascending: false })
    .order("id");

  if (error) {
    return <p role="alert" className="card p-5">The notice list could not be loaded. Reload this page to try again.</p>;
  }

  const notices = data as StaffNotice[];
  const draftId = crypto.randomUUID();

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <section className="card p-5 md:p-6" aria-labelledby="new-notice">
        <h2 id="new-notice" className="mb-4 text-2xl font-semibold">New notice</h2>
        <NoticeForm id={draftId} />
      </section>

      <section className="min-w-0" aria-labelledby="manage-notices">
        <h2 id="manage-notices" className="mb-4 text-2xl font-semibold">Manage notices</h2>
        {notices.length === 0 ? (
          <p className="card p-5 text-muted">There are no notices yet.</p>
        ) : (
          <ul className="space-y-3">
            {notices.map((notice) => (
              <li key={notice.id} className="card space-y-3 p-5">
                <p className="text-sm font-semibold text-brand">
                  {noticeCategories[notice.category]} · {notice.published ? "Published" : "Draft"}
                </p>
                <h3 className="text-xl font-semibold [overflow-wrap:anywhere]">{notice.title}</h3>
                <p className="text-sm text-muted">Updated {noticeDate.format(new Date(notice.updated_at))}</p>
                <details>
                  <summary className="min-h-11 cursor-pointer py-2 font-semibold text-brand">Edit notice</summary>
                  <NoticeForm key={notice.updated_at} id={notice.id} notice={notice} />
                </details>
                <NoticeControls key={notice.updated_at} id={notice.id} notice={notice} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default function AdminPage() {
  return (
    <main className="wrap flex-1 py-9 md:py-14">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-brand">IMS School staff portal</p>
          <h1 className="mt-2 text-4xl font-semibold text-navy">School notices</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/notices" className="btn btn-outline">View notice board</Link>
          <form action={signOut}><button type="submit" className="btn btn-outline">Sign out</button></form>
        </div>
      </div>
      <Suspense fallback={<p role="status">Checking staff access…</p>}>
        <StaffNotices />
      </Suspense>
    </main>
  );
}
