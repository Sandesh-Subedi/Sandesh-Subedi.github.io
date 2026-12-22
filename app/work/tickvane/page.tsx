import type { Metadata } from "next";
import Link from "next/link";
import { CrashPoints } from "@/components/CrashPoints";
import { PipelineDiagram } from "@/components/PipelineDiagram";
import { LINKS } from "@/lib/site";

const description =
  "How TickVane turns live stock trades into price candles that stay exact through crashes, using Kafka, .NET 10, TimescaleDB and SignalR.";

export const metadata: Metadata = {
  title: "TickVane case study",
  description,
  alternates: { canonical: "/work/tickvane/" },
  openGraph: { title: "TickVane case study", description, url: "/work/tickvane/", type: "article", images: ["/og.png"], siteName: "Sandesh Subedi" },
};

export default function TickVane() {
  return (
    <article className="case">
      <header className="wrap case-head">
        <h1>TickVane</h1>
        <p className="hero-line">Real-time market data that survives a crash without losing or double-counting a trade.</p>
        <dl className="case-facts">
          <div>
            <dt>My role</dt>
            <dd>Solo project: design, services, dashboard and infrastructure</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>December 2026</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>C#, .NET 10, Kafka, TimescaleDB, SignalR, React, TypeScript, Docker</dd>
          </div>
          <div>
            <dt>Code</dt>
            <dd>
              <a href={LINKS.tickvaneRepo}>TickVane on GitHub</a>
            </dd>
          </div>
        </dl>
      </header>

      <section className="wrap prose">
        <h2>The problem</h2>
        <p>
          A price chart looks simple: one candle per minute, showing the open, high, low and close. Behind it is a stream
          of trades that arrive out of order, sometimes late, and never stop.
        </p>
        <p>
          Building candles in memory is fast. But memory disappears when a process dies, and processes die all the time:
          deploys, crashes, machines being replaced. Restart carelessly and you either skip trades or count some twice.
          Both give a chart that looks fine and is wrong.
        </p>
        <p>That is the part I wanted to get right.</p>
      </section>

      <section className="panel">
        <div className="wrap section">
          <h2>The path of one trade</h2>
          <PipelineDiagram />
          <p className="intro">
            Each service scales and deploys on its own. Trades are keyed by stock symbol, so all trades for one symbol go
            to one consumer, in order. That consumer needs no locks.
          </p>
        </div>
      </section>

      <section className="wrap section">
        <h2>Where it can crash</h2>
        <p className="intro">
          Every 250 ms, the aggregation service runs four steps in a fixed order. The order is what makes a crash safe.
          Pick a moment to kill it.
        </p>
        <CrashPoints />
        <p className="fine">
          You can also watch this happen in the <Link href="/">live demo on the home page</Link>.
        </p>
      </section>

      <section className="gold">
        <div className="wrap section">
          <h2>Decisions I&apos;d defend</h2>
          <div className="principles">
            <article>
              <h3>Trust the trade&apos;s clock, not mine</h3>
              <p>
                Windows follow the time a trade happened, not when it arrived. A window waits two extra seconds for
                stragglers. The cost: anything later is counted and dropped.
              </p>
            </article>
            <article>
              <h3>Never save half a candle</h3>
              <p>
                On shutdown it&apos;s tempting to write what you have. TickVane throws open windows away, because the next
                process can rebuild them from the log exactly.
              </p>
            </article>
            <article>
              <h3>No Redis between gateways</h3>
              <p>
                SignalR usually scales through a Redis backplane. Here each gateway reads Kafka itself and serves its own
                connections. That&apos;s one less system that can fail.
              </p>
            </article>
            <article>
              <h3>Slow the firehose for people</h3>
              <p>
                A busy stock can trade thousands of times a second. Browsers get the latest price at most four times a
                second, which is as much as anyone can read.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="wrap prose">
        <h2>Proving it</h2>
        <p>
          The most important test feeds 1,500 slightly out-of-order trades to two runs. One is left alone. The other is
          killed at trade 737 and restarted as a new process. The test passes only if every candle is identical.
        </p>
        <p>
          Other tests cover rebalancing between consumers, malformed messages, late trades and gateway security. The
          database tests run against a real TimescaleDB in a container. GitHub Actions runs all of it on every change,
          along with dependency and security scans.
        </p>
        <p>
          Users sign in through OpenID Connect, the gateway validates their JWTs, and each user has their own rate limit.
        </p>
        <h2>Where it stands</h2>
        <p>
          The platform runs locally with one command and has deployment setups for a single free server and for AWS. It
          isn&apos;t a commercial product: showing real-time exchange prices to the public needs redistribution licenses.
          Out of the box it uses synthetic prices, and it can switch to a live Alpaca feed with a personal key.
        </p>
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
