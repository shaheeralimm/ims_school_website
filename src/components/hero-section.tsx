import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { site } from "@/lib/site";

export function HeroSection() {
  return (
    <section className="bg-navy text-white">
      <div className="wrap grid items-center gap-7 pb-8 pt-7 sm:gap-10 sm:py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-brand-soft">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            {site.place}
          </p>
          <h1 className="mt-3 max-w-2xl text-[clamp(1.875rem,5vw,3.75rem)] font-bold leading-tight">
            Nurturing bright futures amidst the hills of Pakkana
          </h1>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
            English-medium education rooted in the Nilgiris community.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
            <Link href="/admissions" className="btn btn-amber px-3 sm:px-5">
              Admissions <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link href="/contact" className="btn bg-white px-3 text-ink hover:bg-brand-soft sm:px-5">
              Contact the school
            </Link>
          </div>
          <Link href="#visit" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-brand-soft underline underline-offset-4">
            See the campus
          </Link>
        </div>
        <Image
          src="/images/campus-overview.jpeg"
          alt="IMS School campus in Pakkana"
          width={640}
          height={640}
          sizes="(min-width: 1024px) 550px, calc(100vw - 2rem)"
          preload
          className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
      </div>
    </section>
  );
}
