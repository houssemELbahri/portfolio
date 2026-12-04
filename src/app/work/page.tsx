import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { WorkGrid } from "@/components/WorkGrid";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Apps, games and open-source libraries by Houssem Bahri.",
};

export default function WorkPage() {
  return (
    <>
      <section className="container page-head">
        <p className="path mono">/work</p>
        <h1 className="display">
          Apps, games &amp; <span className="blue">libraries.</span>
        </h1>
        <p className="lead">
          Everything I&apos;ve shipped or am shipping, newest first. Each one opens its own page with
          the story behind it.
        </p>
      </section>
      <section className="container section">
        <WorkGrid projects={PROJECTS} />
      </section>
      <Footer />
    </>
  );
}
