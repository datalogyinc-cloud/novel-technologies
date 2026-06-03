"use client";

import { useMemo, useState } from "react";
import { insights } from "@/lib/constants";

const categories = ["All", "Cloud", "AI", "Security", "Engineering"] as const;
type Category = (typeof categories)[number];

function InsightCard({
  post,
}: {
  post: (typeof insights)[number];
}) {
  return (
    <article className="card-corporate flex flex-col">
      <div className="h-2 bg-primary" />
      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          {post.category}
        </span>
        <h2 className="mt-3 text-lg font-bold text-foreground leading-snug">
          {post.title}
        </h2>
        <p className="mt-3 flex-1 text-sm text-muted leading-relaxed">
          {post.excerpt}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
          <time className="text-xs text-muted">{post.date}</time>
          <span className="text-sm font-semibold text-primary">Read article →</span>
        </div>
      </div>
    </article>
  );
}

export function InsightsContent() {
  const [active, setActive] = useState<Category>("All");

  const filtered = useMemo(() => {
    if (active === "All") return insights;
    return insights.filter((post) => post.category === active);
  }, [active]);

  const grouped = useMemo(() => {
    if (active !== "All") return null;

    const order: Category[] = ["Cloud", "AI", "Security", "Engineering"];
    return order
      .map((category) => ({
        category,
        posts: insights.filter((post) => post.category === category),
      }))
      .filter((section) => section.posts.length > 0);
  }, [active]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: insights.length };
    for (const cat of categories) {
      if (cat === "All") continue;
      map[cat] = insights.filter((p) => p.category === cat).length;
    }
    return map;
  }, []);

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2 border-b border-border pb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            aria-pressed={active === cat}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              active === cat
                ? "bg-primary text-white"
                : "border border-border bg-white text-muted hover:border-primary hover:text-primary"
            }`}
          >
            {cat}
            <span
              className={`ml-2 text-xs ${
                active === cat ? "text-white/80" : "text-muted"
              }`}
            >
              ({counts[cat]})
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-muted">
          No articles in this category yet.
        </p>
      ) : active === "All" && grouped ? (
        <div className="space-y-14">
          {grouped.map((section) => (
            <section key={section.category} id={section.category.toLowerCase()}>
              <div className="mb-6 flex items-end justify-between gap-4 border-b border-border pb-4">
                <h2 className="text-2xl font-bold text-foreground">
                  {section.category}
                </h2>
                <button
                  type="button"
                  onClick={() => setActive(section.category as Category)}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  View all {section.category} →
                </button>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {section.posts.map((post) => (
                  <InsightCard key={post.title} post={post} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <section id={active.toLowerCase()}>
          <div className="mb-6 border-b border-border pb-4">
            <h2 className="text-2xl font-bold text-foreground">{active}</h2>
            <p className="mt-1 text-sm text-muted">
              {filtered.length} article{filtered.length !== 1 ? "s" : ""}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <InsightCard key={post.title} post={post} />
            ))}
          </div>
        </section>
      )}

      <p className="mt-12 text-center text-sm text-muted">
        Additional articles will be published regularly. Subscribe via our footer
        newsletter.
      </p>
    </>
  );
}
