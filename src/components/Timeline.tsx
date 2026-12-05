import Link from "next/link";
import { EXPERIENCE } from "@/data/experience";
import { getProject } from "@/data/projects";
import { AppIcon } from "./AppIcon";

export function Timeline() {
  return (
    <ol className="timeline">
      {EXPERIENCE.map((job) => {
        const projects = job.projects
          .map((slug) => getProject(slug))
          .filter((p): p is NonNullable<typeof p> => Boolean(p));
        const current = job.to.toLowerCase() === "now";
        return (
          <li key={job.company} className="timeline-item">
            <span className={current ? "timeline-dot is-current" : "timeline-dot"} aria-hidden />
            <span className="timeline-years mono">
              {job.from} — {job.to}
            </span>
            <div className="card timeline-card">
              <div>
                <h3 className="timeline-company">{job.company}</h3>
                <p className="timeline-role">{job.role}</p>
              </div>
              <p className="timeline-summary">{job.summary}</p>
              {projects.length > 0 && (
                <ul className="timeline-apps" aria-label={`Projects at ${job.company}`}>
                  {projects.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/work/${p.slug}`} className="timeline-app" title={p.name}>
                        <AppIcon project={p} size={44} />
                        <span>{p.shortName ?? p.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
