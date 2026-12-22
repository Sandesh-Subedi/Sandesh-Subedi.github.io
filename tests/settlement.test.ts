import { expect, it } from "vitest";
import { settle, type Attempt } from "@/lib/settlement";

const base: Attempt = {
  redirectClaims: "COMPLETE",
  signatureValid: true,
  alreadyVerified: false,
  gatewayStatus: "COMPLETE",
  attemptAmount: 100,
  orderTotal: 100,
};

it("pays only when the gateway confirms the right amount", () => {
  expect(settle(base).outcome).toBe("paid");
  expect(settle({ ...base, orderTotal: 120 }).outcome).toBe("failed");
  expect(settle({ ...base, gatewayStatus: "PENDING" }).outcome).toBe("pending");
});

it("ignores what the redirect claims", () => {
  expect(settle({ ...base, signatureValid: false, gatewayStatus: "NOT_FOUND" }).outcome).toBe("failed");
});

it("short-circuits a payment that was already verified", () => {
  expect(settle({ ...base, alreadyVerified: true, gatewayStatus: "NOT_FOUND" }).outcome).toBe("paid");
});
