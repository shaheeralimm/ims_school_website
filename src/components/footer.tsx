import Image from "next/image";
import Link from "next/link";
import { schoolContact } from "@/lib/school-contact";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="wrap grid gap-9 py-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/images/logo-white.png" alt="" width={44} height={44} className="size-11 object-contain" />
            <span className="font-display text-xl font-bold">{site.short}</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/80">
            {site.tagline}. Managed by the {site.trustName}.
          </p>
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-brand-soft">School office</p>
          <address className="mt-2 text-sm leading-relaxed text-white/85 not-italic">{site.name}<br />{site.place}</address>
          <div className="flex flex-col items-start text-sm">
            {schoolContact.phone && <a href={schoolContact.call} className="inline-flex min-h-11 items-center underline">{schoolContact.phone}</a>}
            {schoolContact.email && <a href={"mailto:" + schoolContact.email} className="inline-flex min-h-11 items-center break-all underline">{schoolContact.email}</a>}
            {schoolContact.directions && <a href={schoolContact.directions} className="inline-flex min-h-11 items-center underline">Directions</a>}
          </div>
        </div>
        <nav aria-label="Footer navigation">
          <p className="font-semibold text-brand-soft">Find out more</p>
          <ul className="mt-1 grid grid-cols-2 gap-x-3 text-sm">
            {nav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-11 items-center text-white/85 hover:text-white hover:underline">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
