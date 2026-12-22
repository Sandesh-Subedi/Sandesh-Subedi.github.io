"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SyntheticFeed } from "@/lib/feed";
import { CrashablePipeline } from "@/lib/pipeline";

const WINDOW = 4000;
const OPTIONS = { interval: WINDOW, allowedLateness: 600 };
const FEED = { tradesPerSecond: 9, maxDelay: 500 };
const WARM_UP = 78_000; // enough history to fill a wide screen on arrival
const DOWNTIME = 2600;
const REPLAY_PER_SECOND = 70;

interface Sim {
  pipeline: CrashablePipeline;
  feed: SyntheticFeed;
  now: number;
  downFor: number;
  replayBudget: number;
  replayed: number;
  resumedFrom: number;
  crashes: { from: number; to: number | null }[];
}

type Phase = "running" | "down" | "replaying" | "recovered";

interface Readout {
  phase: Phase;
  trades: number;
  candles: number;
  offset: number;
  matching: number;
  total: number;
  replayed: number;
  resumedFrom: number;
}

function createSim(): Sim {
  const pipeline = new CrashablePipeline(OPTIONS);
  const feed = new SyntheticFeed(20, FEED);
  for (const tick of feed.arrivals(WARM_UP)) pipeline.append(tick);
  pipeline.step(Infinity);
  return { pipeline, feed, now: WARM_UP, downFor: 0, replayBudget: 0, replayed: 0, resumedFrom: 0, crashes: [] };
}

function advance(sim: Sim, dt: number): void {
  const { pipeline } = sim;
  sim.now += dt;
  for (const tick of sim.feed.arrivals(sim.now)) pipeline.append(tick);

  if (pipeline.status === "down") {
    sim.downFor += dt;
    if (sim.downFor >= DOWNTIME) restart(sim);
  } else if (pipeline.status === "replaying") {
    sim.replayBudget += (dt / 1000) * REPLAY_PER_SECOND;
    const whole = Math.floor(sim.replayBudget);
    sim.replayBudget -= whole;
    pipeline.step(whole);
  } else {
    pipeline.step(Infinity);
  }
}

function restart(sim: Sim): void {
  sim.resumedFrom = sim.pipeline.store.offset;
  sim.replayed = sim.pipeline.restart();
  sim.replayBudget = 0;
  const last = sim.crashes.at(-1);
  if (last) last.to = sim.now;
}

function draw(canvas: HTMLCanvasElement, sim: Sim): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const css = getComputedStyle(canvas);
  const color = (name: string) => css.getPropertyValue(name).trim();
  const live = color("--live");
  const ink = color("--ink");
  const rise = color("--accent");
  const fall = color("--muted");
  const muted = color("--muted");
  const line = color("--line");
  const alarm = color("--alarm");

  const windowWidth = Math.max(76, Math.min(128, width / 11));
  const scale = windowWidth / WINDOW;
  const nowX = width * (width < 700 ? 0.82 : 0.9);
  const x = (time: number) => nowX + (time - sim.now) * scale;
  const oldest = sim.now - nowX / scale - WINDOW;

  const { log, store, position } = sim.pipeline;
  let from = log.length;
  let low = Infinity;
  let high = -Infinity;
  while (from > 0 && log[from - 1]!.time > oldest) {
    from -= 1;
    low = Math.min(low, log[from]!.price);
    high = Math.max(high, log[from]!.price);
  }
  const top = 34;
  const bottom = height - 26;
  const range = Math.max(high - low, 1);
  const y = (price: number) => bottom - ((price - low) / range) * (bottom - top);

  // Downtime bands
  for (const crash of sim.crashes) {
    const a = x(crash.from);
    const b = x(crash.to ?? sim.now);
    if (b < 0) continue;
    ctx.fillStyle = alarm;
    ctx.globalAlpha = 0.16;
    ctx.fillRect(a, 0, b - a, height);
    ctx.globalAlpha = 1;
    ctx.fillRect(a, 0, 2, height);
  }

  // Window boundaries
  ctx.fillStyle = line;
  for (let t = Math.ceil(oldest / WINDOW) * WINDOW; x(t) < width; t += WINDOW) ctx.fillRect(x(t), 0, 1, height);

  // Trades
  for (let i = from; i < log.length; i++) {
    const tick = log[i]!;
    const start = Math.floor(tick.time / WINDOW) * WINDOW;
    const px = x(tick.time);
    const py = y(tick.price);
    ctx.beginPath();
    if (store.candles.has(start)) {
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = muted;
      ctx.arc(px, py, 1.6, 0, 7);
      ctx.fill();
    } else if (i < position && sim.pipeline.status !== "down") {
      ctx.globalAlpha = 1;
      ctx.fillStyle = live;
      ctx.arc(px, py, 3.4, 0, 7);
      ctx.fill();
    } else {
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.arc(px, py, 3, 0, 7);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;

  // Candles: filled when the price rose, hollow when it fell
  const body = windowWidth * 0.42;
  for (const candle of store.candles.values()) {
    const cx = x(candle.start + WINDOW / 2);
    if (cx < -windowWidth) continue;
    const rose = candle.close >= candle.open;
    const yTop = y(Math.max(candle.open, candle.close));
    const yBottom = y(Math.min(candle.open, candle.close));
    ctx.fillStyle = rose ? rise : fall;
    ctx.fillRect(cx - 1, y(candle.high), 2, yTop - y(candle.high));
    ctx.fillRect(cx - 1, yBottom, 2, y(candle.low) - yBottom);
    const h = Math.max(yBottom - yTop, 3);
    if (rose) {
      ctx.fillRect(cx - body / 2, yTop, body, h);
    } else {
      ctx.strokeStyle = fall;
      ctx.lineWidth = 2;
      ctx.strokeRect(cx - body / 2 + 1, yTop + 1, body - 2, Math.max(h - 2, 1));
    }
  }

  // Now
  ctx.fillStyle = sim.pipeline.status === "down" ? alarm : live;
  ctx.fillRect(nowX, 0, 2, height);
  ctx.font = `600 13px ${css.fontFamily}`;
  ctx.fillText(sim.pipeline.status === "down" ? "Down" : "Now", nowX + 9, 18);
}

function read(sim: Sim, phase: Phase): Readout {
  const { pipeline } = sim;
  return {
    phase,
    trades: pipeline.log.length,
    candles: pipeline.store.candles.size,
    offset: pipeline.store.offset,
    ...pipeline.verify(),
    replayed: sim.replayed,
    resumedFrom: sim.resumedFrom,
  };
}

const n = (value: number) => value.toLocaleString("en-US");

function message(r: Readout | null): string {
  switch (r?.phase) {
    case "down":
      return "The process is dead and its half-built candle is gone. Trades keep arriving in the log.";
    case "replaying":
      return `A new process is re-reading the log from trade ${n(r.resumedFrom)}, the last safe position.`;
    case "recovered":
      return `Recovered. It re-read ${n(r.replayed)} trades, and all ${n(r.total)} candles match a run that never crashed.`;
    default:
      return "Each dot is a trade. When a window closes, its trades become one candle.";
  }
}

export function CrashDemo({ onHeld }: { onHeld?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<Sim | null>(null);
  const phaseRef = useRef<Phase>("running");
  const [readout, setReadout] = useState<Readout | null>(null);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);

  const refresh = useCallback(() => {
    const sim = simRef.current;
    if (!sim) return;
    const { status } = sim.pipeline;
    if (status !== "running") phaseRef.current = status;
    else if (phaseRef.current !== "running") {
      const { matching, total } = sim.pipeline.verify();
      // Only claim recovery when the comparison really holds.
      phaseRef.current = matching === total ? "recovered" : "running";
    }
    setReadout(read(sim, phaseRef.current));
  }, []);

  useEffect(() => {
    simRef.current ??= createSim();
    if (canvasRef.current) draw(canvasRef.current, simRef.current);
    refresh();
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setReduced(query.matches);
      if (query.matches) setPlaying(false);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [refresh]);

  // Redraw on resize and theme change, including while paused.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const redraw = () => simRef.current && draw(canvas, simRef.current);
    const resize = new ResizeObserver(redraw);
    resize.observe(canvas);
    const theme = new MutationObserver(redraw);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    void document.fonts.ready.then(redraw);
    return () => {
      resize.disconnect();
      theme.disconnect();
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!playing || !canvas) return;
    let frame = 0;
    let previous = 0;
    let sinceReadout = 0;
    let visible = false;

    const tick = (time: number) => {
      const sim = simRef.current;
      if (!sim) return;
      const dt = previous ? Math.min(time - previous, 50) : 16;
      previous = time;
      advance(sim, dt);
      draw(canvas, sim);
      sinceReadout += dt;
      if (sinceReadout > 200) {
        sinceReadout = 0;
        refresh();
      }
      frame = requestAnimationFrame(tick);
    };
    // Nothing runs while the chart is off screen. Browsers already stop frames in hidden tabs.
    const observer = new IntersectionObserver(([entry]) => {
      const next = entry?.isIntersecting ?? false;
      if (next === visible) return;
      visible = next;
      cancelAnimationFrame(frame);
      previous = 0;
      if (visible) frame = requestAnimationFrame(tick);
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing, refresh]);

  const crash = () => {
    const sim = simRef.current;
    const canvas = canvasRef.current;
    if (!sim || !canvas || sim.pipeline.status !== "running") return;
    sim.pipeline.crash();
    sim.downFor = 0;
    sim.crashes.push({ from: sim.now, to: null });
    if (reduced && !playing) {
      // Without motion: jump straight to the recovered state.
      while (sim.pipeline.status !== "running") advance(sim, 50);
      phaseRef.current = "replaying";
    } else {
      setPlaying(true);
    }
    draw(canvas, sim);
    refresh();
  };

  const phase = readout?.phase ?? "running";
  useEffect(() => {
    if (phase === "recovered") onHeld?.();
  }, [phase, onHeld]);
  const busy = phase === "down" || phase === "replaying";

  return (
    <div className="demo" role="group" aria-label="TickVane demo" data-phase={phase}>
      <div className="demo-bar">
        <div>
          <p className="demo-status" aria-live="polite">
            {message(readout)}
          </p>
        </div>
        <div className="demo-controls">
          <button type="button" className="button button-alarm" onClick={crash} aria-disabled={busy}>
            {phase === "down" ? "Crashed" : phase === "replaying" ? "Recovering" : phase === "recovered" ? "Crash it again" : "Crash it"}
          </button>
          <button type="button" className="button button-quiet" onClick={() => setPlaying((p) => !p)}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="A scrolling chart. Individual trades appear as dots on the right, and each four-second window turns into a candle once it closes."
      />
      <div className="demo-foot">
        <dl className="demo-figures">
          <div>
            <dt>Trades in the log</dt>
            <dd>{readout ? n(readout.trades) : "–"}</dd>
          </div>
          <div>
            <dt>Safe to resume from</dt>
            <dd>{readout ? n(readout.offset) : "–"}</dd>
          </div>
          <div>
            <dt>Match the uninterrupted run</dt>
            <dd>{readout ? `${n(readout.matching)} of ${n(readout.total)}` : "–"}</dd>
          </div>
        </dl>
        <p className="muted small">
          This is TickVane&apos;s aggregation core, ported to TypeScript. Prices are synthetic, and a window lasts four
          seconds instead of a minute.
        </p>
      </div>
    </div>
  );
}
