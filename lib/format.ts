import type { ContentItem } from "@/lib/types";

export function displayField(item: ContentItem, key: string, fallback = "") {
  return String(item.data?.[key] ?? fallback);
}
