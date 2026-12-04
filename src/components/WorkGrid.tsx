"use client";

import { useState } from "react";
import type { Project, ProjectKind } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

const FILTERS: { label: string; kind: ProjectKind | "all" }[] = [
  { label: "All", kind: "all" },
  { label: "Apps", kind: "app" },
  { label: "Games", kind: "game" },
  { label: "Libraries", kind: "library" },
];

export function WorkGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ProjectKind | "all">("all");
  const shown = projects.filter((p) => filter === "all" || p.kind === filter);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="filters">
        {FILTERS.map((f) => {
          const count =
            f.kind === "all" ? projects.length : projects.filter((p) => p.kind === f.kind).length;
          if (count === 0) return null;
          const on = filter === f.kind;
          return (
            <button
              key={f.kind}
              type="button"
              aria-pressed={on}
              className={on ? "filter is-on" : "filter"}
              onClick={() => setFilter(f.kind)}
            >
              {f.label}
              <span className="mono filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="grid-3">
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}
