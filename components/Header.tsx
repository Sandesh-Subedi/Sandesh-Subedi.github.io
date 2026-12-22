"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  ["About", "/#about"],
  ["Skills", "/#skills"],
  ["Experience", "/#experience"],
  ["Projects", "/#projects"],
  ["Education", "/#education"],
  ["Contact", "/#contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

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
      <div className="wrap">
        <Link href="/" className="mark" onClick={() => setOpen(false)}>
          {SITE.name}
        </Link>
        <nav aria-label="Main" id="site-nav" data-open={open || undefined}>
          <ul>
            {NAV.map(([label, href]) => (
              <li key={href}>
                <Link href={href} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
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
      </div>
    </header>
  );
}
