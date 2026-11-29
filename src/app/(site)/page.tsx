import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, BookOpen, GraduationCap, MapPin, MessageCircle } from "lucide-react";
import { ContactActions } from "@/components/contact-actions";
import { HeroSection } from "@/components/hero-section";
import { Notices } from "@/components/notices";
import { schoolContact } from "@/lib/school-contact";
import { admissionSteps, site } from "@/lib/site";

const quickLinks = [
  { title: "Academic stages", href: "/academics", icon: BookOpen },
  { title: "How to apply", href: "/admissions", icon: GraduationCap },
  { title: "About the school", href: "/about", icon: MapPin },
  { title: "Contact the office", href: "/contact", icon: MessageCircle },
];

export default function Home() {
  return (
    <>
      <HeroSection />

      <Suspense>
        <Notices />
      </Suspense>

      <section className="wrap grid items-center gap-8 py-12 md:py-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow text-brand">Our school</p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">An English-medium school in Pakkana</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">
            {site.name} serves families in Pakkana and the surrounding Nilgiris communities.
            Our school values a strong foundation in learning, good character, and care for every child.
          </p>
          <Link className="btn btn-outline mt-5" href="/about">
            About IMS <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="card flex items-center gap-4 p-5 sm:gap-6 sm:p-7">
          <Image src="/images/trust-logo.jpeg" alt="" width={84} height={84} className="size-16 shrink-0 rounded-full object-contain sm:size-21" />
          <div>
            <h3 className="text-xl font-semibold text-brand">{site.trustName}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{site.trustTagline}</p>
          </div>
        </div>
      </section>

      <nav aria-label="Explore IMS School" className="bg-white py-10 md:py-14">
        <ul className="wrap grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map(({ title, href, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className="card flex h-full items-center gap-3 p-4 text-sm font-semibold">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"><Icon aria-hidden="true" className="size-5" /></span>
                <span className="flex-1">{title}</span>
                <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-brand" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="wrap grid items-center gap-8 py-12 md:grid-cols-2 md:py-16">
        <div>
          <h2 className="text-3xl font-semibold md:text-4xl">School uniform</h2>
          <p className="mt-4 max-w-lg leading-relaxed text-muted">
            The poster shows the IMS uniform. Ask the school office about the current uniform and where to get it.
          </p>
          <Link href="/admissions" className="btn btn-outline mt-5">Admissions information</Link>
        </div>
        <Image
          src="/images/uniform-poster.png"
          alt="IMS uniform poster showing striped shirts, ties, and navy uniform pieces"
          width={1050}
          height={1498}
          sizes="(min-width: 768px) 320px, calc(100vw - 2rem)"
          className="h-auto w-full max-w-[320px] justify-self-center rounded-xl"
        />
      </section>

      <section className="bg-brand py-12 text-white md:py-16">
        <div className="wrap">
          <h2 className="text-3xl font-semibold md:text-4xl">How to apply</h2>
          <ol className="mt-6 grid gap-3 md:grid-cols-3">
            {admissionSteps.map((step, index) => (
              <li key={step.title} className="rounded-xl bg-white/10 p-5">
                <h3 className="text-lg font-semibold">{index + 1}. {step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">{step.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/admissions" className="btn btn-amber mt-6">Admissions details</Link>
        </div>
      </section>

      <section id="visit" className="wrap grid items-center gap-8 py-12 md:grid-cols-2 md:py-16">
        <div>
          <p className="eyebrow text-brand">Campus</p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">Visit our campus in Pakkana</h2>
          <p className="mb-5 mt-3 leading-relaxed text-muted">
            Speak with the school office before you visit.
          </p>
          <ContactActions />
          <Link className="mt-2 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4" href="/contact">
            School contact details
          </Link>
          {schoolContact.directions && (
            <a className="ml-4 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4" href={schoolContact.directions}>Get directions</a>
          )}
        </div>
        <Image
          src="/images/campus-overview.jpeg"
          alt="School buildings and grounds in Pakkana"
          width={640}
          height={640}
          sizes="(min-width: 768px) 560px, calc(100vw - 2rem)"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
      </section>
    </>
  );
}
