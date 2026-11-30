import type { MetadataRoute } from "next";
import { siteOrigin } from "./site-origin";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return siteOrigin ? [{ url: siteOrigin.href }] : [];
}
