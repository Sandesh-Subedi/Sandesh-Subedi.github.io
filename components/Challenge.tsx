"use client";

import { useCallback } from "react";
import { markHeld, SYSTEMS, useHeld, type SystemId } from "@/lib/held";
import { CrashDemo } from "./CrashDemo";
import { FleetDemo } from "./FleetDemo";
import { PaymentLab } from "./PaymentLab";

/** One system to break, with the instruction above it and the result once it has held. */
export function Challenge({ id, task }: { id: SystemId; task: string }) {
  const held = useHeld();
  const onHeld = useCallback(() => markHeld(id), [id]);
  const next = SYSTEMS.find((s) => !held.includes(s.id));
  return (
    <div className="challenge">
      <p className="challenge-task" data-held={held.includes(id) || undefined} aria-live="polite">
        {!held.includes(id) ? (
          task
        ) : next ? (
          <>
            It held. <a href={`#${next.id}`}>Try to break {next.name}</a>
          </>
        ) : (
          <>
            You tried all three, and they held. <a href="#contact">Let&apos;s talk</a>
          </>
        )}
      </p>
      {id === "tickvane" && <CrashDemo onHeld={onHeld} />}
      {id === "loadpulse" && <FleetDemo onHeld={onHeld} />}
      {id === "manakamana" && <PaymentLab start={0} onHeld={onHeld} />}
    </div>
  );
}
