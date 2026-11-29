import { Building2, LayoutDashboard, Megaphone, Users } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { signOut } from "./actions";

const navigation = [
  { href: "/admin", label: "Dashboard overview", icon: LayoutDashboard },
  { href: "/admin/announcements", label: "Announcements & alerts", icon: Megaphone },
  { href: "/admin/about", label: "About & management", icon: Building2 },
  { href: "/admin/faculty", label: "Faculty & staff", icon: Users },
] as const;

export function AdminShell({ active, title, children }: {
  active: (typeof navigation)[number]["href"];
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto grid w-full max-w-[1440px] flex-1 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="bg-navy px-4 py-5 text-white lg:px-5 lg:py-8">
        <Link href="/admin" className="inline-flex min-h-11 items-center font-display text-xl font-semibold">IMS School staff portal</Link>
        <nav aria-label="Staff portal" className="mt-4 flex flex-wrap gap-2 lg:grid">
          {navigation.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === active ? "page" : undefined}
              className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white/10 aria-[current=page]:bg-white aria-[current=page]:text-navy"
            >
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/20 pt-3 text-sm lg:grid">
          <Link href="/" className="inline-flex min-h-11 items-center rounded-lg px-3 hover:bg-white/10">View public site</Link>
          <form action={signOut}>
            <button type="submit" className="min-h-11 cursor-pointer rounded-lg px-3 hover:bg-white/10">Sign out</button>
          </form>
        </div>
      </aside>
      <div className="min-w-0 space-y-6 px-4 py-7 sm:px-6 lg:px-9 lg:py-10">
        <h1 className="text-3xl font-semibold text-navy sm:text-4xl">{title}</h1>
        {children}
      </div>
    </main>
  );
}
