import Link from "next/link";
import { SITE } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  ["Work", "/#work"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["About", "/#about"],
  ["Contact", "/#contact"],
] as const;

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="mark" aria-label="Sandesh Subedi, home">
          <svg viewBox="0 0 20 28" width="17" height="24" aria-hidden="true">
            <path d="M9 0h2v6H9zM9 22h2v6H9z" fill="currentColor" />
            <rect x="2" y="6" width="16" height="16" fill="var(--gold)" />
          </svg>
          <span>Sandesh Subedi</span>
        </Link>
        <nav aria-label="Main">
          <ul>
            {NAV.map(([label, href]) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          Designed and built by {SITE.name}. No trackers, no cookies. <a href={SITE.source}>Read the source</a>.
        </p>
        <ul>
          <li>
            <a href={SITE.github}>GitHub</a>
          </li>
          <li>
            <a href={SITE.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`}>Email</a>
          </li>
          <li>
            <a href={SITE.resume} download>
              Resume
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
