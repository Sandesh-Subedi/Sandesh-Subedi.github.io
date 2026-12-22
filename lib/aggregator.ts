/**
 * TypeScript port of the aggregation core in TickVane (CandleAggregator.cs and
 * CandleAccumulator.cs): event-time tumbling windows with a watermark.
 *
 * Differences from the original: one symbol instead of many, integer cents
 * instead of decimals, and no idle-time extrapolation, because the demo feed
 * never goes quiet.
 */

export interface Tick {
  id: number;
  /** Event time in ms: when the trade happened, not when it arrived. */
  time: number;
  /** Price in cents, so sums stay exact. */
  price: number;
  size: number;
}

export interface Candle {
  start: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  trades: number;
  notional: number;
}

export interface AggregatorOptions {
  interval: number;
  allowedLateness: number;
}

export type Disposition = "accepted" | "late";

class Accumulator {
  private openTime = Infinity;
  private openId = Infinity;
  private closeTime = -Infinity;
  private closeId = -Infinity;
  private readonly candle: Candle;

  constructor(
    start: number,
    /** Lowest log position that fed this window. Decides how far offsets may move. */
    readonly firstPosition: number,
  ) {
    this.candle = { start, open: 0, high: -Infinity, low: Infinity, close: 0, volume: 0, trades: 0, notional: 0 };
  }

  add({ id, time, price, size }: Tick): void {
    const c = this.candle;
    // Open and close follow event time. Trade id breaks ties, so replays agree.
    if (time < this.openTime || (time === this.openTime && id < this.openId)) {
      this.openTime = time;
      this.openId = id;
      c.open = price;
    }
    if (time > this.closeTime || (time === this.closeTime && id > this.closeId)) {
      this.closeTime = time;
      this.closeId = id;
      c.close = price;
    }
    c.high = Math.max(c.high, price);
    c.low = Math.min(c.low, price);
    c.volume += size;
    c.trades += 1;
    c.notional += price * size;
  }

  toCandle(): Candle {
    return { ...this.candle };
  }
}

export class CandleAggregator {
  private readonly open = new Map<number, Accumulator>();
  private maxEventTime = -Infinity;
  private lastPosition = -1;
  private closed = -Infinity;

  constructor(private readonly options: AggregatorOptions) {}

  /** Every window ending at or before this instant has been emitted. */
  get closedThrough(): number {
    return this.closed;
  }

  /** The position to resume from after a crash. Never past a window still open. */
  get commitPosition(): number | null {
    if (this.lastPosition < 0) return null;
    let min = Infinity;
    for (const window of this.open.values()) min = Math.min(min, window.firstPosition);
    return min === Infinity ? this.lastPosition + 1 : min;
  }

  restore(closedThrough: number): void {
    if (this.open.size > 0) throw new Error("Restore must happen before any ticks are added.");
    this.closed = closedThrough;
  }

  add(tick: Tick, position: number): Disposition {
    this.lastPosition = Math.max(this.lastPosition, position);
    const { interval } = this.options;
    const start = Math.floor(tick.time / interval) * interval;
    if (start + interval <= this.closed) return "late";

    let window = this.open.get(start);
    if (!window) {
      window = new Accumulator(start, position);
      this.open.set(start, window);
    }
    window.add(tick);
    this.maxEventTime = Math.max(this.maxEventTime, tick.time);
    return "accepted";
  }

  /** Emits every window the watermark has passed, oldest first. */
  flush(): Candle[] {
    const { interval, allowedLateness } = this.options;
    const watermark = this.maxEventTime - allowedLateness;
    if (watermark === -Infinity) return [];

    const due = [...this.open.keys()].filter((start) => start + interval <= watermark).sort((a, b) => a - b);
    const candles = due.map((start) => {
      const candle = this.open.get(start)!.toCandle();
      this.open.delete(start);
      return candle;
    });
    this.closed = Math.max(this.closed, Math.floor(watermark / interval) * interval);
    return candles;
  }
}
