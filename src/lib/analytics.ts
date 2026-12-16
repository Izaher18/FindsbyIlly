import { site } from "@/config/site";

export type ViewEvent = "product_view" | "category_visit" | "article_view";
export function track(
  event: ViewEvent | "amazon_click" | "product_save" | "pinterest_share",
  id: string,
) {
  if (!site.analytics.googleId || typeof window === "undefined") return;
  const target = window as Window & { gtag?: (...args: unknown[]) => void };
  target.gtag?.("event", event, { content_id: id });
}
