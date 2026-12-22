"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SYSTEMS, useHeld } from "@/lib/held";
import { SITE } from "@/lib/site";
import { Icon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  ["Work", "/#work"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["About", "/#about"],
  ["Education", "/#education"],
  ["Contact", "/#contact"],
] as const;

/** A bar with a menu on small screens, and a pinned side column on wide ones. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const held = useHeld();
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);

  // Mark the section being read. A thin line across the screen decides which one that is.
  useEffect(() => {
    setSection("");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          setSection((now) => (isIntersecting ? target.id : now === target.id ? "" : now));
        }
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );
    for (const [, href] of NAV) {
      const target = document.getElementById(href.slice(2));
      if (target) observer.observe(target);
    }
    return () => observer.disconnect();
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="site-header">
      <Link href="/" className="mark" onClick={() => setOpen(false)}>
        {SITE.name}
        <span>{SITE.role}</span>
      </Link>
      <nav aria-label="Main" id="site-nav" data-open={open || undefined}>
        <ul>
          {NAV.map(([label, href]) => (
            <li key={href}>
              <Link href={href} aria-current={section === href.slice(2) ? "location" : undefined} onClick={() => setOpen(false)}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="tally">
        <p>{held.length === SYSTEMS.length ? "All three held" : "Try to break these"}</p>
        <ul>
          {SYSTEMS.map((s) => (
            <li key={s.id}>
              <Link href={`/#${s.id}`}>
                <span className="tick" data-held={held.includes(s.id) || undefined} aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8.5l3.2 3.2L13 4.8" />
                  </svg>
                </span>
                {s.name}
                {held.includes(s.id) && <span className="sr-only">, held</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <ul className="rail-social">
        <li>
          <a href={SITE.github} aria-label="GitHub">
            <Icon name="github" />
          </a>
        </li>
        <li>
          <a href={SITE.linkedin} aria-label="LinkedIn">
            <Icon name="linkedin" />
          </a>
        </li>
        <li>
          <a href={`mailto:${SITE.email}`} aria-label="Email">
            <Icon name="mail" />
          </a>
        </li>
      </ul>
      <ThemeToggle />
      <a className="button button-solid button-small" href={SITE.resume} download>
        Resume
      </a>
      <button
        ref={toggle}
        type="button"
        className="menu"
        aria-expanded={open}
        aria-controls="site-nav"
        aria-label="Menu"
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
        </svg>
      </button>
    </header>
  );
}
