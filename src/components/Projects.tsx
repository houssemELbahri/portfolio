import Image from "next/image";
import { LuArrowUpRight } from "react-icons/lu";
import { PROJECTS, type Project } from "@/data/projects";
import { LINK_ICONS } from "./Icons";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(value: string) {
  if (value.toLowerCase() === "present") return "Present";
  const [m, y] = value.split("/");
  return `${MONTHS[Number(m) - 1]} ${y}`;
}

const KIND_LABEL: Record<Project["kind"], string> = {
  app: "App",
  game: "Game",
  library: "Library",
};

function ProjectCard({ project }: { project: Project }) {
  const links = (Object.keys(LINK_ICONS) as (keyof typeof LINK_ICONS)[]).filter(
    (key) => project.links[key]
  );
  const isCurrent = project.to.toLowerCase() === "present";

  return (
    <article className="project-card">
      <div className="project-top">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} icon`}
            width={56}
            height={56}
            className="project-icon"
          />
        ) : (
          <div className="project-icon project-icon-fallback" aria-hidden>
            {project.name.replace(/[^A-Za-z]/g, "").slice(0, 2)}
          </div>
        )}
        <div className="project-meta">
          <span className={`pill pill-${project.kind}`}>{KIND_LABEL[project.kind]}</span>
          <span className="project-dates">
            {formatDate(project.from)} — {formatDate(project.to)}
            {isCurrent && <span className="live-dot" aria-label="ongoing" />}
          </span>
        </div>
      </div>

      <h3 className="project-name">{project.name}</h3>
      <p className="project-company">{project.company}</p>
      <p className="project-description">{project.description}</p>

      <ul className="project-tech" aria-label="Technologies">
        {project.technologies.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div className="project-links">
        {links.length > 0 ? (
          links.map((key) => {
            const { icon: Icon, label } = LINK_ICONS[key];
            return (
              <a
                key={key}
                href={project.links[key]}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <Icon aria-hidden /> {label}
                <LuArrowUpRight className="project-link-arrow" aria-hidden />
              </a>
            );
          })
        ) : (
          <span className="project-private">
            {project.inDevelopment ? "In development · coming soon" : "Private / client project"}
          </span>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-head">
          <p className="section-index">02</p>
          <h2 className="section-title">Projects I worked on</h2>
          <p className="section-sub">
            Apps on the App Store and Google Play, a game in development, and open-source libraries, newest first.
          </p>
        </div>

        <div className="project-grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
