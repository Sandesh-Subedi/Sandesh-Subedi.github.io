/**
 * The decision at the centre of the Manakamana checkout, reduced to a pure
 * function. The original (verifyAndSettle) also persists the result.
 */
export type GatewayStatus = "COMPLETE" | "PENDING" | "NOT_FOUND";
export type Outcome = "paid" | "pending" | "failed";

export interface Attempt {
  /** What the browser's redirect claims. Shown to the visitor, never trusted. */
  redirectClaims: string;
  signatureValid: boolean;
  alreadyVerified: boolean;
  /** What the gateway says when the server asks it directly. */
  gatewayStatus: GatewayStatus;
  attemptAmount: number;
  orderTotal: number;
}

export interface Settlement {
  outcome: Outcome;
  steps: { check: string; result: string }[];
}

export function settle(a: Attempt): Settlement {
  const steps: Settlement["steps"] = [
    {
      check: "Is the redirect signed by the gateway?",
      result: a.signatureValid ? "Yes. Still not treated as proof of payment." : "No. The payload is ignored.",
    },
  ];

  if (a.alreadyVerified) {
    steps.push({ check: "Was this payment already verified?", result: "Yes. Stop here and change nothing." });
    return { outcome: "paid", steps };
  }
  steps.push({ check: "Was this payment already verified?", result: "No. Ask the gateway, server to server." });
  steps.push({ check: "What does the gateway say?", result: a.gatewayStatus });

  if (a.gatewayStatus === "PENDING") return { outcome: "pending", steps };
  if (a.gatewayStatus !== "COMPLETE") return { outcome: "failed", steps };

  const matches = a.attemptAmount === a.orderTotal;
  steps.push({
    check: "Does the amount match the order's current total?",
    result: matches ? "Yes." : `No. Paid Rs ${a.attemptAmount}, but the order is Rs ${a.orderTotal}.`,
  });
  return { outcome: matches ? "paid" : "failed", steps };
}
