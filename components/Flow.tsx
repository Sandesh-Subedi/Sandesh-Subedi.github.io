/** A left-to-right path through a system. Stacks on small screens. */
export function Flow({ label, steps }: { label: string; steps: readonly (readonly [string, string])[] }) {
  return (
    <ol className="flow" aria-label={label}>
      {steps.map(([name, role]) => (
        <li key={name}>
          <strong>{name}</strong>
          <span>{role}</span>
        </li>
      ))}
    </ol>
  );
}
