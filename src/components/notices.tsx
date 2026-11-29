import Link from "next/link";
import { ArrowRight, Bell } from "lucide-react";
import { getNotifications } from "@/lib/notifications";
import { noticeCategories, noticeDate } from "@/lib/notice-fields";

export async function Notices() {
  const notices = await getNotifications(3);
  if (!notices?.length) return null;

  return (
    <section aria-labelledby="notices-h" className="border-b border-line bg-amber-soft/50">
      <div className="wrap py-7">
        <div className="flex flex-wrap items-center justify-between gap-x-5">
          <h2 id="notices-h" className="flex items-center gap-2 text-xl font-semibold text-navy">
            <Bell aria-hidden="true" className="size-5 text-amber-hover" />
            Latest notices
          </h2>
          <Link href="/notices" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand underline underline-offset-4">
            All notices <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="mt-2 grid gap-3 md:grid-cols-3">
          {notices.map((notice) => (
            <li key={notice.id} className="min-w-0">
              <Link href={"/notices#notice-" + notice.id} className="card flex h-full flex-col gap-1 p-4 hover:underline">
                <span className="text-sm font-semibold text-amber-hover">{notice.urgent ? `Urgent alert · ${noticeCategories[notice.category]}` : noticeCategories[notice.category]}</span>
                <span className="break-words font-semibold [overflow-wrap:anywhere]">{notice.title}</span>
                <time dateTime={notice.published_at} className="mt-auto text-sm text-muted">{noticeDate.format(new Date(notice.published_at))}</time>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
