"use client";

import { useEffect, useRef, useState } from "react";
import { dotAt, shatter, step, type Dot, type Pointer } from "@/lib/letters";

const n = (value: number) => value.toLocaleString("en-US");

/** Reads the heading as the browser laid it out, and returns a dot for each point inside a letter. */
function trace(heading: HTMLElement, panel: DOMRect): { dots: Dot[]; gap: number } {
  const style = getComputedStyle(heading);
  const size = parseFloat(style.fontSize);
  const gap = Math.max(2.4, size / 36);
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(panel.width);
  canvas.height = Math.ceil(panel.height);
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { dots: [], gap };
  ctx.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
  if ("letterSpacing" in ctx) ctx.letterSpacing = style.letterSpacing;
  for (const word of heading.children) {
    const box = word.getBoundingClientRect();
    const text = word.textContent ?? "";
    const m = ctx.measureText(text);
    const baseline = box.top - panel.top + (box.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
    ctx.fillText(text, box.left - panel.left, baseline);
  }
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const dots: Dot[] = [];
  for (let y = gap / 2; y < height; y += gap) {
    for (let x = gap / 2; x < width; x += gap) {
      if (data[(Math.floor(y) * width + Math.floor(x)) * 4 + 3]! > 120) dots.push(dotAt(x, y));
    }
  }
  return { dots, gap };
}

export function NameField() {
  const root = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const breakIt = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const panel = root.current?.closest<HTMLElement>(".hero");
    const canvas = canvasRef.current;
    const h1 = heading.current;
    const ctx = canvas?.getContext("2d");
    if (!panel || !canvas || !h1 || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dots: Dot[] = [];
    let radius = 2;
    let pointer: Pointer | null = null;
    let frame = 0;
    let previous = 0;
    let broken = false;
    let announce = false;
    let stopped = false;

    const draw = () => {
      const { width, height } = canvas;
      const ratio = width / canvas.clientWidth;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const css = getComputedStyle(canvas);
      const paint = (color: string, away: boolean) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        for (const dot of dots) {
          const moved = Math.abs(dot.x - dot.homeX) + Math.abs(dot.y - dot.homeY) > 3;
          if (moved !== away) continue;
          ctx.moveTo(dot.x + radius, dot.y);
          ctx.arc(dot.x, dot.y, radius, 0, 6.3);
        }
        ctx.fill();
      };
      paint(css.getPropertyValue("--ink"), false);
      paint(css.getPropertyValue("--accent"), true);
    };

    const tick = (time: number) => {
      const dt = previous ? Math.min(time - previous, 34) : 16;
      previous = time;
      const home = step(dots, dt, pointer);
      draw();
      if (home === dots.length) {
        frame = 0;
        if (broken && announce) setMessage(`Rebuilt. ${n(home)} of ${n(dots.length)} dots are back in place.`);
        broken = false;
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame || !dots.length) return;
      previous = 0;
      frame = requestAnimationFrame(tick);
    };

    const layout = () => {
      if (stopped) return;
      const box = panel.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(box.width * ratio);
      canvas.height = Math.round(box.height * ratio);
      const traced = trace(h1, box);
      dots = traced.dots;
      radius = traced.gap * 0.44;
      draw();
      setReady(dots.length > 0);
    };

    const smash = (x: number, y: number, tell: boolean) => {
      if (broken || !dots.length) return;
      broken = true;
      announce = tell;
      if (tell) setMessage("Broken. Rebuilding.");
      shatter(dots, { x, y }, canvas.clientWidth);
      if (reduced) {
        while (step(dots, 16, null) < dots.length);
        broken = false;
        draw();
        setMessage(`Broken and rebuilt. ${n(dots.length)} of ${n(dots.length)} dots are back in place.`);
        return;
      }
      wake();
    };
    const centre = () => {
      const a = h1.getBoundingClientRect();
      const b = panel.getBoundingClientRect();
      return [a.left - b.left + a.width * 0.45, a.top - b.top + a.height * 0.5] as const;
    };
    breakIt.current = () => smash(...centre(), true);

    const move = (event: PointerEvent) => {
      if (reduced || event.pointerType !== "mouse") return;
      const box = panel.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top, radius: radius * 26 };
      wake();
    };
    const leave = () => {
      pointer = null;
      wake();
    };
    panel.addEventListener("pointermove", move);
    panel.addEventListener("pointerleave", leave);
    const theme = new MutationObserver(draw);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    const resize = new ResizeObserver(layout);
    let opening = 0;
    void document.fonts.ready.then(() => {
      if (stopped) return;
      resize.observe(panel);
      // Break once on arrival, so visitors see that the name can take it.
      if (!reduced) opening = window.setTimeout(() => smash(...centre(), false), 1100);
    });
    return () => {
      stopped = true;
      window.clearTimeout(opening);
      cancelAnimationFrame(frame);
      panel.removeEventListener("pointermove", move);
      panel.removeEventListener("pointerleave", leave);
      theme.disconnect();
      resize.disconnect();
    };
  }, []);

  return (
    <div ref={root} className="name-field" data-ready={ready || undefined}>
      <h1 ref={heading}>
        <span>Sandesh</span> <span>Subedi</span>
      </h1>
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="name-break">
        <button type="button" className="button button-quiet" onClick={() => breakIt.current()}>
          Break my name
        </button>
        <p aria-live="polite">{message}</p>
      </div>
    </div>
  );
}
