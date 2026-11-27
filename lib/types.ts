export type Collection = "events" | "classes" | "schedules" | "grounds" | "products" | "services";
export type ContentItem = {
  id: string; type: Collection; slug: string; title: string; status: "draft" | "published";
  description?: string; image_url?: string | null; data: Record<string, unknown>; created_at?: string;
};

export const collections: Collection[] = ["events", "classes", "schedules", "grounds", "products", "services"];
export const collectionLabels: Record<Collection, string> = {
  events: "Events", classes: "Academy classes", schedules: "Schedules", grounds: "Play arena", products: "Shop", services: "Services",
};
