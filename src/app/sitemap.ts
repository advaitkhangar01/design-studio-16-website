import type { MetadataRoute } from "next";
import { ALL_PROJECTS } from "@/data/projects";
import { ALL_BLOGS } from "@/data/blogs";
import { LEGAL_DOCUMENTS, LEGAL_META } from "@/data/legal";

const BASE_URL = "https://designstudio16.co.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/studio",
    "/services",
    "/projects",
    "/ongoing-projects",
    "/blogs",
    "/contact",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/blogs" ? 0.9 : 0.8,
  }));

  const projectRoutes = ALL_PROJECTS.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = ALL_BLOGS.map((blog) => ({
    url: `${BASE_URL}/blogs/${blog.slug}`,
    lastModified: new Date(`${blog.updatedAt}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const legalRoutes = LEGAL_DOCUMENTS.map((doc) => ({
    url: `${BASE_URL}${doc.href}`,
    lastModified: new Date(`${LEGAL_META.lastUpdatedIso}T00:00:00Z`),
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes, ...legalRoutes];
}
