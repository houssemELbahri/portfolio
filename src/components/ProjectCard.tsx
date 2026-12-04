import Link from "next/link";
import { KIND_LABEL, yearsOf, type Project } from "@/data/projects";
import { AppIcon } from "./AppIcon";

/** Store-listing style card, used on /work. */
export function ProjectCard({ project }: { project: Project }) {
  const platforms = project.inDevelopment ? "In development" : project.platforms.join(" · ");
  return (
    <Link href={`/work/${project.slug}`} className="card listing lift">
      <span className="listing-head">
        <AppIcon project={project} size={72} />
        <span className="listing-title">
          <span className="listing-name">{project.name}</span>
          <span className="muted-sm">{project.company}</span>
        </span>
      </span>
      <span className="listing-desc">{project.description}</span>
      <span className="listing-meta">
        <span className={`chip chip-${project.kind}`}>{KIND_LABEL[project.kind]}</span>
        <span className="chip">{platforms}</span>
        <span className="mono muted-sm push">{yearsOf(project)}</span>
      </span>
    </Link>
  );
}

/** Big coloured tile, used for featured projects on the home page. */
export function FeatureTile({ project }: { project: Project }) {
  const dark = project.kind === "library";
  return (
    <Link
      href={`/work/${project.slug}`}
      className={dark ? "feature lift feature-dark" : "feature lift"}
      style={{ background: dark ? undefined : project.tint }}
    >
      <AppIcon project={project} size={88} />
      <span>
        <span className="feature-name">{project.name}</span>
        <span className="feature-desc">{project.description}</span>
      </span>
      <span className="mono feature-meta">
        {project.inDevelopment
          ? "In development"
          : dark
            ? "npm · open source"
            : project.platforms.join(" · ")}
      </span>
    </Link>
  );
}
