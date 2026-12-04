import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PhoneHome } from "@/components/PhoneHome";
import { FeatureTile } from "@/components/ProjectCard";
import { PostRow } from "@/components/PostCard";
import { ArrowRight } from "@/components/Icons";
import { PROJECTS, isOnStores } from "@/data/projects";
import { SITE } from "@/data/site";
import { getAllPosts, toMeta } from "@/lib/posts";

export default function Home() {
  const years = new Date().getFullYear() - SITE.startYear;
  const onStores = PROJECTS.filter(isOnStores).length;
  const libraries = PROJECTS.filter((p) => p.kind === "library").length;
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 3);
  const posts = getAllPosts().slice(0, 2).map(toMeta);

  const stats = [
    { label: "experience", value: `${years}+ years` },
    { label: "apps on the stores", value: String(onStores) },
    { label: "npm libraries", value: String(libraries) },
  ];

  return (
    <>
      <section className="container hero">
        <div className="hero-text">
          {SITE.availability && (
            <p className="pill mono">
              <span className="dot-green" aria-hidden />
              {SITE.availability}
            </p>
          )}
          <h1 className="display">
            I build apps that live on your <span className="blue">home screen.</span>
          </h1>
          <p className="lead">
            Mobile engineer from {SITE.location}. {years} years shipping iOS and Android apps with
            React Native, from animations and gestures down to native modules in Objective-C++ and
            Kotlin.
          </p>
          <div className="row-12">
            <Link href="/work" className="btn btn-blue">
              Browse my apps <ArrowRight size={16} />
            </Link>
            <Link href="/journal" className="btn btn-white">
              Read the journal
            </Link>
          </div>
          <ul className="tags mono" aria-label="Platforms and tools">
            <li>iOS</li>
            <li>Android</li>
            <li>React Native</li>
            <li>Expo</li>
            <li>Turbo Modules</li>
          </ul>
        </div>
        <div className="hero-phone">
          <PhoneHome />
        </div>
      </section>

      <section className="container section">
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <dt className="mono">{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
          <div className="stat stat-dark">
            <dt className="mono">platforms</dt>
            <dd className="stat-small">iOS &amp; Android</dd>
          </div>
        </dl>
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
            <h2 className="h2">From the journal</h2>
            <Link href="/journal" className="link-blue">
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
