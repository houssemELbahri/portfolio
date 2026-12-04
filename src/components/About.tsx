import { ACTIVITIES } from "@/data/tech";
import { ACTIVITY_ICONS } from "./Icons";

export function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <div className="section-head">
          <p className="section-index">03</p>
          <h2 className="section-title">Away from the keyboard</h2>
          <p className="section-sub">Activities I enjoy when I&apos;m not shipping builds.</p>
        </div>

        <ul className="activities">
          {ACTIVITIES.map((a) => {
            const Icon = ACTIVITY_ICONS[a.icon];
            return (
              <li key={a.name} className="activity">
                <span className="activity-icon">
                  <Icon aria-hidden />
                </span>
                {a.name}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
