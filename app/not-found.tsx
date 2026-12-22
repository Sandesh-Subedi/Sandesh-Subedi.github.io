import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap case-head">
      <h1>Nothing here</h1>
      <p className="hero-line">This page doesn&apos;t exist, or it moved when the site was rebuilt.</p>
      <p>
        <Link className="button button-solid" href="/">
          Go to the home page
        </Link>
      </p>
    </section>
  );
}
