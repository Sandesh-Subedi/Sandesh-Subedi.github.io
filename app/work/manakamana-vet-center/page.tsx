import type { Metadata } from "next";
import Link from "next/link";
import { PaymentLab } from "@/components/PaymentLab";
import { LINKS } from "@/lib/site";

const description =
  "How I built an online store and wholesale portal for a veterinary supplier in Nepal, with eSewa and Khalti payments and a bilingual AI assistant.";

export const metadata: Metadata = {
  title: "Manakamana Vet Center case study",
  description,
  alternates: { canonical: "/work/manakamana-vet-center/" },
  openGraph: {
    title: "Manakamana Vet Center case study",
    description,
    url: "/work/manakamana-vet-center/",
    type: "article",
    images: ["/og.png"],
    siteName: "Sandesh Subedi",
  },
};

export default function Manakamana() {
  return (
    <article className="case">
      <header className="wrap case-head">
        <h1>Manakamana Vet Center</h1>
        <p className="hero-line">A store for farmers and the shops that supply them, built around how they already buy.</p>
        <dl className="case-facts">
          <div>
            <dt>My role</dt>
            <dd>Sole developer, from database to deployment</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>August to September 2026</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>Next.js, TypeScript, Cloudflare Workers, D1, Drizzle ORM, Bootstrap 5</dd>
          </div>
          <div>
            <dt>Live site</dt>
            <dd>
              <a href={LINKS.manakamana}>manakamanavetcenter.com</a>
            </dd>
          </div>
        </dl>
      </header>

      <figure className="wrap case-shot">
        <img
          src="/manakamana-home.webp"
          alt="The store's home page, introducing the veterinary and agricultural supplier, with navigation and a language switch."
          width={1440}
          height={900}
        />
      </figure>

      <section className="wrap section split">
        <h2>The problem</h2>
        <div className="body">
        <p>
          Manakamana sells veterinary and farm supplies in Nepal. Its customers fall into two groups. Farmers and pet
          owners buy at the counter, by phone or on WhatsApp. Wholesale partners order in bulk at different prices, and
          the shop needs to know who they are first.
        </p>
        <p>
          A standard online store would push both groups through one checkout. This one shows the catalog to everyone and
          keeps ordering for approved partners. Partners apply with their business tax number, and an admin reviews each
          application before wholesale prices open up.
        </p>
        </div>
      </section>

      <section className="tint">
        <div className="wrap section">
          <h2>Try to cheat the checkout</h2>
          <p className="intro">
            After paying with eSewa or Khalti, the customer&apos;s browser returns to the store and says how it went. Browsers
            can be made to say anything, so the store asks the payment gateway directly.
          </p>
          <PaymentLab />
          <p className="muted small">
            This runs a simplified copy of the store&apos;s settlement logic in your browser. No payment service is
            contacted.
          </p>
        </div>
      </section>

      <section className="wrap section">
        <h2>Key decisions</h2>
        <div className="principles">
          <article>
            <h3>The cart holds no prices</h3>
            <p>
              The cookie lists products and quantities. Prices come from the database each time. If an item sells out
              after it was added, the cart says so and blocks checkout until it&apos;s removed.
            </p>
          </article>
          <article>
            <h3>An assistant that knows when to stop</h3>
            <p>
              The chat assistant answers in English or Nepali. It won&apos;t quote prices, and it sends animal health
              questions to a vet. Usage is capped, and if the model is down, customers get a phone number.
            </p>
          </article>
          <article>
            <h3>One database, on purpose</h3>
            <p>
              Running costs matter to a small business. Sessions are signed cookies, images ship with the site, and
              everything else lives in one D1 database.
            </p>
          </article>
          <article>
            <h3>Some items can&apos;t be shipped</h3>
            <p>
              Vaccines and other cold-chain products spoil in transit. If one is in the cart, the server only
              accepts the order for pickup.
            </p>
          </article>
        </div>
      </section>

      <nav className="wrap next" aria-label="Next case study">
        <Link href="/work/tickvane/">
          <span>Next case study</span>
          TickVane
        </Link>
      </nav>
    </article>
  );
}
