"use client";

import Link from "next/link";
import { useCallback, useState, type ReactNode } from "react";
import { CrashDemo } from "./CrashDemo";
import { FleetDemo } from "./FleetDemo";
import { PaymentLab } from "./PaymentLab";

type Held = { onHeld: () => void };

const CHALLENGES: {
  title: string;
  project: string;
  href: string;
  task: string;
  note?: string;
  demo: (props: Held) => ReactNode;
}[] = [
  {
    title: "Crash a data pipeline",
    project: "TickVane",
    href: "/work/tickvane/",
    task: "Kill the process while trades are still arriving. Every candle has to come out right anyway.",
    demo: ({ onHeld }) => <CrashDemo onHeld={onHeld} />,
  },
  {
    title: "Lose a truck",
    project: "LoadPulse",
    href: "/work/loadpulse/",
    task: "Cut a truck's signal, wait for the alert, then restore it. Or fake its GPS.",
    note: "A simulation of LoadPulse's behavior, with time sped up.",
    demo: ({ onHeld }) => <FleetDemo onHeld={onHeld} />,
  },
  {
    title: "Fake a payment",
    project: "Manakamana Vet Center",
    href: "/work/manakamana-vet-center/",
    task: "Tell the store you paid when you didn't. It checks with the payment gateway before believing you.",
    note: "A simplified copy of the store's payment check. No payment service is contacted.",
    demo: ({ onHeld }) => <PaymentLab start={0} onHeld={onHeld} />,
  },
];

export function Stage() {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState<readonly number[]>([]);
  const current = CHALLENGES[index]!;
  const onHeld = useCallback(() => setHeld((h) => (h.includes(index) ? h : [...h, index])), [index]);
  const done = held.length === CHALLENGES.length;
  const next = CHALLENGES.findIndex((_, i) => !held.includes(i));

  return (
    <div className="stage" data-theme="dark" id="try">
      <div className="stage-head">
        <h2>Try to break my software</h2>
        <div className="stage-score" aria-live="polite">
          {done ? (
            <p>
              You tried all three, and they held. <a href="#contact">Let&apos;s talk</a>
            </p>
          ) : held.includes(index) ? (
            <p>
              It held.{" "}
              <button type="button" onClick={() => setIndex(next)}>
                Next: {CHALLENGES[next]!.title.toLowerCase()}
              </button>
            </p>
          ) : (
            <p>
              {held.length} of {CHALLENGES.length} tried
            </p>
          )}
        </div>
      </div>
      <div className="stage-tabs" role="group" aria-label="Choose a system to break">
        {CHALLENGES.map((c, i) => (
          <button type="button" key={c.project} aria-pressed={i === index} onClick={() => setIndex(i)}>
            <span className="stage-mark" data-held={held.includes(i) || undefined} aria-hidden="true">
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8.5l3.2 3.2L13 4.8" />
              </svg>
            </span>
            <span>
              <strong>{c.title}</strong>
              <span className="stage-project">{c.project}</span>
            </span>
            {held.includes(i) && <span className="sr-only">, tried</span>}
          </button>
        ))}
      </div>
      <p className="stage-task">{current.task}</p>
      <div className="stage-body" key={current.project}>
        {current.demo({ onHeld })}
      </div>
      <div className="stage-foot">
        <p className="muted small">{current.note}</p>
        <Link className="more" href={current.href}>
          How {current.project} works
        </Link>
      </div>
    </div>
  );
}
