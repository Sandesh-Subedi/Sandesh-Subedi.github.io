import { SyntheticFeed } from "@/lib/feed";
import { CrashablePipeline, type CandleStore } from "@/lib/pipeline";

const TRADES = 1500;
const KILLED_AT = 737;
const WINDOW = 4000;
const W = 640;
const ROW = 170;

/** Runs the crash test while the page is being built, and draws what came out. */
function run() {
  const pipeline = new CrashablePipeline({ interval: WINDOW, allowedLateness: 600 });
  const feed = new SyntheticFeed(20, { tradesPerSecond: 9, maxDelay: 500 });
  let now = 0;
  const upcoming = [] as ReturnType<SyntheticFeed["arrivals"]>;
  while (upcoming.length < TRADES) upcoming.push(...feed.arrivals((now += 1000)));
  upcoming.slice(0, TRADES).forEach((tick, i) => {
    if (i === KILLED_AT) {
      pipeline.crash();
      pipeline.restart();
    }
    pipeline.append(tick);
    pipeline.step(Infinity);
  });
  const { matching, total } = pipeline.verify();
  if (matching !== total) throw new Error(`Crash test failed: ${matching} of ${total} candles match`);
  return { a: pipeline.reference, b: pipeline.store, total, killedAt: upcoming[KILLED_AT]!.time };
}

function Row({ store, y, split }: { store: CandleStore; y: number; split?: number }) {
  const candles = [...store.candles.values()].sort((p, q) => p.start - q.start);
  const low = Math.min(...candles.map((c) => c.low));
  const high = Math.max(...candles.map((c) => c.high));
  const step = W / candles.length;
  const at = (price: number) => Math.round((y + ROW - 14 - ((price - low) / (high - low)) * (ROW - 40)) * 10) / 10;
  return candles.map((c, i) => {
    const x = Math.round((i + 0.5) * step * 10) / 10;
    const top = at(Math.max(c.open, c.close));
    const height = Math.max(3, Math.round((at(Math.min(c.open, c.close)) - top) * 10) / 10);
    return (
      <g key={c.start} className={c.close >= c.open ? "up" : "down"} data-after={(split !== undefined && c.start + WINDOW > split) || undefined}>
        <path d={`M${x} ${at(c.high)}V${at(c.low)}`} />
        <rect x={Math.round((x - step * 0.3) * 10) / 10} y={top} width={Math.round(step * 6) / 10} height={height} />
      </g>
    );
  });
}

export function CrashProof() {
  const { a, b, total, killedAt } = run();
  const x = (killedAt / (total * WINDOW)) * W;
  return (
    <figure className="proof-figure">
      <svg viewBox={`0 0 ${W} ${ROW * 2 + 44}`} role="img" aria-label={`Two rows of ${total} candles. The first run was left alone and the second was killed at trade ${KILLED_AT}. The rows are identical.`}>
        <text x="0" y="16">Left alone</text>
        <Row store={a} y={18} />
        <text x="0" y={ROW + 50}>Killed at trade {KILLED_AT}</text>
        <Row store={b} y={ROW + 52} split={killedAt} />
        <path className="kill" d={`M${x} ${ROW + 62}V${ROW * 2 + 44}`} />
      </svg>
      <figcaption>
        {TRADES.toLocaleString("en-US")} trades, two runs, {total} of {total} candles identical. Computed when this page was built.
      </figcaption>
    </figure>
  );
}
