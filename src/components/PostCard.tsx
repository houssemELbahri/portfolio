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

/** Big card for the newest article, with a phone previewing its sections. */
export function FeaturedPost({ post }: { post: PostMeta }) {
  const project = post.project ? getProject(post.project) : undefined;
  const sections = post.headings.slice(0, 6);

  return (
    <Link href={`/blog/${post.slug}`} className="featured-post lift">
      <span className="featured-post-text">
        <span className="featured-label mono">Latest article</span>
        <span className="featured-post-title">{post.title}</span>
        {post.description && <span className="featured-post-desc">{post.description}</span>}
        <Meta post={post} />
        <span className="featured-post-cta">
          Read article <span aria-hidden>→</span>
        </span>
      </span>

      <span className="featured-post-art" aria-hidden>
        <span className="mini-phone">
          <span className="mini-screen">
            <span className="mini-island" />
            <span className="mini-head">
              {project && <AppIcon project={project} size={36} />}
              <span className="mini-head-text">
                <span className="mono">{post.readingMinutes} min read</span>
                <strong>{project?.shortName ?? project?.name ?? "Article"}</strong>
              </span>
            </span>
            <span className="mini-title">In this article</span>
            <span className="mini-list">
              {sections.map((h, i) => (
                <span key={h.id} className="mini-row">
                  <span className="mono mini-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mini-text">{h.text}</span>
                </span>
              ))}
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}
