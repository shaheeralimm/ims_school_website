import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactActions } from "@/components/contact-actions";
import { PageTitle } from "@/components/page-title";
import { admissionSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admissions",
  description: "Find out how to contact IMS School about admissions, eligibility, and applications.",
};

export default function AdmissionsPage() {
  return (
    <>
      <PageTitle title="Admissions" lead="Ask the school office about places and applications." />
      <section className="wrap grid items-start gap-8 py-10 md:py-14 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <ContactActions />
          <Link href="/contact" className="mb-4 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4">
            School office details
          </Link>
          <h2 className="text-3xl font-semibold">How to apply</h2>
          <ol className="mt-5 grid gap-3">
            {admissionSteps.map((step, index) => (
              <li className="card flex gap-4 p-5" key={step.title}>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand font-semibold text-white">{index + 1}</span>
                <div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="card mx-auto max-w-sm overflow-hidden">
          <Image
            src="/images/uniform-poster.png"
            alt="IMS school uniform poster"
            width={1050}
            height={1498}
            sizes="(min-width: 640px) 384px, calc(100vw - 2rem)"
            className="h-auto w-full"
          />
        </div>
      </section>
    </>
  );
}
