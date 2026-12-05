import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { SOCIALS } from "@/data/site";

const ICONS = { github: FaGithub, linkedin: FaLinkedinIn, x: FaXTwitter };

/** GitHub, LinkedIn and X as buttons with their logos. */
export function SocialLinks({ dark = false }: { dark?: boolean }) {
  return (
    <ul className={dark ? "socials socials-dark" : "socials"}>
      {SOCIALS.map((s) => {
        const Icon = ICONS[s.icon];
        return (
          <li key={s.name}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="social">
              <Icon aria-hidden size={18} />
              <span className="social-text">
                <span className="social-name">{s.name}</span>
                <span className="social-handle mono">{s.handle}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
