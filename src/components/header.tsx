"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();

  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-ground"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-2" onClick={() => setOpen(false)}>
          <Image src="/images/school-logo.jpeg" alt="" width={40} height={40} className="size-9 shrink-0 rounded object-contain" />
          <span className="min-w-0">
            <span className="block font-display text-[15px] font-bold leading-tight text-navy sm:text-lg">
              {site.name}
            </span>
            <span className="block text-xs leading-tight text-muted">{site.place}</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-4 lg:flex">
          {nav.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
              className="inline-flex min-h-11 items-center px-1 text-sm font-semibold text-muted hover:text-brand aria-[current=page]:text-brand aria-[current=page]:underline aria-[current=page]:underline-offset-4"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/admissions" className="btn btn-amber hidden shrink-0 lg:inline-flex">
          Apply for admission
        </Link>
        <button
          ref={toggle}
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem-1px)] overflow-y-auto overscroll-contain border-b border-line bg-white shadow-lg lg:hidden"
      >
        <ul className="wrap py-2">
          {nav.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={path === href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center rounded-lg px-3 font-semibold hover:bg-brand-soft aria-[current=page]:bg-brand-soft aria-[current=page]:text-brand"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
