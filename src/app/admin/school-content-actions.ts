"use server";

import { revalidatePath, updateTag } from "next/cache";
import { facultyGroups, schoolContentTag } from "@/lib/school-content-fields";
import { requireStaff } from "@/lib/supabase/server";

type Status = { success: boolean; message: string; revision?: string };
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const read = (form: FormData, key: string) => {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
};
const failed = (message: string): Status => ({ success: false, message });

export async function saveAbout(_previous: Status | null, form: FormData): Promise<Status> {
  const { client } = await requireStaff();
  const revision = read(form, "revision");
  const story = read(form, "story");
  const vision = read(form, "vision");
  const mission = read(form, "mission");

  if ((revision && !uuid.test(revision)) ||
      !story || story.length > 3000 || !vision || vision.length > 1200 || !mission || mission.length > 1200) {
    return failed("Complete all three fields within the character limits.");
  }

  const fields = { story, vision, mission, revision: crypto.randomUUID() };
  const query = revision
    ? client.from("school_about").update(fields).eq("id", 1).eq("revision", revision)
    : client.from("school_about").insert({ id: 1, ...fields });
  const { data, error } = await query.select("id").maybeSingle();
  if (error?.code === "23505" || (!error && !data)) {
    return failed("Someone else updated About. Reload the editor before publishing.");
  }
  if (error) {
    console.error("Could not save About copy", error.code);
    return failed("About could not be saved. Try again.");
  }
  updateTag(schoolContentTag);
  revalidatePath("/about");
  revalidatePath("/admin/about");
  return { success: true, message: "About page updated.", revision: fields.revision };
}

export async function saveProfile(_previous: Status | null, form: FormData): Promise<Status> {
  const { client } = await requireStaff();
  const section = read(form, "section");
  const id = read(form, "id");
  const revision = read(form, "revision");
  const facultyGroup = read(form, "faculty_group");
  const name = read(form, "name");
  const role = read(form, "role");
  const qualification = read(form, "qualification");
  const bio = read(form, "bio");
  const photoUrl = read(form, "photo_url");
  const order = read(form, "display_order");

  if ((section !== "faculty" && section !== "management") || !uuid.test(id) || (revision && !uuid.test(revision))) {
    return failed("This profile could not be identified. Reload the editor.");
  }
  if (!name || name.length > 120 || !role || role.length > 120 || qualification.length > 180 ||
      bio.length > 1200 || !/^\d{1,4}$/.test(order) ||
      (section === "faculty" && !Object.hasOwn(facultyGroups, facultyGroup))) {
    return failed("Check the required fields and their limits.");
  }
  if (photoUrl) {
    const url = URL.parse(photoUrl);
    if (!url || url.protocol !== "https:" || url.username || url.password || photoUrl.length > 2048 || !photoUrl.startsWith("https://")) {
      return failed("Enter a direct HTTPS photo URL or leave it blank.");
    }
  }

  const fields = {
    name, role, qualification, bio, photo_url: photoUrl || null, display_order: Number(order),
    faculty_group: section === "faculty" ? facultyGroup : null,
    published: form.get("published") === "on",
    revision: crypto.randomUUID(),
  };
  const query = revision
    ? client.from("school_profiles").update(fields).eq("id", id).eq("section", section).eq("revision", revision)
    : client.from("school_profiles").insert({ id, section, ...fields });
  const { data, error } = await query.select("id").maybeSingle();
  if (error?.code === "23505" || (!error && !data)) {
    return failed("This profile was already saved or edited. Reload before trying again.");
  }
  if (error) {
    console.error("Could not save school profile", error.code);
    return failed("The profile could not be saved. Try again.");
  }
  const path = section === "faculty" ? "/faculty" : "/about";
  updateTag(schoolContentTag);
  revalidatePath(path);
  revalidatePath("/admin" + path);
  return { success: true, message: fields.published ? "Profile published." : "Private draft saved." };
}
