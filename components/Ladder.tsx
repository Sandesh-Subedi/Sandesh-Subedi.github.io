"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { JOBS } from "@/lib/content";

const STEP_MS = 330;
const steps = JOBS.length;
/** Jobs are listed latest first, so the first one is the top of the ladder. */
const stepOf = (index: number) => steps - 1 - index;
const id = (index: number) => `job-${steps - index}`;

/** A small person made of dots, like the name at the top of the page. */
const PERSON = [
  [12, 4], [12, 11], [12, 16], [12, 21], [7, 12.5], [3.5, 17], [17, 12.5], [20.5, 17], [9, 26], [7, 31], [15, 26], [17, 31],
] as const;

/** Work history as a climb: a staircase on wide screens, a ladder on small ones. */
export function Ladder() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const [all, setAll] = useState(false);
  const [climber, setClimber] = useState(steps - 1);
  const climb = useRef(0);

  // The first time the stairs come into view, the figure climbs from the first job to today's.
  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        let at = 0;
        setClimber(0);
        climb.current = window.setInterval(() => {
          at += 1;
          setClimber(at);
          if (at === steps - 1) window.clearInterval(climb.current);
        }, STEP_MS);
      },
      { threshold: 0.45 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(climb.current);
    };
  }, []);

  const choose = (index: number, button: HTMLElement) => {
    window.clearInterval(climb.current);
    const before = button.getBoundingClientRect().top;
    flushSync(() => {
      setOpen(index);
      setAll(false);
      setClimber(stepOf(index));
    });
    // On the ladder, a longer job closing above would push this one off the screen.
    window.scrollBy({ top: button.getBoundingClientRect().top - before, behavior: "instant" });
  };

  return (
    <>
      <div className="ladder" ref={root} style={{ "--steps": steps, "--at": climber } as CSSProperties}>
        <svg className="climber" viewBox="0 0 24 35" aria-hidden="true">
          {PERSON.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 0 ? 3.6 : 2.1} />
          ))}
        </svg>
        <ol reversed>
          {JOBS.map((job, i) => {
            const shown = all || i === open;
            return (
              <li key={job.title + job.company} style={{ "--step": stepOf(i) } as CSSProperties} data-reached={stepOf(i) <= climber || undefined}>
                <h3>
                  <button type="button" aria-expanded={shown} aria-controls={id(i)} onClick={(event) => choose(i, event.currentTarget)}>
                    {job.title}
                    <span>{job.short}</span>
                  </button>
                </h3>
                <div className="job" id={id(i)} hidden={!shown}>
                  <div>
                    <p className="job-title">{job.title}</p>
                    <p className="job-company">{job.company}</p>
                    <p className="muted">{job.dates}</p>
                  </div>
                  <div>
                    <p className="job-summary">{job.summary}</p>
                    <ul>
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    {job.tech.length > 0 && <p className="muted small">{job.tech.join(", ")}</p>}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <button type="button" className="button button-quiet ladder-all" aria-pressed={all} onClick={() => setAll((a) => !a)}>
        {all ? "Show one job at a time" : "Show every job in full"}
      </button>
    </>
  );
}
