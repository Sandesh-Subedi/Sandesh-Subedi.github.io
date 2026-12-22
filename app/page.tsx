import Link from "next/link";
import { CalculatorDemo } from "@/components/CalculatorDemo";
import { ContactForm } from "@/components/ContactForm";
import { CrashProof } from "@/components/CrashProof";
import { Icon } from "@/components/Icons";
import { InvoiceDemo } from "@/components/InvoiceDemo";
import { SignalGap } from "@/components/SignalGap";
import { Skills } from "@/components/Skills";
import { Stage } from "@/components/Stage";
import { JOBS } from "@/lib/content";
import { LINKS, SITE } from "@/lib/site";

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    image: `${SITE.url}/portrait-960.webp`,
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

      <section id="home" className="hero wrap">
        <div className="hero-text">
          <h1>Sandesh Subedi</h1>
          <p className="hero-line">Full-stack product engineer. I build reliable software, from the database to the screen.</p>
        </div>
        <div className="hero-side">
          <div className="actions">
            <a className="button button-solid" href="#projects">
              Explore my work
            </a>
            <a className="button button-quiet" href={SITE.resume} download>
              Download resume
            </a>
          </div>
          <ul className="socials">
            <li>
              <a href={SITE.github}>
                <Icon name="github" /> GitHub
              </a>
            </li>
            <li>
              <a href={SITE.linkedin}>
                <Icon name="linkedin" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>
                <Icon name="mail" /> Email
              </a>
            </li>
          </ul>
        </div>
        <Stage />
      </section>

      <section id="about" className="wrap section" aria-labelledby="about-title">
        <div className="about">
          <img
            src="/portrait-960.webp"
            srcSet="/portrait-480.webp 480w, /portrait-960.webp 960w"
            sizes="(min-width: 1240px) 450px, (min-width: 720px) 40vw, 92vw"
            alt="Sandesh Subedi outdoors in autumn light, wearing glasses and a grey checked blazer."
            width={960}
            height={1200}
            loading="lazy"
            decoding="async"
          />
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

      <section id="skills" className="tint" aria-labelledby="skills-title">
        <div className="wrap section">
          <h2 id="skills-title">Technical expertise</h2>
          <p className="intro">Pick a job or project to light up what went into it, or pick any skill to see how I used it.</p>
          <Skills />
        </div>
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

      <section id="projects" className="tint" aria-labelledby="projects-title">
        <div className="wrap section">
          <h2 id="projects-title">Featured projects</h2>

          <article className="feature">
            <div className="feature-visual">
              <CrashProof />
            </div>
            <div className="feature-text">
              <h3>TickVane</h3>
              <p className="feature-line">Real-time market data that gives the same answer after a crash.</p>
              <p>
                Trades arrive late and out of order, and processes die. TickVane keeps every trade in a log and saves its
                place together with its results, so a new process can pick up exactly where the last one was safe.
              </p>
              <p className="muted small">C#, .NET 10, Kafka, TimescaleDB, SignalR, React, TypeScript, Docker</p>
              <Link className="more" href="/work/tickvane/">
                TickVane case study
              </Link>
            </div>
          </article>

          <article className="feature feature-flip">
            <div className="feature-visual">
              <SignalGap />
            </div>
            <div className="feature-text">
              <h3>LoadPulse</h3>
              <p className="feature-line">Freight tracking that stays honest when a truck goes silent.</p>
              <p>
                Phones lose signal, then send hours of positions at once. LoadPulse fills in the history without moving the
                truck backwards, and raises an alert when a position can&apos;t be real.
              </p>
              <p className="muted small">PHP, Laravel, MySQL, Redis, React, TypeScript, Docker</p>
              <Link className="more" href="/work/loadpulse/">
                LoadPulse case study
              </Link>
            </div>
          </article>

          <article className="feature">
            <div className="feature-visual">
              <a href={LINKS.manakamana}>
                <img
                  src="/manakamana-home.webp"
                  alt="Visit the Manakamana Vet Center store. Its home page shows a cow and the words: Everything your farm and animals need, under one trusted roof."
                  width={1440}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
            <div className="feature-text">
              <h3>Manakamana Vet Center</h3>
              <p className="feature-line">A live online store for a veterinary and farm supplier in Nepal.</p>
              <p>
                It has a wholesale portal with its own prices, two local payment gateways, and a shop assistant that answers
                in English and Nepali. I built it alone, from the database to deployment.
              </p>
              <p className="muted small">Next.js, TypeScript, Cloudflare Workers, D1, Drizzle ORM, Bootstrap 5</p>
              <Link className="more" href="/work/manakamana-vet-center/">
                Manakamana case study
              </Link>
            </div>
          </article>

          <h3 id="more-projects" className="more-title">
            More projects
          </h3>
          <div className="project-grid">
            <article className="project">
              <header>
                <div>
                  <h4>FarMarT Sales Management</h4>
                  <p>
                    An invoicing system built by two people at university. Its linked list keeps itself in order as invoices
                    are added.
                  </p>
                </div>
              </header>
              <InvoiceDemo />
              <p className="muted small project-tech">Java, MySQL, JDBC. 2023. Sample data.</p>
            </article>
            <article className="project">
              <header>
                <div>
                  <h4>Java calculator</h4>
                  <p>A desktop calculator written with Java Swing. This is a web copy with the same keys.</p>
                </div>
                <a className="more" href={LINKS.calculatorRepo}>
                  Calculator code
                </a>
              </header>
              <CalculatorDemo />
              <p className="muted small project-tech">Java, Swing. 2024.</p>
            </article>
            <article className="project">
              <header>
                <div>
                  <h4>Farmart Grocery Store</h4>
                  <p>
                    A team capstone with sign-in, product search and a cart. My commits cover the cart page and its
                    navigation.
                  </p>
                </div>
                <a className="more" href={LINKS.farmartRepo}>
                  Farmart code
                </a>
              </header>
              <img
                className="project-image"
                src="/farmart-login.webp"
                alt="The Farmart sign-in form over a photo of green crop rows at sunset."
                width={1200}
                height={833}
                loading="lazy"
                decoding="async"
              />
              <p className="muted small project-tech">C#, ASP.NET MVC, SQL Server, NUnit. 2024.</p>
            </article>
            <article className="project">
              <header>
                <div>
                  <h4>Also on GitHub</h4>
                  <p>Smaller things that show how I got here.</p>
                </div>
              </header>
              <ul className="repo-list">
                <li>
                  <a href={SITE.source}>This website</a>
                  <span>Next.js and TypeScript, with tests for the logic behind each demo. It replaced my first React portfolio.</span>
                </li>
                <li>
                  <a href={LINKS.actionsRepo}>GitHub Actions lab</a>
                  <span>A course exercise on continuous integration for a C# console app.</span>
                </li>
                <li>
                  <a href={LINKS.tickvaneRepo}>TickVane source</a>
                  <span>Services, dashboard, infrastructure code, decision records and runbooks.</span>
                </li>
              </ul>
              <p className="project-tech">
                <a className="more" href={SITE.github}>
                  See my GitHub profile
                </a>
              </p>
            </article>
          </div>
        </div>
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

      <section id="approach" className="tint" aria-labelledby="approach-title">
        <div className="wrap section">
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

      <section id="contact" className="tint" aria-labelledby="contact-title">
        <div className="wrap section contact">
          <div>
            <h2 id="contact-title">Let&apos;s talk</h2>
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
