import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>© 2026 {SITE.name}</p>
        <ul>
          <li>
            <a href="#top">Back to top</a>
          </li>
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
            <a href={SITE.source}>Source code</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
