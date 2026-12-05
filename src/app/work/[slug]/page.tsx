import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/AppIcon";
import { Footer } from "@/components/Footer";
import { AppleIcon, ArrowLeft, ArrowUpRight, PlayIcon } from "@/components/Icons";
import { PROJECTS, getProject, yearsOf } from "@/data/projects";
import { getPost } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: project.description };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const related = project.relatedPost ? getPost(project.relatedPost) : undefined;
  const { links } = project;

  const facts = [
    { label: "category", value: project.category ?? "—" },
    { label: "platforms", value: project.platforms.join(" · ") },
    { label: project.role ? "role" : "company", value: project.role ?? project.company },
    { label: project.inDevelopment ? "status" : "years", value: project.inDevelopment ? "In development" : yearsOf(project) },
  ];

  return (
    <>
      <section className="container store-head">
        <Link href="/work" className="path mono back">
          <ArrowLeft size={14} /> All projects
        </Link>

        <div className="store-title">
          <span className="store-icon">
            <AppIcon project={project} size={160} />
          </span>
          <div className="store-text">
            <h1 className="display-md">{project.name}</h1>
            <p className="lead">{project.tagline}</p>
            <div className="row-10">
              {links.appStore && (
                <a href={links.appStore} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                  <AppleIcon /> App Store
                </a>
              )}
              {links.googlePlay && (
                <a href={links.googlePlay} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                  <PlayIcon size={18} /> Google Play
                </a>
              )}
              {links.npm && (
                <a href={links.npm} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                  npm <ArrowUpRight size={16} />
                </a>
              )}
              {links.github && (
                <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                  GitHub <ArrowUpRight size={16} />
                </a>
              )}
              {project.inDevelopment && <span className="pill mono">Coming soon</span>}
              {project.comingSoon && <span className="pill mono">{project.comingSoon}</span>}
            </div>
          </div>
        </div>

        <dl className="facts">
          {facts.map((f) => (
            <div key={f.label} className="fact">
              <dt className="mono">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {project.screenshots && project.screenshots.length > 0 && (
        <section aria-label="Screenshots" className="shots">
          <div className="container shots-row">
            {project.screenshots.map((s) => (
              <figure key={s.caption} className="shot">
                <span className="shot-frame">
                  <Image src={s.src} alt={s.caption} className="shot-img" />
                </span>
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="container section story">
        <div className="story-main">
          <h2 className="h3">About {project.kind === "library" ? "the library" : project.kind === "game" ? "the game" : "the app"}</h2>
          {(project.story ?? [project.description]).map((para) => (
            <p key={para}>{para}</p>
          ))}

          {project.highlights && project.highlights.length > 0 && (
            <>
              <h2 className="h3">Highlights</h2>
              <div className="grid-2 tight">
                {project.highlights.map((h) => (
                  <div key={h.title} className="card highlight">
                    <strong>{h.title}</strong>
                    <span>{h.text}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <aside className="story-side">
          <div className="pkg">
            <p className="mono pkg-title">package.json</p>
            <ul className="mono">
              {project.technologies.map((t) => (
                <li key={t}>&quot;{t}&quot;</li>
              ))}
            </ul>
          </div>
          {related && (
            <Link href={`/blog/${related.slug}`} className="card related">
              <span className="mono muted-sm">related article</span>
              <strong>{related.title} →</strong>
            </Link>
          )}
        </aside>
      </section>

      <section className="container">
        <Link
          href={`/work/${next.slug}`}
          className={next.kind === "library" ? "next-project next-project-dark" : "next-project"}
          style={{ background: next.kind === "library" ? undefined : next.tint }}
        >
          <span className="next-project-left">
            <AppIcon project={next} size={72} />
            <span>
              <span className="mono next-label">next project</span>
              <span className="next-name">{next.name}</span>
            </span>
          </span>
          <span aria-hidden className="next-arrow">→</span>
        </Link>
      </section>

      <Footer cta={false} />
    </>
  );
}
