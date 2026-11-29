import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { ContactActions } from "@/components/contact-actions";
import { PageTitle } from "@/components/page-title";
import { schoolContact } from "@/lib/school-contact";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact the school",
  description: "Find the IMS School campus and get in touch with the school office.",
};

export default function ContactPage() {
  return (
    <>
      <PageTitle title="Contact the school" lead="Speak with the office about admissions or a campus visit." />
      <section className="wrap grid items-start gap-7 py-10 md:py-14 lg:grid-cols-2">
        <div className="min-w-0 space-y-5">
          <ContactActions />

          <div className="card flex gap-3 p-5">
            <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand" />
            <div className="min-w-0">
              <h2 className="text-xl font-semibold">School office</h2>
              <address className="mt-2 text-balance leading-relaxed text-muted not-italic">{site.name}<br />{site.place}</address>
              {schoolContact.directions && (
                <a href={schoolContact.directions} className="mt-2 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4">
                  Get directions
                </a>
              )}
            </div>
          </div>

          {schoolContact.email && (
            <div className="card flex gap-3 p-5">
              <Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand" />
              <div className="min-w-0">
                <h2 className="text-xl font-semibold">Email</h2>
                <a href={"mailto:" + schoolContact.email} className="mt-1 inline-flex min-h-11 items-center [overflow-wrap:anywhere] font-semibold text-brand underline underline-offset-4">
                  {schoolContact.email}
                </a>
              </div>
            </div>
          )}
        </div>

        <Image
          src="/images/campus-overview.jpeg"
          alt="IMS School campus in Pakkana"
          width={640}
          height={640}
          sizes="(min-width: 1024px) 580px, calc(100vw - 2rem)"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
      </section>
    </>
  );
}
