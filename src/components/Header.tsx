"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { NAV, SITE, SOCIALS } from "@/data/site";

const ICONS = { github: FaGithub, linkedin: FaLinkedinIn, x: FaXTwitter };

function isActive(pathname: string, href: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="site-header">
      <div className="container header">
      <Link href="/" className="brand-signature" aria-label={`${SITE.name}, home`}>
        {SITE.name}
      </Link>

      <nav aria-label="Pages" className="nav">
        {NAV.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={active ? "nav-link is-active" : "nav-link"}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="header-actions">
        {SOCIALS.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label={s.name}
              title={s.name}
            >
              <Icon aria-hidden size={18} />
            </a>
          );
        })}
        <a href={`mailto:${SITE.email}`} className="btn btn-dark btn-sm hide-sm">
          Let&apos;s talk
        </a>
      </div>
      </div>
    </header>
  );
}
