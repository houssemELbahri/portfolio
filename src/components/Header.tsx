"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/data/site";

function isActive(pathname: string, href: string) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="container header">
      <Link href="/" className="brand" aria-label={`${SITE.name}, home`}>
        <span className="brand-mark">hb</span>
        <span className="brand-text">
          <span>{SITE.name}</span>
          <span className="mono muted-sm">{SITE.handle}</span>
        </span>
      </Link>

      <nav aria-label="Pages" className="segmented">
        {NAV.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={active ? "segment is-active" : "segment"}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link href="/about#contact" className="btn btn-dark btn-sm hide-sm">
        Let&apos;s talk
      </Link>
    </header>
  );
}
