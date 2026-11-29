import type { Metadata } from "next";
import Link from "next/link";
import { ContactActions } from "@/components/contact-actions";
import { PageTitle } from "@/components/page-title";
import { SchoolProfileList } from "@/components/school-profile-list";
import { getSchoolProfiles } from "@/lib/school-content";
import { facultyGroups } from "@/lib/school-content-fields";

export const metadata: Metadata = {
  title: "Faculty and staff",
  description: "Meet the faculty and staff of IMS School in Pakkana.",
};

export default async function FacultyPage() {
  const profiles = await getSchoolProfiles("faculty");
  const publishedGroups = Object.entries(facultyGroups).map(([id, label]) => ({
    id, label, members: profiles?.filter((profile) => profile.faculty_group === id) ?? [],
  })).filter(({ members }) => members.length > 0);

  return (
    <>
      <PageTitle title="Faculty and staff" lead="Contact the school office to reach a teacher or staff member." />
      {publishedGroups.length > 0 && (
        <div className="wrap pt-10">
          <nav aria-label="Faculty sections" className="flex flex-wrap gap-2">
            {publishedGroups.map(({ id, label }) => (
              <a key={id} href={"#" + id} className="btn btn-outline">{label}</a>
            ))}
          </nav>
          {publishedGroups.map(({ id, label, members }) => (
            <section id={id} key={id} className="mt-10" aria-labelledby={id + "-heading"}>
              <h2 id={id + "-heading"} className="mb-4 text-2xl font-semibold">{label}</h2>
              <SchoolProfileList profiles={members} />
            </section>
          ))}
        </div>
      )}
      <section className="wrap py-10 md:py-14">
        <ContactActions />
        <Link href="/contact" className="mt-2 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4">
          School office details
        </Link>
      </section>
    </>
  );
}
