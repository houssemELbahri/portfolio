import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container page-head">
      <p className="path mono">404</p>
      <h1 className="display">
        This screen <span className="blue">doesn&apos;t exist.</span>
      </h1>
      <p className="lead">The page you were looking for isn&apos;t here.</p>
      <div className="row-12">
        <Link href="/" className="btn btn-blue">
          Back home
        </Link>
      </div>
    </section>
  );
}
