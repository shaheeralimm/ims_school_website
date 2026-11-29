"use client";

import { useActionState, useState } from "react";
import { aboutFields, facultyGroups, type AboutCopy, type ProfileSection, type StaffProfile } from "@/lib/school-content-fields";
import { saveAbout, saveProfile } from "./school-content-actions";

const inputClass = "min-h-12 w-full min-w-0 rounded-lg border border-line bg-white px-3 py-2.5 text-base font-normal";
const labelClass = "grid min-w-0 gap-1 text-sm font-semibold";

export function AboutForm({ copy, revision }: { copy: AboutCopy; revision?: string }) {
  const [fields, setFields] = useState(copy);
  const [savedRevision, setSavedRevision] = useState(revision);
  const [status, action, pending] = useActionState(async (previous: Awaited<ReturnType<typeof saveAbout>> | null, form: FormData) => {
    const result = await saveAbout(previous, form);
    if (result.success) setSavedRevision(result.revision);
    return result;
  }, null);
  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="revision" value={savedRevision ?? ""} />
      {(Object.keys(aboutFields) as (keyof AboutCopy)[]).map((key) => (
        <label key={key} className={labelClass}>
          {aboutFields[key].label}
          <textarea name={key} required rows={key === "story" ? 5 : 3} maxLength={aboutFields[key].limit}
            value={fields[key]} onChange={(event) => setFields({ ...fields, [key]: event.target.value })} className={inputClass} />
        </label>
      ))}
      {status && <p role={status.success ? "status" : "alert"}>{status.message}</p>}
      <button type="submit" disabled={pending} className="btn btn-primary justify-self-start disabled:opacity-60">
        {pending ? "Saving…" : "Save to public About page"}
      </button>
    </form>
  );
}

const blankProfile = {
  name: "", role: "", qualification: "", bio: "", photo_url: "", faculty_group: "leadership", display_order: "0", published: false,
};
const profileInputs = [
  { name: "name", label: "Name", required: true, maxLength: 120, type: "text" },
  { name: "role", label: "Title or role", required: true, maxLength: 120, type: "text" },
  { name: "qualification", label: "Qualifications (optional)", required: false, maxLength: 180, type: "text" },
  { name: "photo_url", label: "Direct HTTPS photo URL (optional)", required: false, maxLength: 2048, type: "url" },
] as const;

export function ProfileForm({ id, section, profile }: { id: string; section: ProfileSection; profile?: StaffProfile }) {
  const [draftId, setDraftId] = useState(id);
  const [fields, setFields] = useState(profile ? {
    name: profile.name, role: profile.role, qualification: profile.qualification, bio: profile.bio,
    photo_url: profile.photo_url ?? "", faculty_group: profile.faculty_group ?? "leadership",
    display_order: String(profile.display_order), published: profile.published,
  } : blankProfile);
  const [status, action, pending] = useActionState(async (previous: Awaited<ReturnType<typeof saveProfile>> | null, form: FormData) => {
    const result = await saveProfile(previous, form);
    if (!profile && result.success) {
      setFields(blankProfile);
      setDraftId(crypto.randomUUID());
    }
    return result;
  }, null);

  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="id" value={draftId} />
      <input type="hidden" name="section" value={section} />
      <input type="hidden" name="revision" value={profile?.revision ?? ""} />
      {profileInputs.map(({ name, label, required, maxLength, type }) => (
        <label key={name} className={labelClass}>
          {label}
          <input name={name} type={type} required={required} maxLength={maxLength} value={fields[name]}
            onChange={(event) => setFields({ ...fields, [name]: event.target.value })} className={inputClass} />
        </label>
      ))}
      {section === "faculty" && (
        <label className={labelClass}>
          Faculty group
          <select name="faculty_group" value={fields.faculty_group}
            onChange={(event) => setFields({ ...fields, faculty_group: event.target.value })} className={inputClass}>
            {Object.entries(facultyGroups).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      )}
      <label className={labelClass}>
        Short bio (optional)
        <textarea name="bio" rows={3} maxLength={1200} value={fields.bio}
          onChange={(event) => setFields({ ...fields, bio: event.target.value })} className={inputClass} />
      </label>
      <label className={labelClass}>
        Display order (lowest first)
        <input name="display_order" type="number" required min={0} max={9999} value={fields.display_order}
          onChange={(event) => setFields({ ...fields, display_order: event.target.value })} className={inputClass} />
      </label>
      <label className="flex min-h-11 items-center gap-3 text-sm font-semibold">
        <input name="published" type="checkbox" checked={fields.published} className="size-5 shrink-0 accent-brand"
          onChange={(event) => setFields({ ...fields, published: event.target.checked })} />
        Show on the public website
      </label>
      {status && <p role={status.success ? "status" : "alert"}>{status.message}</p>}
      <button type="submit" disabled={pending} className="btn btn-primary justify-self-start disabled:opacity-60">
        {pending ? "Saving…" : fields.published ? "Save and publish profile" : "Save private draft"}
      </button>
    </form>
  );
}
