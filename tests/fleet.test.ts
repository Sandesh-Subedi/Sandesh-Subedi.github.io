import { describe, expect, it } from "vitest";
import { advance, createFleet, pointAt, setSignal, spoofNextPing, type Fleet } from "@/lib/fleet";
import { EMPTY, press, type Key } from "@/lib/calculator";

const run = (fleet: Fleet, ticks: number) => {
  let f = fleet;
  for (let i = 0; i < ticks; i++) f = advance(f);
  return f;
};
const unit = (fleet: Fleet, name: string) => fleet.trucks.find((t) => t.lane.unit === name)!;

describe("fleet", () => {
  it("marks a silent truck dark, holds its position, then fills the gap", () => {
    let f = setSignal(run(createFleet(), 2), "Unit 102", false);
    const known = unit(f, "Unit 102").known;
    f = run(f, 8);
    expect(unit(f, "Unit 102")).toMatchObject({ status: "dark", known, buffered: 8 });
    f = advance(setSignal(f, "Unit 102", true));
    const t = unit(f, "Unit 102");
    expect(t).toMatchObject({ status: "moving", buffered: 0 });
    expect(t.known).toBe(t.actual);
    expect(t.backfill).toEqual([known, t.actual]);
    expect(f.events[0]?.text).toContain("8 stored pings");
  });

  it("flags an impossible jump and recovers on the next real ping", () => {
    let f = advance(spoofNextPing(createFleet(), "Unit 106"));
    expect(unit(f, "Unit 106").flagged).toBe(true);
    expect(f.events[0]?.kind).toBe("flagged");
    f = advance(f);
    expect(unit(f, "Unit 106")).toMatchObject({ flagged: false, status: "moving" });
    expect(f.events.filter((e) => e.kind === "flagged")).toHaveLength(1);
  });

  it("reports each arrival once", () => {
    let f = createFleet();
    let arrivals = 0;
    for (let i = 0; i < 60; i++) {
      const before = f.events[0]?.id ?? 0;
      f = advance(f);
      arrivals += f.events.filter((e) => e.id > before && e.unit === "Unit 101" && e.kind === "arrived").length;
    }
    expect(arrivals).toBe(1);
  });

  it("places trucks at both ends of their lane", () => {
    const { lane } = createFleet().trucks[0]!;
    expect(pointAt(lane, 0)).toEqual(lane.points[0]);
    const end = pointAt(lane, lane.miles);
    expect(end[0]).toBeCloseTo(lane.points.at(-1)![0], 3);
  });
});

describe("calculator", () => {
  const type = (...keys: Key[]) => keys.reduce(press, EMPTY).display;
  it("does the arithmetic", () => {
    expect(type("7", "×", "6", "=")).toBe("42");
    expect(type("0", ".", "1", "+", "0", ".", "2", "=")).toBe("0.3");
    expect(type("9", "±", "−", "1", "=")).toBe("-10");
    expect(type("1", "2", "DEL", ".", ".", "5")).toBe("1.5");
  });
  it("survives awkward input", () => {
    expect(type("=", "+", "DEL", "±")).toBe("");
    expect(type("5", "÷", "0", "=")).toBe("Can't divide by 0");
    expect(type("5", "÷", "0", "=", "3")).toBe("3");
  });
});
