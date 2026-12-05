import { SITE } from "@/data/site";

export function Footer({ cta = true }: { cta?: boolean }) {
  return (
    <footer className="container footer">
      {cta && (
        <div className="cta-panel">
          <p className="cta-title">Have an app in mind? Let&apos;s ship it.</p>
          <a href={`mailto:${SITE.email}`} className="btn btn-light">
            Get in touch →
          </a>
        </div>
      )}
      <div className="footer-bar">
        <span>Copyright © {new Date().getFullYear()} | All rights reserved.</span>
        <a href="#top" className="footer-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
