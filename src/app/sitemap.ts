import type { MetadataRoute } from "next";
import { FEATURES, featureHref } from "@/content/features";
import { SOLUTIONS, solutionHref } from "@/content/solutions";
import { SITE_URL, SUPPORT_NAV, TOOL_NAV } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...FEATURES.map((f) => featureHref(f.slug)),
    "/bang-gia",
    "/tien-ich-chrome",
    ...SOLUTIONS.map((s) => solutionHref(s.slug)),
    ...TOOL_NAV.map((t) => t.href),
    ...SUPPORT_NAV.map((s) => s.href),
  ];
  return paths.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
