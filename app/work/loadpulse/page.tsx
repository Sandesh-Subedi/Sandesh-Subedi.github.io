import type { Metadata } from "next";
import Link from "next/link";
import { FleetDemo } from "@/components/FleetDemo";
import { Flow } from "@/components/Flow";
import { SignalGap } from "@/components/SignalGap";

const description =
  "How LoadPulse tracks freight trucks through lost signal, late data and false positions, using Laravel, MySQL, Redis and React.";

export const metadata: Metadata = {
  title: "LoadPulse case study",
  description,
  alternates: { canonical: "/work/loadpulse/" },
  openGraph: {
    title: "LoadPulse case study",
    description,
    url: "/work/loadpulse/",
    type: "article",
    images: ["/og.png"],
    siteName: "Sandesh Subedi",
  },
};

const PATH = [
  ["Truck", "Sends its position in batches"],
  ["API", "Checks the data and replies right away"],
  ["Queue", "Holds pings if anything behind it is slow"],
  ["Worker", "Orders, checks and stores each ping"],
  ["Dashboard", "Shows positions and alerts on a map"],
] as const;

export default function LoadPulse() {
  return (
    <article className="case">
      <header className="wrap case-head">
        <h1>LoadPulse</h1>
        <p className="hero-line">Freight tracking that stays honest about what it knows.</p>
        <dl className="case-facts">
          <div>
            <dt>My role</dt>
            <dd>Solo project, backend and dashboard</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>July 2026</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>PHP, Laravel, MySQL, Redis, React, TypeScript, Docker</dd>
          </div>
          <div>
            <dt>Code</dt>
            <dd>Private repository</dd>
          </div>
        </dl>
      </header>

      <section className="wrap section split">
        <h2>The problem</h2>
        <div className="body">
          <p className="lead">&ldquo;Where is my truck?&rdquo; sounds like a dot on a map.</p>
          <p>
            In practice, phones lose signal in the mountains and send three hours of positions at once. The same ping arrives
            twice. GPS drifts at a loading dock. Sometimes a position is simply false.
          </p>
          <p>
            A tracker that ignores this will show a confident dot in the wrong place. LoadPulse is a working slice of a
            tracking platform that treats messy data as normal.
          </p>
        </div>
      </section>

      <section className="tint">
        <div className="wrap section">
          <h2>Try it</h2>
          <p className="intro">
            Cut a truck&apos;s signal, wait for the alert, then restore it. The road it covered in silence fills in.
          </p>
          <div className="project">
            <FleetDemo />
          </div>
          <p className="muted small">
            This is a simulation written for this site, with time sped up. The real system does this work in Laravel, with
            simulated trucks sending pings through its public API.
          </p>
        </div>
      </section>

      <section className="wrap section">
        <h2>The path of one ping</h2>
        <Flow label="How a position travels through LoadPulse" steps={PATH} />
        <div className="figure">
          <SignalGap />
        </div>
      </section>

      <section className="tint">
        <div className="wrap section">
          <h2>Key decisions</h2>
          <div className="principles">
            <article>
              <h3>Accept first, process later</h3>
              <p>
                The API checks a batch, puts it in a queue and replies without touching the database. If the database has a
                bad minute, pings are late and not lost.
              </p>
            </article>
            <article>
              <h3>Two clocks for every ping</h3>
              <p>
                One time says when the truck was there. The other says when the server heard about it. Late pings fill in
                history but never move the truck backwards.
              </p>
            </article>
            <article>
              <h3>Two pings make an arrival</h3>
              <p>
                A single position inside the delivery zone could be GPS drift. Waiting for two in a row stops trucks from
                appearing to arrive and leave all day.
              </p>
            </article>
            <article>
              <h3>Flag it, don&apos;t block it</h3>
              <p>
                An impossible jump raises an alert for a person to check. A cooldown keeps one faulty device from sending
                hundreds of them.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="wrap section split">
        <h2>Testing and scope</h2>
        <div className="body">
          <p>
            Tests cover duplicate pings, out-of-order batches, arrivals, false positions and trucks going dark. Six simulated
            trucks drive real US freight lanes, and one of them goes silent every few minutes on purpose.
          </p>
          <p>
            Some things are left out on purpose. The dashboard polls every two seconds because a small demo needs nothing
            more, and it has no accounts for viewers yet. The architecture notes explain when each of those would have to
            change.
          </p>
        </div>
      </section>
      <nav className="wrap next" aria-label="Next case study">
        <Link href="/work/manakamana-vet-center/">
          <span>Next case study</span>
          Manakamana Vet Center
        </Link>
      </nav>
    </article>
  );
}
