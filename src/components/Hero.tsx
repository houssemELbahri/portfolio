import { LuArrowRight, LuMapPin } from "react-icons/lu";
import { SITE, SOCIALS } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { SOCIAL_ICONS } from "./Icons";

export function Hero() {
  const firstYear = Math.min(
    ...PROJECTS.map((p) => Number(p.from.split("/")[1]))
  );
  const shipped = PROJECTS.filter(
    (p) => p.links.appStore || p.links.googlePlay
  ).length;
  const openSource = PROJECTS.filter((p) => p.kind === "library").length;

  const stats = [
    { value: `${new Date().getFullYear() - firstYear}+`, label: "years shipping mobile apps" },
    { value: String(shipped), label: "apps live on the stores" },
    { value: String(openSource), label: openSource === 1 ? "open-source library on npm" : "open-source libraries on npm" },
  ];

  return (
    <section className="hero" id="top">
      <div className="container">
        {SITE.availability && (
          <p className="eyebrow">
            <span className="status-dot" aria-hidden /> {SITE.availability}
          </p>
        )}

        <h1 className="hero-title">
          Hi, I&apos;m {SITE.name.split(" ")[0]}.
          <br />
          <span className="muted">I build </span>
          <span className="accent">iOS &amp; Android apps</span>
          <span className="muted"> with React Native.</span>
        </h1>

        <p className="hero-lead">
          I&apos;m <strong>{SITE.name}</strong>, also known as <strong>{SITE.handle}</strong>, a
          front-end and mobile developer. I love the React ecosystem, crafting smooth
          animations and gestures, and giving back to the React Native community.
        </p>

        <div className="hero-actions">
          <a href="#work" className="button button-primary">
            See my work <LuArrowRight />
          </a>
          <a href="#contact" className="button button-ghost">
            Get in touch
          </a>
          <span className="hero-location">
            <LuMapPin /> {SITE.location}
          </span>
        </div>

        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="hero-socials">
          {SOCIALS.map((s) => {
            const Icon = SOCIAL_ICONS[s.icon];
            return (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden /> {s.name}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
