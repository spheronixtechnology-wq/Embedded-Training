import type { MetadataRoute } from "next";
import { COURSES } from "@/data/courses";
import { CAREER_PATHS } from "@/data/paths";
import { ARTICLES } from "@/data/articles";
import { PROJECTS } from "@/data/projects";

const BASE_URL = "https://spheronixtechnology.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/learning",
    "/courses",
    "/learning-paths",
    "/career-paths",
    "/course-finder",
    "/skill-map",
    "/practical-labs",
    "/corporate-training",
    "/college-training",
    "/internships",
    "/projects",
    "/insights",
    "/feedback",
    "/about",
    "/contact",
    "/faq",
    "/verify-certificate",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${BASE_URL}${route}`,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1.0 : 0.8,
    })),
    ...COURSES.map((c) => ({
      url: `${BASE_URL}/courses/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...CAREER_PATHS.map((c) => ({
      url: `${BASE_URL}/career-paths/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...ARTICLES.map((a) => ({
      url: `${BASE_URL}/insights/${a.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...PROJECTS.map((p) => ({
      url: `${BASE_URL}/projects/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

