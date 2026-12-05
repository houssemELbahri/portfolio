"use client";

import { useState } from "react";
import type { PostMeta } from "@/lib/posts";
import { PostItem } from "./PostCard";

export function BlogList({ posts }: { posts: PostMeta[] }) {
  const tags = Array.from(new Set(posts.flatMap((p) => p.tags)));
  const [tag, setTag] = useState<string | null>(null);
  const shown = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;

  return (
    <>
      {posts.length > 3 && tags.length > 1 && (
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

      <div className="post-list">
        {shown.map((p) => (
          <PostItem key={p.slug} post={p} />
        ))}
      </div>
    </>
  );
}
