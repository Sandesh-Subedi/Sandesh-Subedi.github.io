import Link from "next/link";
import { Fragment } from "react";
import { CalculatorDemo } from "@/components/CalculatorDemo";
import { Challenge } from "@/components/Challenge";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icons";
import { InvoiceDemo } from "@/components/InvoiceDemo";
import { NameField } from "@/components/NameField";
import { Skills } from "@/components/Skills";
import { JOBS } from "@/lib/content";
import { LINKS, SITE } from "@/lib/site";

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    jobTitle: "Software Engineer",
    worksFor: { "@type": "Organization", name: "Beavercreek Marketing" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Nebraska-Lincoln" },
    knowsLanguage: ["English", "Hindi", "Nepali"],
    knowsAbout: ["TypeScript", "React", "Next.js", "Node.js", "C#", ".NET", "Apache Kafka", "SQL"],
    sameAs: [SITE.github, SITE.linkedin],
  },
};

const FACTS = [
  ["500+", "active users on the platform I help build"],
  ["40%", "less time spent on manual account management"],
  ["3.8", "GPA in computer science, graduated with Distinction"],
  ["5", "interns mentored through code review"],
] as const;

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />

      <section id="home" className="hero" data-theme="dark">
        <NameField />
        <div className="hero-foot">
          <div>
            <p className="tagline">
              {SITE.tagline.map((part, i) => (
                <Fragment key={part}>
                  <span>
                    {part}
                    {i < SITE.tagline.length - 1 && " •"}
                  </span>{" "}
                </Fragment>
              ))}
            </p>
            <p className="hero-line">I build software that puts itself back together when something breaks.</p>
          </div>
          <div className="actions">
            <a className="button button-solid" href="#work">
              Explore my work
            </a>
            <a className="button button-quiet" href={SITE.resume} download>
              Download resume
            </a>
          </div>
        </div>
      </section>

      <section id="work" className="wrap section" aria-labelledby="work-title">
        <h2 id="work-title">Three systems to try and break</h2>
        <p className="intro">I built each of these to survive a specific kind of failure. Cause it, and see what happens.</p>

        <article className="work" id="tickvane">
          <header>
            <h3>TickVane</h3>
            <p className="work-line">
              Real-time market data. It turns a stream of stock trades into price candles, and gets the same answer even if
              it crashes halfway.
            </p>
            <p className="muted small">Solo project, December 2026. Design, services, dashboard and infrastructure.</p>
          </header>
          <Challenge id="tickvane" task="Kill the process while trades are still arriving. Every candle has to come out right anyway." />
          <footer>
            <p className="muted small">C#, .NET 10, Kafka, TimescaleDB, SignalR, React, TypeScript, Docker</p>
            <div className="work-links">
              <Link className="more" href="/work/tickvane/">
                TickVane case study
              </Link>
              <a className="more" href={LINKS.tickvaneRepo}>
                TickVane code
              </a>
            </div>
          </footer>
        </article>

        <article className="work" id="loadpulse">
          <header>
            <h3>LoadPulse</h3>
            <p className="work-line">
              Live freight tracking. It answers &ldquo;Where is my truck?&rdquo; even when the truck loses signal, sends old
              data late, or reports a place it can&apos;t be.
            </p>
            <p className="muted small">
              Solo project, July 2026. The code is private, and this is a simulation of how it behaves, with time sped up.
            </p>
          </header>
          <Challenge id="loadpulse" task="Cut a truck's signal, wait for the alert, then restore it. Or fake its GPS." />
          <footer>
            <p className="muted small">PHP, Laravel, MySQL, Redis, React, TypeScript, Docker</p>
            <div className="work-links">
              <Link className="more" href="/work/loadpulse/">
                LoadPulse case study
              </Link>
            </div>
          </footer>
        </article>

        <article className="work" id="manakamana">
          <header>
            <h3>Manakamana Vet Center</h3>
            <p className="work-line">
              A live online store for a veterinary and farm supplier in Nepal, with a wholesale portal, two local payment
              gateways and a shop assistant in English and Nepali.
            </p>
            <p className="muted small">Sole developer, August to September 2026. From the database to deployment.</p>
          </header>
          <a className="shot" href={LINKS.manakamana}>
            <img
              src="/manakamana-home.webp"
              alt="Visit the Manakamana Vet Center store. Its home page shows a cow and the words: Everything your farm and animals need, under one trusted roof."
              width={1440}
              height={900}
              loading="lazy"
              decoding="async"
            />
          </a>
          <Challenge id="manakamana" task="Tell the store you paid when you didn't. This is a simplified copy of its payment check, and no payment service is contacted." />
          <footer>
            <p className="muted small">Next.js, TypeScript, Cloudflare Workers, D1, Drizzle ORM, Bootstrap 5</p>
            <div className="work-links">
              <Link className="more" href="/work/manakamana-vet-center/">
                Manakamana case study
              </Link>
              <a className="more" href={LINKS.manakamana}>
                Visit the store
              </a>
            </div>
          </footer>
        </article>

        <h3 id="more-projects" className="more-title">
          Everything else on my GitHub
        </h3>
        <ul className="shelf">
          <li>
            <h4>FarMarT Sales Management</h4>
            <p>An invoicing system built by two people at university. Its linked list keeps itself in order as invoices are added.</p>
            <p className="muted small">Java, MySQL, JDBC. 2023.</p>
            <details>
              <summary>Try the invoice list</summary>
              <InvoiceDemo />
            </details>
          </li>
          <li>
            <h4>Java calculator</h4>
            <p>A desktop calculator written with Java Swing. The web copy here has the same keys.</p>
            <p className="muted small">Java, Swing. 2024.</p>
            <div className="shelf-links">
              <a className="more" href={LINKS.calculatorRepo}>
                Calculator code
              </a>
            </div>
            <details>
              <summary>Try the calculator</summary>
              <CalculatorDemo />
            </details>
          </li>
          <li>
            <h4>Farmart Grocery Store</h4>
            <p>A team capstone with sign-in, product search and a cart. My commits cover the cart page and its navigation.</p>
            <p className="muted small">C#, ASP.NET MVC, SQL Server, NUnit. 2024.</p>
            <div className="shelf-links">
              <a className="more" href={LINKS.farmartRepo}>
                Farmart code
              </a>
            </div>
            <details>
              <summary>See the sign-in page</summary>
              <img
                src="/farmart-login.webp"
                alt="The Farmart sign-in form over a photo of green crop rows at sunset."
                width={1200}
                height={833}
                loading="lazy"
                decoding="async"
              />
            </details>
          </li>
          <li>
            <h4>This website</h4>
            <p>A static site with tests for the logic behind each demo. It replaced my first React portfolio.</p>
            <p className="muted small">Next.js, TypeScript. 2026.</p>
            <div className="shelf-links">
              <a className="more" href={SITE.source}>
                Website code
              </a>
            </div>
          </li>
          <li>
            <h4>GitHub Actions lab</h4>
            <p>A course exercise on continuous integration for a console app.</p>
            <p className="muted small">C#, GitHub Actions. 2024.</p>
            <div className="shelf-links">
              <a className="more" href={LINKS.actionsRepo}>
                Lab code
              </a>
            </div>
          </li>
        </ul>
      </section>

      <section id="experience" className="wrap section" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <ol className="jobs">
          {JOBS.map((job) => (
            <li key={job.title}>
              <div className="job-side">
                <p className="job-company">{job.company}</p>
                <p className="muted">
                  {job.from} to {job.to === "Present" ? "present" : job.to}
                </p>
              </div>
              <div>
                <h3>{job.title}</h3>
                <p className="job-summary">{job.summary}</p>
                <ul>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="muted small">{job.tech.join(", ")}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="skills" className="wrap section" aria-labelledby="skills-title">
          <h2 id="skills-title">Technical expertise</h2>
          <p className="intro">Pick a job or project to light up what went into it, or pick any skill to see how I used it.</p>
          <Skills />
      </section>

      <section id="about" className="wrap section" aria-labelledby="about-title">
          <div className="body">
            <h2 id="about-title">About</h2>
            <p className="lead">
              I studied computer science with a minor in mathematics, and I still work the way the math taught me: say
              exactly what must be true, then check that it is.
            </p>
            <p>
              My first software job was showing ranchers live data from their cattle&apos;s water sources. Since then
              I&apos;ve built scheduling tools and dashboards for a social media platform, launched an online store in
              Nepal, and designed data systems of my own.
            </p>
            <p>
              I like problems where being roughly right isn&apos;t enough. A payment is settled or it isn&apos;t. A trade
              is counted once. Next, I want to go deeper into event-driven systems and AI features that know their limits.
            </p>
          </div>
        <dl className="facts-strip">
          {FACTS.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="education" className="wrap section split" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <div className="body">
          <h3>University of Nebraska-Lincoln</h3>
          <p className="degree">B.S. in Computer Science, minor in Mathematics. May 2026.</p>
          <dl className="details">
            <div>
              <dt>Results</dt>
              <dd>GPA 3.8, graduated with Distinction, Dean&apos;s List</dd>
            </div>
            <div>
              <dt>Scholarships</dt>
              <dd>Global Laureate Scholar, Sylvia &amp; Hans Jeans Scholar, Joel Stebbins Scholar</dd>
            </div>
            <div>
              <dt>Coursework</dt>
              <dd>
                Data structures and algorithms, numerical analysis, deep learning, computer systems, programming languages,
                data modeling, testing and verification
              </dd>
            </div>
            <div>
              <dt>Activities</dt>
              <dd>
                Pi Mu Epsilon, the national mathematics honor society. Treasurer of the UNL Coding Club, 2022 to 2026.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="approach" className="wrap section" aria-labelledby="approach-title">
          <h2 id="approach-title">How I work</h2>
          <div className="principles">
            <article>
              <h3>Plan for the crash</h3>
              <p>
                I list every place a system can fail and what happens next. TickVane has that table in its docs, and a test
                that crashes it partway.
              </p>
            </article>
            <article>
              <h3>Let the server decide</h3>
              <p>
                In the Manakamana store, the browser says what you want. The database says what it costs, and the payment
                gateway says whether you paid.
              </p>
            </article>
            <article>
              <h3>Leave out what you can</h3>
              <p>
                LoadPulse polls every two seconds because that was enough. The live-connection version is written down for
                when it isn&apos;t.
              </p>
            </article>
            <article>
              <h3>Write down why</h3>
              <p>
                Code shows a decision but not the options I rejected. Short decision records let the next person disagree
                with the reasoning.
              </p>
            </article>
          </div>
      </section>

      <section id="beyond" className="wrap section split" aria-labelledby="beyond-title">
        <h2 id="beyond-title">Beyond code</h2>
        <div className="body">
          <p className="lead">
            I&apos;m a member of Initialize, a STEM outreach club, where I build apps with the DevTeam and mentor K-12
            students.
          </p>
          <p>I speak English, Hindi and Nepali. The Manakamana store and its assistant work in two of them.</p>
        </div>
      </section>

      <section id="contact" className="wrap section" aria-labelledby="contact-title">
        <div className="contact">
          <div>
            <h2 id="contact-title">Let&apos;s build something that holds</h2>
            <p className="intro">I&apos;m happy to hear about engineering roles, collaborations or interesting problems.</p>
            <ul className="contact-links">
              <li>
                <a href={`mailto:${SITE.email}`}>
                  <Icon name="mail" /> {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.linkedin}>
                  <Icon name="linkedin" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={SITE.github}>
                  <Icon name="github" /> GitHub
                </a>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
