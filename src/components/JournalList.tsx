"use client";

import { useState } from "react";
import type { PostMeta } from "@/lib/posts";
import { FeaturedPost, PostCard } from "./PostCard";

export function JournalList({ posts }: { posts: PostMeta[] }) {
  const tags = Array.from(new Set(posts.flatMap((p) => p.tags)));
  const [tag, setTag] = useState<string | null>(null);
  const shown = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;
  const [first, ...rest] = shown;

  return (
    <>
      {tags.length > 1 && (
        <div role="group" aria-label="Filter articles" className="filters">
          <button
            type="button"
            aria-pressed={tag === null}
            className={tag === null ? "filter is-on" : "filter"}
            onClick={() => setTag(null)}
          >
            All
          </button>
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              className={tag === t ? "filter is-on" : "filter"}
              onClick={() => setTag(t)}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      <div className="stack-16">
        {first && <FeaturedPost post={first} />}
        {rest.length > 0 && (
          <div className="grid-2">
            {rest.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
