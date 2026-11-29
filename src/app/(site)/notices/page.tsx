import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageTitle } from "@/components/page-title";
import { getNotifications } from "@/lib/notifications";
import { noticeCategories, noticeDate } from "@/lib/notice-fields";

export const metadata: Metadata = {
  title: "School notices",
  description: "Read announcements, holiday notices, and circulars from IMS School.",
};

async function NoticeBoard() {
  const notices = await getNotifications();
  if (!notices?.length) {
    return (
      <div className="card p-6">
        <p className="text-muted">{notices ? "There are no published notices right now." : "School notices are temporarily unavailable."}</p>
        <Link href="/contact" className="mt-2 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4">Contact the school</Link>
      </div>
    );
  }

  return (
    <ol className="space-y-4">
      {notices.map((notice) => (
        <li id={"notice-" + notice.id} className="card p-5 md:p-7" key={notice.id}>
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-brand">
            <span>{noticeCategories[notice.category]}</span>
            {notice.urgent && <span className="rounded-full bg-amber-soft px-2 py-1 text-amber-hover">Urgent alert</span>}
          </div>
          <h2 className="mt-2 text-2xl font-semibold [overflow-wrap:anywhere]">{notice.title}</h2>
          <time dateTime={notice.published_at} className="mt-2 block text-sm text-muted">{noticeDate.format(new Date(notice.published_at))}</time>
          <p className="mt-4 whitespace-pre-wrap leading-relaxed [overflow-wrap:anywhere]">{notice.body}</p>
        </li>
      ))}
    </ol>
  );
}

export default function NoticesPage() {
  return (
    <>
      <PageTitle title="School notices" lead="Announcements, holidays, and circulars from IMS School." />
      <section className="wrap max-w-3xl py-9 md:py-14" aria-label="Published notices">
        <Suspense fallback={<p role="status">Loading school notices…</p>}>
          <NoticeBoard />
        </Suspense>
      </section>
    </>
  );
}
