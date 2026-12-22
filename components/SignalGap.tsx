import { pointAt } from "@/lib/fleet";
import { BORDERS, LAND, LANES } from "@/lib/map";

const PINGS = 19;
const LOST = [7, 13] as const;

/** One lane, with the pings that arrived late. */
export function SignalGap() {
  const lane = LANES.find((l) => l.unit === "Unit 102")!;
  const pings = Array.from({ length: PINGS }, (_, i) => pointAt(lane, (lane.miles * i) / (PINGS - 1)));
  const xs = lane.points.map((p) => p[0]);
  const ys = lane.points.map((p) => p[1]);
  const width = Math.max(...xs) - Math.min(...xs) + 90;
  const height = width * 0.62;
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2;
  const cy = (Math.max(...ys) + Math.min(...ys)) / 2;
  const end = pings.at(-1)!;
  return (
    <figure className="proof-figure gap-figure">
      <svg viewBox={`${cx - width / 2} ${cy - height / 2} ${width} ${height}`} role="img" aria-label="A truck's route from Dallas to Atlanta. The positions in the middle were sent late, after the signal came back, and complete the route.">
        <path className="land" d={LAND} />
        <path className="borders" d={BORDERS} />
        <path className="lane" d={"M" + lane.points.map((p) => p.join(",")).join("L")} />
        {pings.map(([x, y], i) => (
          <circle key={i} className="ping" data-after={(i >= LOST[0] && i < LOST[1]) || undefined} cx={x.toFixed(1)} cy={y.toFixed(1)} r={2.6} />
        ))}
        <text x={pings[0]![0]} y={pings[0]![1] - 9} textAnchor="middle">{lane.from}</text>
        <text x={end[0]} y={end[1] - 9} textAnchor="middle">{lane.to}</text>
      </svg>
      <figcaption className="key">
        <span>Heard live</span>
        <span data-late>Sent late, after the signal returned</span>
      </figcaption>
    </figure>
  );
}
