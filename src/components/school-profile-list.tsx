import Image from "next/image";
import type { SchoolProfile } from "@/lib/school-content-fields";

export function SchoolProfileList({ profiles }: { profiles: SchoolProfile[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {profiles.map(({ id, name, role, qualification, bio, photo_url }) => (
        <li key={id} className="card min-w-0 p-5 [overflow-wrap:anywhere]">
          {photo_url?.startsWith("https://") && (
            <Image src={photo_url} alt="" width={80} height={80} unoptimized referrerPolicy="no-referrer"
              className="mb-3 size-20 rounded-full bg-brand-soft object-cover" />
          )}
          <h3 className="text-xl font-semibold">{name}</h3>
          <p className="mt-1 text-sm font-semibold text-brand">{role}</p>
          {qualification && <p className="mt-2 text-muted">{qualification}</p>}
          {bio && <p className="mt-2 whitespace-pre-line text-muted">{bio}</p>}
        </li>
      ))}
    </ul>
  );
}
