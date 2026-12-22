"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const [section, setSection] = useState("");
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);

  // Mark the section being read. A thin line below the header decides which one that is.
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
      <div className="wrap">
        <Link href="/" className="mark" onClick={() => setOpen(false)}>
          {SITE.name}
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
