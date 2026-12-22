import { describe, expect, it } from "vitest";
import { dotAt, shatter, step } from "@/lib/letters";

const grid = () => Array.from({ length: 400 }, (_, i) => dotAt((i % 40) * 6 + 3, Math.floor(i / 40) * 6 + 3));

describe("the dots in the name", () => {
  it("all return to exactly where they started", () => {
    const dots = grid();
    shatter(dots, { x: 120, y: 30 }, 240);
    step(dots, 16, null);
    expect(dots.filter((d) => d.x !== d.homeX || d.y !== d.homeY).length).toBeGreaterThan(390);
    let home = 0;
    for (let ms = 0; ms < 6000 && home < dots.length; ms += 16) home = step(dots, 16, null);
    expect(home).toBe(dots.length);
    expect(dots.every((d) => d.x === d.homeX && d.y === d.homeY)).toBe(true);
  });

  it("move out of the pointer's way, then settle", () => {
    const dots = grid();
    for (let i = 0; i < 60; i++) step(dots, 16, { x: 120, y: 30, radius: 40 });
    expect(step(dots, 16, { x: 120, y: 30, radius: 40 })).toBeLessThan(dots.length);
    let home = 0;
    for (let i = 0; i < 200; i++) home = step(dots, 16, null);
    expect(home).toBe(dots.length);
  });
});
