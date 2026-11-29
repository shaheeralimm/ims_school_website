export const noticeCategories = { news: "News", holiday: "Holiday", circular: "Circular" } as const;
export type NoticeCategory = keyof typeof noticeCategories;

export const titleLimit = 160;
export const bodyLimit = 5000;

export function isNoticeCategory(value: unknown): value is NoticeCategory {
  return typeof value === "string" && Object.hasOwn(noticeCategories, value);
}

export const noticeDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeZone: "Asia/Kolkata",
});
