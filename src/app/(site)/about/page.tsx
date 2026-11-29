import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Eye, Target } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the school",
  description: "Learn about IMS Matriculation High School, its trust, and its campus in Pakkana.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-soft/70 to-ground py-10 md:py-16">
        <div className="wrap grid items-center gap-7 md:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="eyebrow text-brand">{site.place}</p>
            <h1 className="mt-3 max-w-3xl text-[clamp(2rem,5vw,3.75rem)] font-bold text-navy">
              Grounded in community, dedicated to learning
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              {site.name} is an English-medium school serving families in the Nilgiris.
            </p>
          </div>
          <div className="card mx-auto w-full max-w-sm p-6 text-center md:p-8">
            <Image src="/images/trust-logo.jpeg" width={120} height={120} alt="" className="mx-auto size-24 rounded-full object-contain" />
            <h2 className="mt-3 text-xl font-semibold text-brand">{site.trustName}</h2>
            <p className="mt-2 text-sm text-muted">{site.trustTagline}</p>
          </div>
        </div>
      </section>

      <section className="wrap grid items-center gap-8 py-12 md:grid-cols-2 md:py-16">
        <Image
          src="/images/campus-overview.jpeg"
          alt="The IMS School campus in Pakkana"
          width={640}
          height={640}
          sizes="(min-width: 768px) 560px, calc(100vw - 2rem)"
          className="aspect-[4/3] w-full rounded-xl object-cover md:order-2"
        />
        <div>
          <p className="eyebrow text-brand">Our story</p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">The Pakkana campus</h2>
          <p className="mt-4 leading-relaxed text-muted">
            The {site.trustName} runs the school in Pakkana for families from the nearby villages and tea estates.
            The school’s motto, “{site.tagline},” reflects its focus on learning and character.
          </p>
          <Link href="/contact" className="btn btn-outline mt-5">Plan a campus visit</Link>
        </div>
      </section>

      <section className="wrap grid gap-4 pb-12 md:grid-cols-2 md:pb-16" aria-label="Vision and mission">
        <div className="card p-6 md:p-8">
          <Eye aria-hidden="true" className="size-7 text-brand" />
          <h2 className="mt-4 text-2xl font-semibold">Vision</h2>
          <p className="mt-2 leading-relaxed text-muted">Help every child grow into a capable, kind, and confident citizen.</p>
        </div>
        <div className="card p-6 md:p-8">
          <Target aria-hidden="true" className="size-7 text-brand" />
          <h2 className="mt-4 text-2xl font-semibold">Mission</h2>
          <p className="mt-2 leading-relaxed text-muted">Give children in the Nilgiris an English-medium education in a caring school community.</p>
        </div>
      </section>

      <section className="bg-navy py-12 text-white md:py-16">
        <div className="wrap">
          <p className="eyebrow text-brand-soft">Leadership</p>
          <h2 className="mt-2 text-3xl font-semibold">School and trust</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-white/85">
            The school office can direct parents’ questions to the school leadership or the trust.
          </p>
          <Link className="btn btn-amber mt-5" href="/contact">Contact the office</Link>
        </div>
      </section>
    </>
  );
}
