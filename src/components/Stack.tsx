import type { CSSProperties } from "react";
import { TECH_GROUPS } from "@/data/tech";
import { TECH_ICONS } from "./Icons";

export function Stack() {
  return (
    <section className="section" id="stack">
      <div className="container">
        <div className="section-head">
          <p className="section-index">01</p>
          <h2 className="section-title">Things I work with</h2>
        </div>

        <div className="stack-groups">
          {TECH_GROUPS.map((group) => (
            <div key={group.title} className="stack-group">
              <h3 className="stack-group-title">{group.title}</h3>
              <ul className="stack-list">
                {group.items.map((tech) => {
                  const Icon = TECH_ICONS[tech.icon];
                  return (
                    <li
                      key={tech.name}
                      className="tech-chip"
                      style={{ "--brand": tech.color } as CSSProperties}
                    >
                      <Icon aria-hidden />
                      {tech.name}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
