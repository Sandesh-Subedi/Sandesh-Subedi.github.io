const STAGES = [
  ["Ingestion", "Reads trades from the exchange feed and checks them"],
  ["Kafka", "Keeps every trade in order, so it can be read again"],
  ["Aggregation", "Builds one-minute candles in memory"],
  ["TimescaleDB", "Stores candles and a checkpoint together"],
  ["Gateway", "Sends live candles to each signed-in browser"],
] as const;

export function PipelineDiagram() {
  return (
    <ol className="pipeline" aria-label="How a trade travels through TickVane">
      {STAGES.map(([name, role]) => (
        <li key={name}>
          <strong>{name}</strong>
          <span>{role}</span>
        </li>
      ))}
    </ol>
  );
}
