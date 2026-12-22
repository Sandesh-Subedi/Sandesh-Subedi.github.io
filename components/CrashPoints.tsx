"use client";

import { useState } from "react";

const STEPS = [
  "Close the windows that are due",
  "Publish the candles to Kafka and wait for confirmation",
  "Save candles and checkpoint in one database transaction",
  "Move the Kafka offset forward",
];

const POINTS = [
  {
    after: 0,
    label: "Crash after step 1",
    effect: "The finished candles were only in memory, so they are lost.",
    safe: "The offset never moved past those windows. The next process re-reads the same trades and builds the same candles.",
  },
  {
    after: 1,
    label: "Crash after step 2",
    effect: "The candles were published but not saved, so they get published a second time.",
    safe: "Consumers identify a candle by symbol and minute. The second copy overwrites the first with identical values.",
  },
  {
    after: 2,
    label: "Crash after step 3",
    effect: "The candles are saved, but the offset still points at old trades, so they are read again.",
    safe: "The checkpoint was saved in the same transaction. It marks those windows as closed, and the repeated trades are dropped.",
  },
];

export function CrashPoints() {
  const [index, setIndex] = useState(1);
  const point = POINTS[index]!;
  return (
    <div className="lab">
      <div className="lab-choices" role="group" aria-label="Choose where the process crashes">
        {POINTS.map((p, i) => (
          <button type="button" key={p.label} className="choice" aria-pressed={i === index} onClick={() => setIndex(i)}>
            {p.label}
          </button>
        ))}
      </div>
      <div className="lab-body">
        <ol className="flush">
          {STEPS.map((step, i) => (
            <li key={step} data-state={i <= point.after ? "done" : "lost"} data-crash={i === point.after || undefined}>
              {step}
              <span className="sr-only">{i <= point.after ? " (completed)" : " (never ran)"}</span>
            </li>
          ))}
        </ol>
        <div className="lab-result" aria-live="polite">
          <h3>What goes wrong</h3>
          <p>{point.effect}</p>
          <h3>Why the data is still right</h3>
          <p>{point.safe}</p>
        </div>
      </div>
    </div>
  );
}
