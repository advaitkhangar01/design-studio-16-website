export type BlogCategory =
  | "Architecture & Planning"
  | "Interior Design"
  | "Sanctions & Regulations"
  | "Urban & Layout Design"
  | "Farmhouses & Hospitality"
  | "Commercial & Institutional"
  | "Sustainability & Materials"
  | "Process & Execution";

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  callout?: {
    label: string;
    text: string;
  };
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: BlogCategory;
  tags: string[];
  keywords: string[];
  geoFocus: string;
  entities: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  publishedAt: string; // ISO YYYY-MM-DD
  updatedAt: string; // ISO YYYY-MM-DD
  readTimeMinutes: number;
  featured?: boolean;
  quickAnswer: string;
  keyTakeaways: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
  relatedServiceSlug: string;
  relatedServiceTitle: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Architecture & Planning",
  "Interior Design",
  "Sanctions & Regulations",
  "Urban & Layout Design",
  "Farmhouses & Hospitality",
  "Commercial & Institutional",
  "Sustainability & Materials",
  "Process & Execution",
];

import { BLOGS_PART_1 } from "./blogs-part-1";
import { BLOGS_PART_2 } from "./blogs-part-2";
import { BLOGS_PART_3 } from "./blogs-part-3";

export const ALL_BLOGS: BlogPost[] = [
  ...BLOGS_PART_1,
  ...BLOGS_PART_2,
  ...BLOGS_PART_3,
].sort((a, b) => a.id - b.id);

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return ALL_BLOGS.find((blog) => blog.slug === slug);
}

export function getRelatedBlogs(blog: BlogPost, limit = 3): BlogPost[] {
  const sameCategory = ALL_BLOGS.filter(
    (item) => item.slug !== blog.slug && item.category === blog.category
  );
  const others = ALL_BLOGS.filter(
    (item) => item.slug !== blog.slug && item.category !== blog.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getAdjacentBlogs(slug: string): {
  prev: BlogPost | null;
  next: BlogPost | null;
} {
  const index = ALL_BLOGS.findIndex((b) => b.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ALL_BLOGS[index - 1] : null,
    next: index < ALL_BLOGS.length - 1 ? ALL_BLOGS[index + 1] : null,
  };
}

export function formatBlogDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function estimateWordCount(blog: BlogPost): number {
  const textParts = [
    blog.title,
    blog.excerpt,
    blog.quickAnswer,
    ...blog.keyTakeaways,
    ...blog.sections.flatMap((s) => [
      s.heading,
      ...s.paragraphs,
      ...(s.bullets ?? []),
      s.callout?.text ?? "",
      ...(s.table ? s.table.rows.flat() : []),
    ]),
    ...blog.faqs.flatMap((f) => [f.question, f.answer]),
  ];
  return textParts
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}
