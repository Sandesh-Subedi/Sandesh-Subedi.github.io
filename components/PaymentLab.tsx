"use client";

import { useState } from "react";
import { settle, type Attempt } from "@/lib/settlement";

const honest: Attempt = {
  redirectClaims: "COMPLETE",
  signatureValid: true,
  alreadyVerified: false,
  gatewayStatus: "COMPLETE",
  attemptAmount: 2400,
  orderTotal: 2400,
};

const SCENARIOS: { label: string; attempt: Attempt }[] = [
  { label: "Pay normally", attempt: honest },
  { label: "Fake the success page", attempt: { ...honest, signatureValid: false, gatewayStatus: "NOT_FOUND" } },
  { label: "Reload the success page", attempt: { ...honest, alreadyVerified: true } },
  { label: "Pay an outdated total", attempt: { ...honest, attemptAmount: 900 } },
  { label: "Leave halfway through", attempt: { ...honest, redirectClaims: "nothing yet", signatureValid: false, gatewayStatus: "PENDING" } },
];

const VERDICT = {
  paid: "Order marked as paid",
  pending: "Order stays pending",
  failed: "Order stays unpaid",
} as const;

export function PaymentLab({ start = 1, onHeld }: { start?: number; onHeld?: () => void }) {
  const [index, setIndex] = useState(start);
  const { attempt } = SCENARIOS[index]!;
  const { outcome, steps } = settle(attempt);
  const choose = (i: number) => {
    setIndex(i);
    if (settle(SCENARIOS[i]!.attempt).outcome === "failed") onHeld?.();
  };
  return (
    <div className="lab">
      <div className="lab-choices" role="group" aria-label="Choose what the customer does">
        {SCENARIOS.map((s, i) => (
          <button type="button" key={s.label} className="choice" aria-pressed={i === index} onClick={() => choose(i)}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="lab-body" aria-live="polite">
        <div>
          <p className="claim">
            The browser says: <strong>{attempt.redirectClaims}</strong>
          </p>
          <ol className="checks">
            {steps.map((s) => (
              <li key={s.check}>
                <span>{s.check}</span> <strong>{s.result}</strong>
              </li>
            ))}
          </ol>
        </div>
        <p className="verdict" data-outcome={outcome}>
          {VERDICT[outcome]}
        </p>
      </div>
    </div>
  );
}
