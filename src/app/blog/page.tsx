import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { BlogList } from "@/components/BlogList";
import { getAllPosts, toMeta } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes from building mobile apps: native modules, React Native, and devlogs from my own apps and games.",
};

export default function BlogPage() {
  const posts = getAllPosts().map(toMeta);

  return (
    <>
      <section className="container page-head">
        <h1 className="display">
          Notes from the <span className="blue">build.</span>
        </h1>
        <p className="lead">
          What I learn shipping mobile apps: native modules, React Native, and devlogs from my own apps
          and games.
        </p>
      </section>
      <section className="container section">
        {posts.length > 0 ? (
          <BlogList posts={posts} />
        ) : (
          <div className="card empty">
            <strong>The first articles are on the way.</strong>
            <span>Check back soon.</span>
          </div>
        )}
      </section>
      <Footer />
    </>
  );
}
