import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { PinIcon } from "@/components/Icons";
import { Services } from "@/components/Services";
import { SocialLinks } from "@/components/SocialLinks";
import { Timeline } from "@/components/Timeline";
import { SITE } from "@/data/site";
import photo from "@/assets/houssem-klcc.jpg";

export const metadata: Metadata = {
  title: "About",
  description: "About Houssem Bahri, software engineer from Tunisia — and where to find him.",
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
          <h1 className="display-md">
            Hi, I&apos;m {SITE.firstName}. <span className="blue">I make phones do nice things.</span>
          </h1>
          <p className="lead">
            I&apos;m {SITE.name}, also known as {SITE.handle}, a software engineer based in {SITE.location}.
            I love the React ecosystem, especially for building iOS and Android apps, and I like
            contributing to the React Native community. Lately I&apos;ve been going deeper into native
            code with Turbo Modules.
          </p>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2 className="h2">Experience</h2>
        </div>
        <Timeline />
      </section>

      <section className="container section">
        <div className="section-head">
          <h2 className="h2">What I can help with</h2>
          <a href="#contact" className="link-blue">
            Let&apos;s talk →
          </a>
        </div>
        <Services />
      </section>

      <section id="contact" className="container">
        <div className="contact-panel">
          <div className="contact-text">
            <h2 className="cta-title">
              Have an app in mind? <span className="blue-light">Let&apos;s ship it.</span>
            </h2>
            <p>
              An app idea, a freelance mission, or just want to talk React Native? Email me or reach
              out on LinkedIn, X or GitHub, and I&apos;ll get back to you.
            </p>
            {SITE.email && (
              <a href={`mailto:${SITE.email}`} className="btn btn-blue contact-mail">
                Email me · {SITE.email}
              </a>
            )}
          </div>
          <SocialLinks dark />
        </div>
      </section>

      <Footer cta={false} />
    </>
  );
}
