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
    <Link href={`/journal/${post.slug}`} className="card post-row lift">
      {project && <AppIcon project={project} size={52} />}
      <span className="post-row-text">
        <span className="post-row-title">{post.title}</span>
        <Meta post={post} />
      </span>
    </Link>
  );
}

/** Coloured card, used on /journal. */
export function PostCard({ post }: { post: PostMeta }) {
  const project = post.project ? getProject(post.project) : undefined;
  const dark = !project || project.kind === "library";
  return (
    <Link
      href={`/journal/${post.slug}`}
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

/** Big dark card for the newest article. */
export function FeaturedPost({ post }: { post: PostMeta }) {
  return (
    <Link href={`/journal/${post.slug}`} className="featured-post lift">
      <span className="featured-post-text">
        <Meta post={post} />
        <span className="featured-post-title">{post.title}</span>
        {post.description && <span className="featured-post-desc">{post.description}</span>}
        <span className="featured-post-cta">Read article →</span>
      </span>
      <span className="featured-post-art" aria-hidden>
        <span className="featured-post-code mono">
          <span className="code-comment">{`// ${post.slug}.md`}</span>
          {"\n"}
          <span className="code-key">export const</span> title ={"\n"}
          {"  "}&quot;{post.title.length > 42 ? `${post.title.slice(0, 42)}…` : post.title}&quot;;
        </span>
      </span>
    </Link>
  );
}
