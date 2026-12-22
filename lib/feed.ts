import type { Tick } from "./aggregator";

/** Small seeded generator (mulberry32), so every visit and every test can replay the same feed. */
export function seededRandom(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Synthetic trades that drift, pull back, and sometimes arrive out of order. */
export class SyntheticFeed {
  private readonly random: () => number;
  private readonly inFlight: { tick: Tick; arrives: number }[] = [];
  private nextTrade = 0;
  private nextId = 0;
  private price: number;

  constructor(
    seed: number,
    private readonly options: { tradesPerSecond: number; maxDelay: number; startPrice?: number },
  ) {
    this.random = seededRandom(seed);
    this.price = options.startPrice ?? 18_000;
  }

  /** Trades that have arrived by `now`, in arrival order. */
  arrivals(now: number): Tick[] {
    const { tradesPerSecond, maxDelay, startPrice = 18_000 } = this.options;
    while (this.nextTrade <= now) {
      const pull = (startPrice - this.price) * 0.004;
      const wave = Math.sin(this.nextTrade / 5200) * 5;
      this.price = Math.round(this.price + pull + wave + (this.random() - 0.5) * 34);
      const delayed = this.random() < 0.15;
      this.inFlight.push({
        tick: { id: this.nextId++, time: this.nextTrade, price: this.price, size: 1 + Math.floor(this.random() * 300) },
        arrives: this.nextTrade + (delayed ? this.random() * maxDelay : 0),
      });
      this.nextTrade += (1000 / tradesPerSecond) * (0.5 + this.random());
    }
    const ready = this.inFlight.filter((f) => f.arrives <= now).sort((a, b) => a.arrives - b.arrives);
    for (const item of ready) this.inFlight.splice(this.inFlight.indexOf(item), 1);
    return ready.map((f) => f.tick);
  }
}
