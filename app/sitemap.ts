import type { MetadataRoute } from "next";
import { origin } from "@/lib/origin";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacy"].map(path => ({ url: new URL(path, origin).href }));
}
