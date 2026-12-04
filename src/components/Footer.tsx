import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {SITE.name}
        </p>
        <p className="muted">Built with Next.js · {SITE.location}</p>
      </div>
    </footer>
  );
}
