import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { PinIcon } from "@/components/Icons";
import { SITE, SOCIALS } from "@/data/site";
import { ACTIVITIES, TECH_GROUPS } from "@/data/tech";
import photo from "@/assets/houssem-klcc.jpg";

export const metadata: Metadata = {
  title: "About",
  description: "About Houssem Bahri, mobile engineer from Nabeul, Tunisia — and how to get in touch.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container about-intro">
        <figure className="about-photo">
          <Image
            src={photo}
            alt="Houssem Bahri in front of the Petronas Towers at night"
            priority
            sizes="(max-width: 720px) 100vw, 460px"
          />
          <figcaption>
            <PinIcon size={16} /> Kuala Lumpur
          </figcaption>
        </figure>
        <div className="about-text">
          <p className="path mono">/about</p>
          <h1 className="display-md">
            Hi, I&apos;m {SITE.firstName}. <span className="blue">I make phones do nice things.</span>
          </h1>
          <p className="lead">
            I&apos;m {SITE.name}, also known as {SITE.handle}, a mobile engineer living in {SITE.location}.
            I love the React ecosystem, especially for building iOS and Android apps, and I like
            contributing to the React Native community. Lately I&apos;ve been going deeper into native
            code with Turbo Modules.
          </p>
        </div>
      </section>

      <section className="container section settings">
        {TECH_GROUPS.map((g) => (
          <div key={g.title}>
            <p className="settings-title mono">{g.title}</p>
            <ul className="settings-list">
              {g.items.map((it) => (
                <li key={it.name}>
                  <span>{it.name}</span>
                  <span className="muted">{it.note}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="settings-title mono">Away from the keyboard</p>
          <ul className="chips">
            {ACTIVITIES.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="container">
        <div className="contact-panel">
          <div className="contact-text">
            <h2 className="cta-title">
              Have an app in mind? <span className="blue-light">Let&apos;s ship it.</span>
            </h2>
            <p>
              An app idea, a freelance mission, or just want to talk React Native? Send me a message and
              I&apos;ll get back to you.
            </p>
            {SITE.email && <a href={`mailto:${SITE.email}`}>{SITE.email}</a>}
            <div className="contact-socials">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.name} ↗
                </a>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer cta={false} />
    </>
  );
}
