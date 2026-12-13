import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { destinations } from "@/lib/destinations";
import { packages } from "@/lib/packages";
import { routes } from "@/lib/kilimanjaro";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/destinations",
    "/packages",
    "/kilimanjaro",
    "/contact",
    "/book",
    "/privacy",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const dynamicRoutes = [
    ...destinations.map((d) => `/destinations/${d.slug}`),
    ...packages.map((p) => `/packages/${p.slug}`),
    ...routes.map((r) => `/kilimanjaro/${r.slug}`),
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
