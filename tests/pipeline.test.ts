import { describe, expect, it } from "vitest";
import { CandleAggregator } from "@/lib/aggregator";
import { SyntheticFeed, seededRandom } from "@/lib/feed";
import { CrashablePipeline } from "@/lib/pipeline";

const OPTIONS = { interval: 4000, allowedLateness: 600 };
const feed = (seed: number, maxDelay = 500) => new SyntheticFeed(seed, { tradesPerSecond: 10, maxDelay });

describe("CandleAggregator", () => {
  it("picks open and close by event time, not arrival order", () => {
    const agg = new CandleAggregator({ interval: 1000, allowedLateness: 100 });
    agg.add({ id: 1, time: 500, price: 20, size: 1 }, 0);
    agg.add({ id: 0, time: 100, price: 10, size: 2 }, 1);
    agg.add({ id: 2, time: 1200, price: 30, size: 1 }, 2);
    expect(agg.flush()).toEqual([
      { start: 0, open: 10, high: 20, low: 10, close: 20, volume: 3, trades: 2, notional: 40 },
    ]);
  });

  it("never offers an offset past a window that is still open", () => {
    const agg = new CandleAggregator({ interval: 1000, allowedLateness: 0 });
    agg.add({ id: 0, time: 100, price: 1, size: 1 }, 0);
    agg.add({ id: 1, time: 900, price: 1, size: 1 }, 1);
    expect(agg.commitPosition).toBe(0);
    agg.add({ id: 2, time: 1100, price: 1, size: 1 }, 2);
    agg.flush();
    expect(agg.commitPosition).toBe(2);
  });

  it("drops a trade whose window is already closed", () => {
    const agg = new CandleAggregator({ interval: 1000, allowedLateness: 0 });
    agg.add({ id: 0, time: 1500, price: 1, size: 1 }, 0);
    agg.flush();
    expect(agg.add({ id: 1, time: 900, price: 1, size: 1 }, 1)).toBe("late");
  });
});

describe("CrashablePipeline", () => {
  it("does not invent matches: a missing trade is detected", () => {
    const p = new CrashablePipeline(OPTIONS);
    for (const t of feed(1).arrivals(12_000)) p.append(t);
    p.step(Infinity);
    const first = p.store.candles.get(0)!;
    p.store.candles.set(0, { ...first, volume: first.volume - 1 });
    const { matching, total } = p.verify();
    expect(matching).toBe(total - 1);
  });

  it.each([500, 3000])("ends with identical candles across 200 random runs of crashes (delays up to %i ms)", (delay) => {
    for (let seed = 0; seed < 200; seed++) {
      const random = seededRandom(seed + 9000);
      const source = feed(seed, delay);
      const p = new CrashablePipeline(OPTIONS);
      for (let now = 0; now < 40_000; now += 50) {
        for (const t of source.arrivals(now)) p.append(t);
        if (random() < 0.02) p.crash();
        if (p.status === "down" && random() < 0.05) p.restart();
        p.step(1 + Math.floor(random() * 20));
      }
      if (p.status === "down") p.restart();
      p.step(Infinity);
      expect(p.store.candles.size).toBeGreaterThan(5);
      expect([...p.store.candles.keys()]).toEqual([...p.reference.candles.keys()]);
      expect(p.verify().matching).toBe(p.reference.candles.size);
    }
  });
});
