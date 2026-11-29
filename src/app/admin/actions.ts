"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { bodyLimit, isNoticeCategory, schoolDate, titleLimit } from "@/lib/notice-fields";
import { publicNoticeTag } from "@/lib/notifications";
import { createStaffClient, requireStaff } from "@/lib/supabase/server";

type ActionStatus = { message: string; error: boolean };

export async function saveNotice(_state: ActionStatus | null, form: FormData): Promise<ActionStatus> {
  const { client } = await requireStaff();
  const intent = form.get("intent");
  const id = form.get("id");
  const revision = form.get("revision");
  const isNew = intent === "create" || intent === "create-and-publish";
  const failure = (message: string) => ({ message, error: true });

  if (typeof id !== "string" || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) {
    return failure("This notice could not be identified. Reload the page and try again.");
  }
  if (!isNew && (typeof revision !== "string" || revision.length > 40 || Number.isNaN(Date.parse(revision)))) {
    return failure("Reload this page before changing the notice.");
  }

  let query;
  let message: string;
  if (isNew || intent === "edit") {
    const formTitle = form.get("title");
    const formBody = form.get("body");
    const category = form.get("category");
    const title = typeof formTitle === "string" ? formTitle.trim() : "";
    const body = typeof formBody === "string" ? formBody.trim() : "";
    if (!title || title.length > titleLimit || !body || body.length > bodyLimit || !isNoticeCategory(category)) {
      return failure("Enter a title, category, and notice text within the limits shown.");
    }

    const expiry = form.get("expires_on");
    if (typeof expiry !== "string" || (expiry !== "" && (
      !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(expiry) ||
      !Number.isFinite(Date.parse(expiry)) ||
      new Date(expiry).toISOString().slice(0, 10) !== expiry
    ))) {
      return failure("Enter a valid expiry date or leave it blank.");
    }
    const publishNow = intent === "create-and-publish";
    if (publishNow && expiry && expiry < schoolDate()) {
      return failure("Change the expiry date before publishing this alert.");
    }
    const fields = { title, body, category, urgent: form.get("urgent") === "on", expires_on: expiry || null };
    if (isNew) {
      query = client.from("notifications").insert({ id, ...fields, published: publishNow });
      message = publishNow ? "Announcement published." : "Draft saved.";
    } else {
      query = client.from("notifications").update(fields).eq("id", id).eq("updated_at", revision);
      message = "Notice updated.";
    }
  } else if (intent === "publish" || intent === "unpublish") {
    query = client.from("notifications").update({ published: intent === "publish" }).eq("id", id).eq("updated_at", revision);
    if (intent === "publish") query = query.or(`expires_on.is.null,expires_on.gte.${schoolDate()}`);
    message = intent === "publish" ? "Notice published." : "Notice unpublished.";
  } else if (intent === "delete") {
    query = client.from("notifications").delete().eq("id", id).eq("updated_at", revision);
    message = "Notice deleted.";
  } else {
    return failure("Choose a valid action.");
  }

  const { data, error } = await query.select("id").maybeSingle();
  if (error?.code === "23505") return failure("This announcement was already saved. Reload the page to see it.");
  if (error) {
    console.error("Could not save school notice", error.code);
    return failure("The notice could not be saved. Try again.");
  }
  if (!data) return failure("This notice changed or expired. Reload the page before trying again.");

  updateTag(publicNoticeTag);
  revalidatePath("/admin");
  revalidatePath("/admin/announcements");
  return { message, error: false };
}

export async function signOut() {
  const client = await createStaffClient();
  await client?.auth.signOut({ scope: "local" });
  redirect("/admin/login");
}
