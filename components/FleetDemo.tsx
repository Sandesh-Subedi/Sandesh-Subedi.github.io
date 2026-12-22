"use client";

import { useEffect, useRef, useState } from "react";
import { advance, createFleet, pointAt, setSignal, spoofNextPing, type Truck } from "@/lib/fleet";
import { BORDERS, LAND, type Lane } from "@/lib/map";

const TICK_MS = 1000;

const line = (points: [number, number][]) => "M" + points.map((p) => p.join(",")).join("L");

/** The lane between two distances, as a path. */
function stretch(lane: Lane, from: number, to: number): string {
  const steps = 12;
  return line(Array.from({ length: steps + 1 }, (_, i) => pointAt(lane, from + ((to - from) * i) / steps)));
}

const STATUS = { moving: "On route", dark: "No signal", arrived: "Arrived" } as const;

function describe(truck: Truck): string {
  if (truck.status === "arrived") return `Arrived in ${truck.lane.to}`;
  if (truck.status === "dark") return "Gone dark";
  if (!truck.signal) return "Signal lost";
  return `${Math.round((truck.known / truck.lane.miles) * 100)}% of the way`;
}

export function FleetDemo({ onHeld }: { onHeld?: () => void }) {
  const [fleet, setFleet] = useState(createFleet);
  const [unit, setUnit] = useState("Unit 102");
  const [playing, setPlaying] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const selected = fleet.trucks.find((t) => t.lane.unit === unit)!;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!playing || !element) return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry?.isIntersecting) timer = window.setInterval(() => setFleet(advance), TICK_MS);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [playing]);

  const latest = fleet.events[0];
  const held = fleet.events.some((e) => e.kind === "recovered" || e.kind === "flagged");
  useEffect(() => {
    if (held) onHeld?.();
  }, [held, onHeld]);
  const canAct = selected.status !== "arrived";

  return (
    <div className="fleet" ref={root} data-playing={playing || undefined}>
      <div className="fleet-map">
        <svg viewBox="30 4 900 572" role="img" aria-label="Map of the United States with six trucks moving along freight lanes.">
          <path className="land" d={LAND} />
          <path className="borders" d={BORDERS} />
          {fleet.trucks.map((t) => (
            <path key={t.lane.unit} className="lane" data-selected={t.lane.unit === unit || undefined} d={line(t.lane.points)} />
          ))}
          {fleet.trucks.map(
            (t) => t.backfill && <path key={t.lane.unit} className="backfill" d={stretch(t.lane, t.backfill[0], t.backfill[1])} />,
          )}
          {fleet.trucks.map((t) => {
            const [x, y] = pointAt(t.lane, t.known);
            const end = t.lane.points.at(-1)!;
            return (
              <g key={t.lane.unit}>
                <circle className="fence" cx={end[0]} cy={end[1]} r={9} />
                <g
                  className="truck"
                  data-status={t.flagged ? "flagged" : t.status}
                  data-selected={t.lane.unit === unit || undefined}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  onClick={() => setUnit(t.lane.unit)}
                >
                  <circle className="halo" r={17} />
                  <circle className="dot" r={8} />
                </g>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="fleet-side">
        <div className="units" role="group" aria-label="Choose a truck">
          {fleet.trucks.map((t) => (
            <button type="button" key={t.lane.unit} aria-pressed={t.lane.unit === unit} onClick={() => setUnit(t.lane.unit)}>
              <i data-status={t.flagged ? "flagged" : t.status} aria-hidden="true" />
              <span className="sr-only">{t.lane.unit}, </span>
              {t.lane.from} to {t.lane.to}
              <span className="sr-only">, {STATUS[t.status]}</span>
            </button>
          ))}
        </div>
        <div className="unit-detail">
          <p>
            <strong>{selected.lane.unit}</strong> {describe(selected)}
          </p>
          <div className="demo-buttons">
            <button
              type="button"
              className="button button-solid"
              aria-disabled={!canAct}
              onClick={() => canAct && setFleet((f) => setSignal(f, unit, !selected.signal))}
            >
              {selected.signal ? "Cut its signal" : "Restore signal"}
            </button>
            <button
              type="button"
              className="button button-quiet"
              aria-disabled={!canAct || !selected.signal}
              onClick={() => canAct && selected.signal && setFleet((f) => spoofNextPing(f, unit))}
            >
              Fake its GPS
            </button>
            <button type="button" className="button button-quiet" onClick={() => setPlaying((p) => !p)}>
              {playing ? "Pause" : "Play"}
            </button>
          </div>
        </div>
        <div className="alerts">
          <p className="alerts-title">Alerts</p>
          <p className="sr-only" aria-live="polite">
            {latest && `${latest.unit}: ${latest.text}`}
          </p>
          {fleet.events.length === 0 ? (
            <p className="muted small">Nothing yet. Cut a truck&apos;s signal and wait a few seconds.</p>
          ) : (
            <ol>
              {fleet.events.slice(0, 3).map((e) => (
                <li key={e.id} data-kind={e.kind}>
                  <strong>{e.unit}</strong> {e.text}
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}
