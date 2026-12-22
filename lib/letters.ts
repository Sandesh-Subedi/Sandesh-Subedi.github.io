/**
 * The dots that spell the name on the home page. They can be thrown apart, and
 * have to end up exactly where they started.
 */
export interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  readonly homeX: number;
  readonly homeY: number;
  /** Milliseconds of free flight left before the dot heads home. */
  loose: number;
}

export interface Pointer {
  x: number;
  y: number;
  radius: number;
}

export const dotAt = (x: number, y: number): Dot => ({ x, y, vx: 0, vy: 0, homeX: x, homeY: y, loose: 0 });

/** Throws every dot away from a point. They come back in reading order. */
export function shatter(dots: readonly Dot[], from: { x: number; y: number }, width: number, random: () => number = Math.random): void {
  for (const dot of dots) {
    const angle = Math.atan2(dot.y - from.y, dot.x - from.x) + (random() - 0.5) * 1.4;
    const speed = 0.08 + random() * 0.5;
    dot.vx = Math.cos(angle) * speed;
    dot.vy = Math.sin(angle) * speed - 0.15;
    dot.loose = 650 + (dot.homeX / width) * 900 + random() * 120;
  }
}

/** Moves every dot one frame. Returns how many are home and at rest. */
export function step(dots: readonly Dot[], dt: number, pointer: Pointer | null): number {
  let home = 0;
  const frames = dt / 16.7;
  for (const dot of dots) {
    if (dot.loose > 0) {
      dot.loose -= dt;
      dot.vy += 0.0009 * dt;
      dot.vx *= 0.985 ** frames;
      dot.x += dot.vx * dt;
      dot.y += dot.vy * dt;
      continue;
    }
    let targetX = dot.homeX;
    let targetY = dot.homeY;
    if (pointer) {
      const dx = dot.homeX - pointer.x;
      const dy = dot.homeY - pointer.y;
      const distance = Math.hypot(dx, dy);
      if (distance < pointer.radius) {
        const push = (pointer.radius - distance) / Math.max(distance, 1);
        targetX += dx * push * 0.7;
        targetY += dy * push * 0.7;
      }
    }
    const ease = 1 - 0.86 ** frames;
    dot.x += (targetX - dot.x) * ease;
    dot.y += (targetY - dot.y) * ease;
    if (targetX === dot.homeX && targetY === dot.homeY && Math.abs(dot.x - dot.homeX) + Math.abs(dot.y - dot.homeY) < 0.3) {
      dot.x = dot.homeX;
      dot.y = dot.homeY;
      dot.vx = dot.vy = 0;
      home += 1;
    }
  }
  return home;
}
