"use client";

import { useState } from "react";
import { PLACES, SKILLS, type Skill } from "@/lib/content";

type Choice = { skill: Skill } | { place: string };

const ALL = SKILLS.flatMap((g) => g.skills);
const usedIn = (skill: Skill, place: string) => skill.where === place || (skill.alsoIn?.includes(place) ?? false);

export function Skills() {
  const [choice, setChoice] = useState<Choice>({ place: PLACES[0]!.name });
  const place = "place" in choice ? PLACES.find((p) => p.name === choice.place) : undefined;
  const skill = "skill" in choice ? choice.skill : undefined;
  const count = place ? ALL.filter((s) => usedIn(s, place.name)).length : 0;

  return (
    <>
      <div className="places" role="group" aria-label="Show the skills used in a job or project">
        {PLACES.map((p) => (
          <button type="button" key={p.name} className="choice" aria-pressed={p === place} onClick={() => setChoice({ place: p.name })}>
            {p.name}
          </button>
        ))}
      </div>
      <div className="skills">
        <div>
          {SKILLS.map((group) => (
            <div className="skill-group" key={group.name}>
              <h3>{group.name}</h3>
              <div>
                <ul>
                  {group.skills.map((s) => (
                    <li key={s.name}>
                      <button
                        type="button"
                        className="skill"
                        aria-pressed={s === skill}
                        data-lit={(place && usedIn(s, place.name)) || undefined}
                        onClick={() => setChoice({ skill: s })}
                      >
                        {s.name}
                        {place && usedIn(s, place.name) && <span className="sr-only">, used at {place.name}</span>}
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
          {place && (
            <>
              <p className="proof-name">{place.name}</p>
              <p className="proof-used">{place.about}</p>
              <p className="muted">{count} of these skills went into it.</p>
              <p>
                <a href={place.href}>{place.link}</a>
              </p>
            </>
          )}
          {skill && (
            <>
              <p className="proof-name">{skill.name}</p>
              <p className="proof-used">{skill.used}</p>
              <p>{skill.href ? <a href={skill.href}>{skill.where}</a> : skill.where}</p>
            </>
          )}
        </div>
      </div>
    </>
  );
}
