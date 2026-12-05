import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { ArrowLeft, ArrowUpRight } from "@/components/Icons";
import { PostItem } from "@/components/PostCard";
import { getProject } from "@/data/projects";
import { SITE } from "@/data/site";
import { formatDate, getAllPosts, getPost, toMeta } from "@/lib/posts";
import photo from "@/assets/houssem-klcc.jpg";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getAllPosts();
  // A static export needs at least one path; this placeholder only exists when there are no posts.
  return posts.length > 0 ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "coming-soon" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Blog" };
  return {
    title: post.title,
    description: post.description,
    openGraph: { type: "article", title: post.title, description: post.description },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const project = post.project ? getProject(post.project) : undefined;
  const more = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2)
    .map(toMeta);

  return (
    <>
      <article>
        <header className="article-head">
          <Link href="/blog" className="path mono back">
            <ArrowLeft size={14} /> All articles
          </Link>
          <div className="tags mono">
            {post.tags.map((t, i) => (
              <span key={t} className={i === 0 ? "tag-dark" : undefined}>
                {t}
              </span>
            ))}
            {post.date && <span>{formatDate(post.date)}</span>}
            <span>{post.readingMinutes} min read</span>
            {post.draft && <span className="draft-badge">Draft — not published</span>}
          </div>
          <h1 className="display-md">{post.title}</h1>
          <div className="author">
            <Image src={photo} alt="" width={48} height={48} className="author-photo" />
            <span>
              <strong>{SITE.name}</strong>
              <span className="muted-sm">
                {SITE.role} · {SITE.handle}
              </span>
            </span>
          </div>
        </header>

        <div className="article-layout">
          {post.headings.length > 1 && (
            <nav aria-label="In this article" className="toc">
              <p className="mono muted-sm">In this article</p>
              <ol>
                {post.headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`}>{h.text}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>

        {project && (project.links.npm || project.links.github) && (
          <div className="article-links">
            {project.links.npm && (
              <a href={project.links.npm} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                View on npm <ArrowUpRight size={16} />
              </a>
            )}
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                Source on GitHub <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        )}
        {project && !(project.links.npm || project.links.github) && (
          <div className="article-links">
            <Link href={`/work/${project.slug}`} className="btn btn-white">
              About {project.name} →
            </Link>
          </div>
        )}
      </article>

      {more.length > 0 && (
        <section className="container section">
          <h2 className="h3">Keep reading</h2>
          <div className="post-list">
            {more.map((p) => (
              <PostItem key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}
