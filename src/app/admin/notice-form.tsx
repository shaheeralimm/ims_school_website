"use client";

import { useActionState, useState } from "react";
import { bodyLimit, noticeCategories, titleLimit, type NoticeCategory } from "@/lib/notice-fields";
import { saveNotice } from "./actions";

const fieldClass = "min-h-12 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-base";
type EditableNotice = {
  title: string;
  body: string;
  category: NoticeCategory;
  updated_at: string;
  published: boolean;
  urgent: boolean;
  expires_on: string | null;
};

export function NoticeForm({ id, notice }: { id: string; notice?: EditableNotice }) {
  const [title, setTitle] = useState(notice?.title ?? "");
  const [body, setBody] = useState(notice?.body ?? "");
  const [category, setCategory] = useState<NoticeCategory>(notice?.category ?? "news");
  const [urgent, setUrgent] = useState(notice?.urgent ?? false);
  const [expiry, setExpiry] = useState(notice?.expires_on ?? "");
  const [draftId, setDraftId] = useState(id);
  const [status, save, pending] = useActionState(async (previous: Awaited<ReturnType<typeof saveNotice>> | null, form: FormData) => {
    const result = await saveNotice(previous, form);
    if (!notice && !result.error) {
      setTitle("");
      setBody("");
      setCategory("news");
      setUrgent(false);
      setExpiry("");
      setDraftId(crypto.randomUUID());
    }
    return result;
  }, null);

  return (
    <form action={save} className="grid gap-3">
      <input type="hidden" name="id" value={notice ? id : draftId} />
      {notice && <input type="hidden" name="revision" value={notice.updated_at} />}
      <label className="grid gap-1 text-sm font-semibold">
        Title (up to {titleLimit} characters)
        <input name="title" required maxLength={titleLimit} value={title} onChange={(event) => setTitle(event.target.value)} className={fieldClass} />
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Category
        <select name="category" value={category} onChange={(event) => setCategory(event.target.value as NoticeCategory)} className={fieldClass}>
          {Object.entries(noticeCategories).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-sm font-semibold">
        Notice text (up to {bodyLimit} characters)
        <textarea name="body" rows={5} required maxLength={bodyLimit} value={body} onChange={(event) => setBody(event.target.value)} className={fieldClass} />
      </label>
      <label className="flex min-h-11 items-center gap-3 text-sm font-semibold">
        <input type="checkbox" name="urgent" checked={urgent} onChange={(event) => setUrgent(event.target.checked)} className="size-5 accent-brand" />
        Mark as urgent
      </label>
      <label className="grid min-w-0 gap-1 text-sm font-semibold">
        Last day visible (optional)
        <input type="date" name="expires_on" value={expiry} onChange={(event) => setExpiry(event.target.value)} className={fieldClass} />
        <span className="font-normal text-muted">Visible through the end of that day in India.</span>
      </label>
      {status && <p role={status.error ? "alert" : "status"} className={status.error ? "text-red-800" : "text-brand"}>{status.message}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="submit" name="intent" value={notice ? "edit" : "create"} className={`btn ${notice ? "btn-primary" : "btn-outline"} disabled:opacity-60`} disabled={pending}>
          {pending ? "Saving…" : notice ? "Save changes" : "Save draft"}
        </button>
        {!notice && (
          <button type="submit" name="intent" value="create-and-publish" className="btn btn-primary disabled:opacity-60" disabled={pending}>
            Publish now
          </button>
        )}
      </div>
    </form>
  );
}

export function NoticeControls({ id, notice, expired }: { id: string; notice: EditableNotice; expired: boolean }) {
  const [status, save, pending] = useActionState(saveNotice, null);
  return (
    <form
      action={save}
      className="flex flex-wrap items-center gap-2"
      onSubmit={(event) => {
        const submitter = (event.nativeEvent as SubmitEvent).submitter;
        if (submitter instanceof HTMLButtonElement && submitter.value === "delete" && !window.confirm("Delete this notice permanently?")) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="revision" value={notice.updated_at} />
      <button type="submit" disabled={pending || (expired && !notice.published)} name="intent" value={notice.published ? "unpublish" : "publish"} className="btn btn-outline disabled:opacity-60">
        {notice.published ? "Unpublish" : "Publish"}
      </button>
      {expired && !notice.published && <p className="w-full text-sm text-muted">Change or clear the expiry date to publish.</p>}
      <button type="submit" disabled={pending} name="intent" value="delete" className="btn btn-outline text-red-800 disabled:opacity-60">
        Delete
      </button>
      {status && <p role={status.error ? "alert" : "status"} className={status.error ? "w-full text-red-800" : "w-full text-brand"}>{status.message}</p>}
    </form>
  );
}
