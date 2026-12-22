"use client";

import { useState } from "react";
import { EMPTY, press, type Key } from "@/lib/calculator";

const KEYS: Key[] = ["C", "DEL", "±", "÷", "7", "8", "9", "×", "4", "5", "6", "−", "1", "2", "3", "+", "0", ".", "="];
const NAMES: Partial<Record<Key, string>> = {
  C: "Clear",
  DEL: "Delete last digit",
  "±": "Change sign",
  "÷": "Divide",
  "×": "Multiply",
  "−": "Subtract",
  "+": "Add",
  "=": "Equals",
  ".": "Decimal point",
};

export function CalculatorDemo() {
  const [state, setState] = useState(() => (["1", "2", "×", "1", "2", "="] as Key[]).reduce(press, EMPTY));
  return (
    <div className="calc" role="group" aria-label="Calculator">
      <output aria-live="polite">{state.display || "0"}</output>
      <div>
        {KEYS.map((key) => (
          <button
            type="button"
            key={key}
            aria-label={NAMES[key]}
            data-kind={/\d|\./.test(key) ? "digit" : key === "=" ? "equals" : "action"}
            aria-pressed={state.operator === key ? true : undefined}
            onClick={() => setState((s) => press(s, key))}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
}
