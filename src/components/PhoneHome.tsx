import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { AppIcon } from "./AppIcon";
import { BookIcon, ChatIcon, GridIcon, PersonIcon } from "./Icons";

/** The hero phone: the portfolio as a home screen. */
export function PhoneHome() {
  const building = PROJECTS.find((p) => p.nowBuilding || p.inDevelopment);
  // Apps and games first, libraries last.
  const apps = [...PROJECTS.filter((p) => p.kind !== "library"), ...PROJECTS.filter((p) => p.kind === "library")];

  return (
    <div className="phone">
      <div className="phone-screen">
        <span className="phone-island" aria-hidden />

        {building && (
          <Link href={`/work/${building.slug}`} className="widget">
            <span className="widget-label">{building.inDevelopment ? "Now building" : "Just launched"}</span>
            <span className="widget-row">
              <AppIcon project={building} size={44} />
              <span className="widget-text">
                <strong>{building.shortName ?? building.name}</strong>
                <span>{building.tagline.replace(/\.$/, "")}</span>
              </span>
            </span>
          </Link>
        )}

        <div className="app-grid">
          {apps.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="app">
              <AppIcon project={p} size={58} />
              <span className="app-label">{p.shortName ?? p.name}</span>
            </Link>
          ))}
        </div>

        <nav aria-label="Pages" className="dock">
          <Link href="/work" aria-label="Work" className="dock-item"><GridIcon size={24} /></Link>
          <Link href="/blog" aria-label="Blog" className="dock-item"><BookIcon size={24} /></Link>
          <Link href="/about" aria-label="About" className="dock-item"><PersonIcon size={24} /></Link>
          <Link href="/about#contact" aria-label="Contact" className="dock-item dock-item-green"><ChatIcon size={24} /></Link>
        </nav>
      </div>
    </div>
  );
}
