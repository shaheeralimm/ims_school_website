import type { Metadata } from "next";
import Link from "next/link";
import { ContactActions } from "@/components/contact-actions";
import { PageTitle } from "@/components/page-title";

type FacultyGroup = {
  id: string;
  label: string;
  members: ReadonlyArray<{ name: string; role: string; qualification?: string }>;
};

// Fill these groups with school-approved profiles before linking this page in the main navigation.
const facultyGroups: FacultyGroup[] = [
  { id: "leadership", label: "Leadership", members: [] },
  { id: "middle-high", label: "Middle and high school", members: [] },
  { id: "primary", label: "Primary and early years", members: [] },
  { id: "support", label: "School support", members: [] },
];

const publishedGroups = facultyGroups.filter((group) => group.members.length > 0);

export const metadata: Metadata = {
  title: "Faculty and staff",
  description: "Find out how to contact IMS School about its faculty and staff.",
  robots: { index: publishedGroups.length > 0, follow: true },
};

export default function FacultyPage() {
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
            <section id={id} key={id} className="mt-10">
              <h2 className="text-2xl font-semibold">{label}</h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {members.map(({ name, role, qualification }) => (
                  <li key={name + role} className="card p-5">
                    <h3 className="text-xl font-semibold">{name}</h3>
                    <p className="mt-1 text-sm font-semibold text-brand">{role}</p>
                    {qualification && <p className="mt-2 text-muted">{qualification}</p>}
                  </li>
                ))}
              </ul>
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
