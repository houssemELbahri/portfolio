import { SITE, SOCIALS } from "@/data/site";
import { SOCIAL_ICONS } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { label: "Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Back to top">
          <span className="brand-dot" aria-hidden />
          {SITE.handle}
        </a>

        <nav className="nav" aria-label="Sections">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          {SOCIALS.map((s) => {
            const Icon = SOCIAL_ICONS[s.icon];
            return (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-button hide-sm"
                aria-label={s.name}
              >
                <Icon />
              </a>
            );
          })}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
