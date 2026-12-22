/** Same keys and behaviour as the Java Swing original, without its crash on an empty display. */
export type Key = "C" | "DEL" | "±" | "÷" | "×" | "−" | "+" | "=" | "." | `${number}`;

export interface Calculator {
  display: string;
  stored: number | null;
  operator: "÷" | "×" | "−" | "+" | null;
}

export const EMPTY: Calculator = { display: "", stored: null, operator: null };

const format = (n: number) => (Number.isFinite(n) ? String(Number(n.toPrecision(12))) : "Can't divide by 0");

export function press(state: Calculator, key: Key): Calculator {
  const value = Number(state.display);
  const usable = state.display !== "" && Number.isFinite(value);
  switch (key) {
    case "C":
      return EMPTY;
    case "DEL":
      return { ...state, display: usable ? state.display.slice(0, -1).replace(/^-$/, "") : "" };
    case "±":
      return usable ? { ...state, display: format(-value) } : state;
    case "÷":
    case "×":
    case "−":
    case "+":
      return usable ? { display: "", stored: value, operator: key } : state;
    case "=": {
      if (!usable || state.stored === null || !state.operator) return state;
      const a = state.stored;
      const result = { "+": a + value, "−": a - value, "×": a * value, "÷": a / value }[state.operator];
      return { display: format(result), stored: null, operator: null };
    }
    default: {
      const base = usable || state.display === "." ? state.display : "";
      if (key === "." && base.includes(".")) return state;
      return base.length >= 12 ? state : { ...state, display: base + key };
    }
  }
}
