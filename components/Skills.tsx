"use client";

import { useState } from "react";
import { SKILLS, type Skill } from "@/lib/content";

export function Skills() {
  const [selected, setSelected] = useState<Skill>(SKILLS[0]!.skills[0]!);
  const siblings = SKILLS.flatMap((g) => g.skills).filter((s) => s.where === selected.where && s !== selected);

  return (
    <div className="skills">
      <div className="skill-groups">
        {SKILLS.map((group) => (
          <div className="skill-group" key={group.name}>
            <h3>{group.name}</h3>
            <div>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <button
                    type="button"
                    className="skill"
                    aria-pressed={skill === selected}
                    data-related={siblings.includes(skill) || undefined}
                    onClick={() => setSelected(skill)}
                  >
                    {skill.name}
                  </button>
                </li>
              ))}
            </ul>
            <p className="also muted">Also: {group.also.join(", ")}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="proof" aria-live="polite">
        <p className="proof-name">{selected.name}</p>
        <p className="proof-used">{selected.used}</p>
        <p>{selected.href ? <a href={selected.href}>{selected.where}</a> : selected.where}</p>
        {siblings.length > 0 && <p className="muted small">Used alongside {siblings.map((s) => s.name).join(", ")}.</p>}
      </div>
    </div>
  );
}
