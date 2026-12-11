import type { MetadataRoute } from "next";
import { FEATURES, featureHref } from "@/content/features";
import { SITE_URL, TOOL_NAV } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...FEATURES.map((f) => featureHref(f.slug)), ...TOOL_NAV.map((t) => t.href)];
  return paths.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
