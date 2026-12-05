import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PhoneHome } from "@/components/PhoneHome";
import { FeatureTile } from "@/components/ProjectCard";
import { PostRow } from "@/components/PostCard";
import { ArrowRight } from "@/components/Icons";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";
import { getAllPosts, toMeta } from "@/lib/posts";

export default function Home() {
  const years = new Date().getFullYear() - SITE.startYear;
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
  const posts = getAllPosts().slice(0, 2).map(toMeta);

  return (
    <>
      <section className="container hero">
        <div className="hero-text">
          <h1 className="display">
            I build apps that live on your <span className="blue">home screen.</span>
          </h1>
          <p className="lead">
            Software engineer from {SITE.location}. For {years} years I&apos;ve been designing, building
            and shipping apps that people use every day, from the first idea to the store release.
          </p>
          <div className="row-12">
            <Link href="/work" className="btn btn-blue">
              Browse my apps <ArrowRight size={16} />
            </Link>
            <Link href="/blog" className="btn btn-white">
              Read my blog
            </Link>
          </div>
        </div>
        <div className="hero-phone">
          <PhoneHome />
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2 className="h2">Featured apps</h2>
          <Link href="/work" className="link-blue">
            See all {PROJECTS.length} projects →
          </Link>
        </div>
        <div className="feature-row">
          {featured.map((p) => (
            <FeatureTile key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {posts.length > 0 && (
        <section className="container section">
          <div className="section-head">
            <h2 className="h2">From the blog</h2>
            <Link href="/blog" className="link-blue">
              All articles →
            </Link>
          </div>
          <div className="stack-10">
            {posts.map((p) => (
              <PostRow key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}
