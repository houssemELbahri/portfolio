import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import { getProject } from "@/data/projects";
import { AppIcon } from "./AppIcon";

function Meta({ post }: { post: PostMeta }) {
  return (
    <span className="post-meta mono">
      {post.tags[0] && <span className="post-tag">{post.tags[0]}</span>}
      {post.date && <span>{formatDate(post.date)}</span>}
      <span>{post.readingMinutes} min read</span>
      {post.draft && <span className="draft-badge">Draft</span>}
    </span>
  );
}

/** One-line row, used on the home page. */
export function PostRow({ post }: { post: PostMeta }) {
  const project = post.project ? getProject(post.project) : undefined;
  return (
    <Link href={`/blog/${post.slug}`} className="card post-row lift">
      {project && <AppIcon project={project} size={52} />}
      <span className="post-row-text">
        <span className="post-row-title">{post.title}</span>
        <Meta post={post} />
      </span>
      <span className="post-row-cta">Read →</span>
    </Link>
  );
}

/** Coloured card, used on /blog. */
export function PostCard({ post }: { post: PostMeta }) {
  const project = post.project ? getProject(post.project) : undefined;
  const dark = !project || project.kind === "library";
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={dark ? "post-card lift post-card-dark" : "post-card lift"}
      style={{ background: dark ? undefined : project?.tint }}
    >
      {project && <AppIcon project={project} size={64} />}
      <Meta post={post} />
      <span className="post-card-title">{post.title}</span>
      {post.description && <span className="post-card-desc">{post.description}</span>}
    </Link>
  );
}

/** Calm list row: date, title, description, tags. Used on /blog. */
export function PostItem({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} className="post-item">
      <span className="post-item-date">
        {post.date && (
          <>
            <span className="post-item-day">{formatDate(post.date).split(" ").slice(0, 2).join(" ")}</span>
            <span className="post-item-year mono">{post.date.slice(0, 4)}</span>
          </>
        )}
      </span>
      <span className="post-item-main">
        <span className="post-item-title">{post.title}</span>
        {post.description && <span className="post-item-desc">{post.description}</span>}
        <span className="post-item-meta mono">
          {post.tags.join(" · ")}
          {post.tags.length > 0 && " · "}
          {post.readingMinutes} min read
          {post.draft && <span className="draft-badge"> Draft</span>}
        </span>
      </span>
      <span className="post-item-read" aria-hidden>
        Read <span>→</span>
      </span>
    </Link>
  );
}
