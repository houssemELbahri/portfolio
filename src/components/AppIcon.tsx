import Image from "next/image";
import type { Project } from "@/data/projects";

/** A project's icon as a rounded app tile. Libraries get a "{ }" tile. */
export function AppIcon({ project, size }: { project: Project; size: number }) {
  const radius = Math.round(size * 0.24);
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt=""
        width={size}
        height={size}
        className="app-icon"
        style={{ width: size, height: size, borderRadius: radius }}
      />
    );
  }
  return (
    <span
      className="app-icon app-icon-lib"
      aria-hidden
      style={{ width: size, height: size, borderRadius: radius, fontSize: Math.round(size * 0.3) }}
    >
      {"{ }"}
    </span>
  );
}
