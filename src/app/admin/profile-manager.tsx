import { facultyGroups, profileFields, type ProfileSection, type StaffProfile } from "@/lib/school-content-fields";
import type { requireStaff } from "@/lib/supabase/server";
import { ProfileForm } from "./school-content-forms";

export async function ProfileManager({ client, section }: {
  client: Awaited<ReturnType<typeof requireStaff>>["client"];
  section: ProfileSection;
}) {
  const { data, error } = await client.from("school_profiles").select(profileFields + ", display_order, published, revision")
    .eq("section", section).order("display_order").order("name").order("id");
  if (error) return <p className="card p-5" role="alert">Profiles could not be loaded. Check the school content migration in Supabase.</p>;
  const profiles = data as unknown as StaffProfile[];

  return (
    <section className="space-y-4" aria-labelledby="profiles-heading">
      <h2 id="profiles-heading" className="text-2xl font-semibold text-navy">
        {section === "management" ? "Masjid committee and school management" : "Faculty and staff directory"}
      </h2>
      <div className="grid items-start gap-4 xl:grid-cols-2">
        <div className="card min-w-0 p-5">
          <h3 className="mb-4 text-xl font-semibold">Add a profile</h3>
          <ProfileForm id={crypto.randomUUID()} section={section} />
        </div>
        {profiles.length === 0 ? <p className="card p-5 text-muted">No profiles yet.</p> : (
          <ul className="grid min-w-0 gap-3">
            {profiles.map((profile) => (
              <li key={profile.id} className="card min-w-0 p-5 [overflow-wrap:anywhere]">
                <p className="text-sm text-brand">
                  {profile.published ? "Published" : "Draft"}
                  {profile.faculty_group && ` · ${facultyGroups[profile.faculty_group]}`}
                </p>
                <h3 className="mt-1 text-xl font-semibold">{profile.name}</h3>
                <p className="text-muted">{profile.role}</p>
                <details className="mt-2">
                  <summary className="min-h-11 cursor-pointer py-2 font-semibold text-brand">Edit profile</summary>
                  <ProfileForm key={profile.revision} id={profile.id} section={section} profile={profile} />
                </details>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
