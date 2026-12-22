/**
 * A small freight-tracking simulation showing the behaviour of LoadPulse:
 * trucks that go silent, pings that arrive late, arrivals that need two
 * agreeing pings, and positions that could not be real. Written for this site.
 */
import { LANES, type Lane } from "./map";

export const MINUTES_PER_TICK = 3;
const DARK_AFTER_TICKS = 3;
const FENCE_MILES = 14;
const ARRIVAL_STREAK = 2;
const MAX_MPH = 90;
const REST_TICKS = 6;

export type TruckStatus = "moving" | "dark" | "arrived";

export interface Truck {
  lane: Lane;
  /** Where the truck really is, in miles from its origin. */
  actual: number;
  /** The last position the system has heard. */
  known: number;
  lastHeard: number;
  status: TruckStatus;
  signal: boolean;
  /** Pings stored on the device while it has no signal. */
  buffered: number;
  /** A stretch of road filled in from late pings. */
  backfill: [number, number] | null;
  spoof: boolean;
  flagged: boolean;
  insideStreak: number;
  restingFor: number;
}

export interface FleetEvent {
  id: number;
  unit: string;
  kind: "arrived" | "dark" | "recovered" | "flagged" | "departed";
  text: string;
}

export interface Fleet {
  tick: number;
  trucks: Truck[];
  events: FleetEvent[];
}

const START = [0.86, 0.35, 0.5, 0.2, 0.42, 0.55];

export function createFleet(): Fleet {
  return {
    tick: 0,
    events: [],
    trucks: LANES.map((lane, i) => ({
      lane,
      actual: lane.miles * START[i]!,
      known: lane.miles * START[i]!,
      lastHeard: 0,
      status: "moving",
      signal: true,
      buffered: 0,
      backfill: null,
      spoof: false,
      flagged: false,
      insideStreak: 0,
      restingFor: 0,
    })),
  };
}

const update = (fleet: Fleet, unit: string, change: Partial<Truck>): Fleet => ({
  ...fleet,
  trucks: fleet.trucks.map((t) => (t.lane.unit === unit ? { ...t, ...change } : t)),
});

export const setSignal = (fleet: Fleet, unit: string, signal: boolean) => update(fleet, unit, { signal });
export const spoofNextPing = (fleet: Fleet, unit: string) => update(fleet, unit, { spoof: true });

export function advance(fleet: Fleet): Fleet {
  const tick = fleet.tick + 1;
  const events = [...fleet.events];
  const report = (unit: string, kind: FleetEvent["kind"], text: string) =>
    events.unshift({ id: (events[0]?.id ?? 0) + 1, unit, kind, text });
  const trucks = fleet.trucks.map((truck) => step(truck, tick, report));
  return { tick, trucks, events: events.slice(0, 20) };
}

function step(previous: Truck, tick: number, report: (unit: string, kind: FleetEvent["kind"], text: string) => void): Truck {
  const { lane } = previous;
  const t: Truck = { ...previous, flagged: false };

  if (t.status === "arrived") {
    t.restingFor += 1;
    if (t.restingFor < REST_TICKS) return t;
    report(lane.unit, "departed", `Left ${lane.from} with a new load`);
    return { ...t, actual: 0, known: 0, lastHeard: tick, status: "moving", restingFor: 0, insideStreak: 0, backfill: null };
  }

  t.actual = Math.min(lane.miles, t.actual + (lane.mph * MINUTES_PER_TICK) / 60);

  if (!t.signal) {
    t.buffered += 1;
    if (t.status === "moving" && tick - t.lastHeard >= DARK_AFTER_TICKS) {
      t.status = "dark";
      report(lane.unit, "dark", "Gone dark. Holding its last known position");
    }
    return t;
  }

  if (t.buffered > 0) {
    // Stored pings arrive late, in one batch. They fill in history.
    t.backfill = [t.known, t.actual];
    if (t.status === "dark") {
      t.status = "moving";
      report(lane.unit, "recovered", `Back online. ${t.buffered} stored pings filled the gap`);
    }
    t.buffered = 0;
  }

  if (t.spoof) {
    t.spoof = false;
    const middle = lane.miles / 2;
    const fake = t.actual < middle ? lane.miles * 0.97 : lane.miles * 0.03;
    const mph = Math.abs(fake - t.known) / ((MINUTES_PER_TICK * Math.max(1, tick - t.lastHeard)) / 60);
    if (mph > MAX_MPH) {
      // Flag it for a person to check. The reported position is still shown.
      report(lane.unit, "flagged", `Flagged. That jump would need ${Math.round(mph).toLocaleString("en-US")} mph`);
      return { ...t, known: fake, lastHeard: tick, flagged: true };
    }
  }

  t.known = t.actual;
  t.lastHeard = tick;

  // One ping inside the fence could be GPS jitter. Two in a row is an arrival.
  t.insideStreak = lane.miles - t.known <= FENCE_MILES ? t.insideStreak + 1 : 0;
  if (t.insideStreak >= ARRIVAL_STREAK) {
    t.status = "arrived";
    t.restingFor = 0;
    report(lane.unit, "arrived", `Arrived in ${lane.to}`);
  }
  return t;
}

/** Map coordinates for a distance along a lane. */
export function pointAt(lane: Lane, miles: number): [number, number] {
  const lengths = lane.points.slice(1).map((b, i) => Math.hypot(b[0] - lane.points[i]![0], b[1] - lane.points[i]![1]));
  let left = (Math.max(0, Math.min(miles, lane.miles)) / lane.miles) * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    const length = lengths[i]!;
    const a = lane.points[i]!;
    const b = lane.points[i + 1]!;
    if (left <= length) return [a[0] + ((b[0] - a[0]) * left) / length, a[1] + ((b[1] - a[1]) * left) / length];
    left -= length;
  }
  return lane.points.at(-1)!;
}
