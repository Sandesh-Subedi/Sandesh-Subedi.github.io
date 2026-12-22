import { CandleAggregator, type AggregatorOptions, type Candle, type Tick } from "./aggregator";

/** Stands in for TimescaleDB: idempotent candle writes plus one checkpoint. */
export class CandleStore {
  readonly candles = new Map<number, Candle>();
  closedThrough = -Infinity;
  /** The committed log offset. */
  offset = 0;

  commit(candles: Candle[], closedThrough: number, offset: number): void {
    for (const candle of candles) this.candles.set(candle.start, candle);
    this.closedThrough = Math.max(this.closedThrough, closedThrough);
    this.offset = offset;
  }
}

/** One aggregation process. Everything it knows beyond the store dies with it. */
class Worker {
  private readonly aggregator: CandleAggregator;
  /** Next log position to read. */
  position: number;

  constructor(private readonly store: CandleStore, options: AggregatorOptions) {
    this.aggregator = new CandleAggregator(options);
    this.aggregator.restore(store.closedThrough);
    this.position = store.offset;
  }

  consume(log: readonly Tick[], limit: number): void {
    for (let n = 0; n < limit && this.position < log.length; n++) {
      this.aggregator.add(log[this.position]!, this.position);
      this.position += 1;
      const candles = this.aggregator.flush();
      this.store.commit(candles, this.aggregator.closedThrough, this.aggregator.commitPosition ?? this.store.offset);
    }
  }
}

export type PipelineStatus = "running" | "down" | "replaying";

/**
 * Two consumers of one durable log. The reference is never interrupted. The
 * other can be killed at any moment, and has to end up with the same candles.
 */
export class CrashablePipeline {
  readonly log: Tick[] = [];
  readonly store = new CandleStore();
  readonly reference = new CandleStore();
  private readonly referenceWorker: Worker;
  private worker: Worker | null;
  private replayTarget = 0;

  constructor(private readonly options: AggregatorOptions) {
    this.referenceWorker = new Worker(this.reference, options);
    this.worker = new Worker(this.store, options);
  }

  append(tick: Tick): void {
    this.log.push(tick);
    this.referenceWorker.consume(this.log, Infinity);
  }

  /** Reads up to `limit` records. Pass Infinity to catch up fully. */
  step(limit: number): void {
    this.worker?.consume(this.log, limit);
  }

  crash(): void {
    this.worker = null;
  }

  /** Starts a fresh process from the store. Returns how many records it must re-read. */
  restart(): number {
    this.worker = new Worker(this.store, this.options);
    this.replayTarget = this.log.length;
    return this.replayTarget - this.worker.position;
  }

  get status(): PipelineStatus {
    if (!this.worker) return "down";
    return this.worker.position < this.replayTarget ? "replaying" : "running";
  }

  /** Records before this position are in the live process's memory or already stored. */
  get position(): number {
    return this.worker ? this.worker.position : this.store.offset;
  }

  /** Compares every stored candle with the run that was never interrupted. */
  verify(): { matching: number; total: number } {
    let matching = 0;
    for (const [start, candle] of this.store.candles) {
      const expected = this.reference.candles.get(start);
      if (expected && sameCandle(candle, expected)) matching += 1;
    }
    return { matching, total: this.store.candles.size };
  }
}

export function sameCandle(a: Candle, b: Candle): boolean {
  return (Object.keys(a) as (keyof Candle)[]).every((key) => a[key] === b[key]);
}
