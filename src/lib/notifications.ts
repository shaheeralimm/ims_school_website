import "server-only";

import { createClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";
import type { NoticeCategory } from "./notice-fields";
import { getSupabaseConfig } from "./supabase/config";

export const publicNoticeTag = "public-notices";

export type PublicNotice = {
  id: string;
  title: string;
  body: string;
  category: NoticeCategory;
  published_at: string;
  urgent: boolean;
};

export async function getNotifications(limit?: number): Promise<PublicNotice[] | null> {
  "use cache";
  cacheTag(publicNoticeTag);
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });

  const config = getSupabaseConfig();
  if (!config) return null;

  const client = createClient(config.url, config.key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const query = client.from("notifications")
    .select("id, title, body, category, published_at, urgent")
    .eq("published", true)
    .order("urgent", { ascending: false })
    .order("published_at", { ascending: false })
    .order("id")
    .abortSignal(AbortSignal.timeout(5000));

  const { data, error } = await (limit === undefined ? query : query.limit(limit));
  if (error) {
    console.error("Could not load public school notices", error.code);
    return null;
  }

  return data as PublicNotice[];
}
