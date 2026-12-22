"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Clock, Search, X } from "lucide-react";
import {
  ALL_BLOGS,
  BLOG_CATEGORIES,
  formatBlogDate,
  type BlogCategory,
} from "@/data/blogs";

export function BlogsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | "All">("All");
  const [query, setQuery] = useState("");

  const filteredBlogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_BLOGS.filter((blog) => {
      const matchCategory =
        selectedCategory === "All" || blog.category === selectedCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      return (
        blog.title.toLowerCase().includes(q) ||
        blog.excerpt.toLowerCase().includes(q) ||
        blog.category.toLowerCase().includes(q) ||
        blog.geoFocus.toLowerCase().includes(q) ||
        blog.tags.some((tag) => tag.toLowerCase().includes(q)) ||
        blog.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  const showFeatured = selectedCategory === "All" && query.trim() === "";
  const featuredBlog = showFeatured
    ? ALL_BLOGS.find((b) => b.featured) ?? ALL_BLOGS[0]
    : null;
  const gridBlogs = featuredBlog
    ? filteredBlogs.filter((b) => b.slug !== featuredBlog.slug)
    : filteredBlogs;

  return (
    <div className="space-y-10">
      {/* Search + Category Filter Bar */}
      <div className="ds16-glass-panel p-5 md:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77736E]"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search architecture, UDCPR, interiors, Nagpur..."
              aria-label="Search blog articles"
              className="w-full border border-[#B9B5AF] bg-[#FFFFFF] py-2.5 pl-10 pr-10 text-sm text-[#0B0B0D] placeholder:text-[#77736E] focus:border-[#DF6A34] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77736E] hover:text-[#0B0B0D]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#77736E]">
            Showing{" "}
            <span className="font-semibold text-[#0B0B0D]">
              {filteredBlogs.length}
            </span>{" "}
            of {ALL_BLOGS.length} Articles
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter blogs by category"
          className="mt-5 flex flex-wrap gap-2"
        >
          {(["All", ...BLOG_CATEGORIES] as const).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-200 ${
                  active
                    ? "border-[#0B0B0D] bg-[#0B0B0D] text-[#FFFFFF]"
                    : "border-[#B9B5AF]/80 bg-[#FFFFFF]/80 text-[#242424] hover:border-[#DF6A34] hover:text-[#DF6A34]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Lead Article */}
      {featuredBlog && (
        <article className="group ds16-glass-panel overflow-hidden transition-colors duration-200 hover:border-[#DF6A34]">
          <Link
            href={`/blogs/${featuredBlog.slug}`}
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="bg-[#E8E2D8] lg:col-span-7">
              <img
                src={featuredBlog.image}
                alt={featuredBlog.imageAlt}
                width={1200}
                height={675}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover aspect-[16/10] lg:aspect-auto lg:min-h-[380px] transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col justify-between p-6 md:p-9 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <span className="bg-[#DF6A34] px-2 py-0.5 text-[#FFFFFF]">
                    Featured Guide
                  </span>
                  <span className="text-[#77736E]">{featuredBlog.category}</span>
                </div>

                <h2 className="font-display mt-4 text-3xl font-bold uppercase leading-[1.05] text-[#0B0B0D] transition-colors group-hover:text-[#DF6A34] md:text-[2.2rem]">
                  {featuredBlog.title}
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-[#242424]">
                  {featuredBlog.excerpt}
                </p>

                <p className="mt-4 border-l-2 border-[#DF6A34] pl-3.5 text-xs leading-relaxed text-[#77736E]">
                  <strong className="font-semibold text-[#0B0B0D]">
                    Quick Answer:{" "}
                  </strong>
                  {featuredBlog.quickAnswer}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E8E2D8] pt-4">
                <div className="flex items-center gap-3 font-mono text-[11px] text-[#77736E]">
                  <span>{formatBlogDate(featuredBlog.publishedAt)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {featuredBlog.readTimeMinutes} min
                  </span>
                </div>
                <span className="ds16-link-underline inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-[#0B0B0D] group-hover:text-[#DF6A34]">
                  Read Guide <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        </article>
      )}

      {/* Articles Grid */}
      {gridBlogs.length > 0 ? (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {gridBlogs.map((blog) => (
            <article
              key={blog.slug}
              className="group ds16-glass-panel flex flex-col overflow-hidden transition-colors duration-200 hover:border-[#DF6A34]"
            >
              <Link
                href={`/blogs/${blog.slug}`}
                className="flex h-full flex-col"
              >
                <div className="relative overflow-hidden bg-[#E8E2D8]">
                  <img
                    src={blog.image}
                    alt={blog.imageAlt}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={500}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 top-3 bg-[#0B0B0D]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#FFFFFF]">
                    {String(blog.id).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                    <span className="text-[#DF6A34]">{blog.category}</span>
                    <span className="inline-flex items-center gap-1 text-[#77736E]">
                      <Clock className="h-3 w-3" /> {blog.readTimeMinutes} min read
                    </span>
                  </div>

                  <h2 className="font-display mt-3 text-[1.5rem] font-bold uppercase leading-[1.08] text-[#0B0B0D] transition-colors group-hover:text-[#DF6A34]">
                    {blog.title}
                  </h2>

                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[#77736E]">
                    {blog.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E8E2D8] pt-3.5">
                    <time
                      dateTime={blog.publishedAt}
                      className="font-mono text-[11px] text-[#77736E]"
                    >
                      {formatBlogDate(blog.publishedAt)}
                    </time>
                    <span className="ds16-link-underline inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-[#0B0B0D] group-hover:text-[#DF6A34]">
                      Read <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="ds16-glass-panel px-6 py-16 text-center">
          <p className="font-display text-2xl font-bold uppercase text-[#0B0B0D]">
            No matching articles found
          </p>
          <p className="mt-2 text-sm text-[#77736E]">
            Try clearing your search term or selecting a different category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-5 inline-flex items-center bg-[#0B0B0D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#FFFFFF] hover:bg-[#DF6A34]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
