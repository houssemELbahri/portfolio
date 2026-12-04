import Link from "next/link";
import { SITE, SOCIALS } from "@/data/site";

export function Footer({ cta = true }: { cta?: boolean }) {
  return (
    <footer className="container footer">
      {cta && (
        <div className="cta-panel">
          <p className="cta-title">Have an app in mind? Let&apos;s ship it.</p>
          <Link href="/about#contact" className="btn btn-light">
            Get in touch →
          </Link>
        </div>
      )}
      <div className="footer-bar">
        <span>
          © {new Date().getFullYear()} {SITE.name} · {SITE.location}
        </span>
        <span className="footer-links">
          {SOCIALS.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.name}
            </a>
          ))}
        </span>
      </div>
    </footer>
  );
}
