import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { CrashDemo } from "@/components/CrashDemo";
import { PipelineDiagram } from "@/components/PipelineDiagram";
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
    image: `${SITE.url}/portrait-960.webp`,
    jobTitle: "Software Engineer",
    worksFor: { "@type": "Organization", name: "Beavercreek Marketing" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "University of Nebraska-Lincoln" },
    knowsLanguage: ["English", "Hindi", "Nepali"],
    knowsAbout: ["TypeScript", "React", "Next.js", "Node.js", "C#", ".NET", "Apache Kafka", "SQL"],
    sameAs: [SITE.github, SITE.linkedin],
  },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />

      <section className="hero wrap">
        <h1>Sandesh Subedi</h1>
        <p className="hero-role">Full-stack product engineer</p>
        <p className="hero-line">I build software that stays correct when things break.</p>
        <div className="hero-side">
          <p>
            I ship features for a social media platform with 500+ active users. The chart below runs the core of my own
            project, TickVane. Go ahead and crash it.
          </p>
          <div className="actions">
            <a className="button button-solid" href="#work">
              Explore my work
            </a>
            <a className="button button-quiet" href={SITE.resume} download>
              Download resume
            </a>
          </div>
          <p className="hero-links">
            <a href={SITE.github}>GitHub</a> <a href={SITE.linkedin}>LinkedIn</a>
          </p>
        </div>
      </section>

      <CrashDemo />

      <section id="work" className="wrap section" aria-labelledby="work-title">
        <h2 id="work-title">Selected work</h2>

        <article className="feature">
          <div className="feature-text">
            <h3>
              <Link href="/work/tickvane/">TickVane</Link>
            </h3>
            <p className="lead">
              A market data platform that turns a live stream of stock trades into price candles, and pushes them to a
              dashboard. Kill it halfway through a candle and the numbers still come out right.
            </p>
            <p className="tech">C#, .NET 10, Kafka, TimescaleDB, SignalR, React, TypeScript, Docker</p>
            <p>
              <Link className="more" href="/work/tickvane/">
                Read the TickVane case study
              </Link>
            </p>
          </div>
          <PipelineDiagram />
        </article>

        <article className="feature feature-flip">
          <div className="feature-text">
            <h3>
              <Link href="/work/manakamana-vet-center/">Manakamana Vet Center</Link>
            </h3>
            <p className="lead">
              An online store for a veterinary and farm supplier in Nepal, with a wholesale portal, two local payment
              gateways and a shop assistant that speaks English and Nepali.
            </p>
            <p className="tech">Next.js, TypeScript, Cloudflare Workers, D1, Drizzle ORM, Bootstrap 5</p>
            <p>
              <Link className="more" href="/work/manakamana-vet-center/">
                Read the Manakamana case study
              </Link>
            </p>
          </div>
          <Link className="shot" href="/work/manakamana-vet-center/" tabIndex={-1} aria-hidden="true">
            <img src="/manakamana-home.webp" alt="" width={1440} height={900} loading="lazy" decoding="async" />
          </Link>
        </article>

        <div id="earlier" className="earlier">
          <h3>Earlier, at university</h3>
          <dl>
            <div>
              <dt>FarMarT Sales Management</dt>
              <dd>
                An invoicing system in Java and MySQL, built by two people. It has its own sorted linked list and talks
                to the database through JDBC. 2023.
              </dd>
            </div>
            <div>
              <dt>
                <a href={LINKS.farmartRepo}>Farmart Grocery Store</a>
              </dt>
              <dd>
                A team capstone in C# and ASP.NET MVC with sign-in, search and a cart. My commits cover the cart page
                and its navigation. 2024.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="experience" className="panel" aria-labelledby="experience-title">
        <div className="wrap section">
          <h2 id="experience-title">From intern to engineer in 21 months</h2>
          <ol className="jobs">
            {JOBS.map((job) => (
              <li key={job.title}>
                <p className="job-dates">
                  {job.from} to {job.to === "Present" ? "now" : job.to}
                </p>
                <div>
                  <h3>
                    {job.title}
                    <span>{job.company}</span>
                  </h3>
                  <p className="lead">{job.summary}</p>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <p className="tech">{job.tech.join(", ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="skills" className="wrap section" aria-labelledby="skills-title">
        <h2 id="skills-title">Skills, and where I used them</h2>
        <p className="intro">Pick one to see what I did with it.</p>
        <Skills />
      </section>

      <section id="approach" className="gold" aria-labelledby="approach-title">
        <div className="wrap section">
          <h2 id="approach-title">How I work</h2>
          <div className="principles">
            <article>
              <h3>Write down the crash points</h3>
              <p>
                Before trusting a pipeline, I list every place it can die and what happens next. TickVane has that table
                in its docs, and a test that crashes it partway and compares the output.
              </p>
            </article>
            <article>
              <h3>The browser asks, the server decides</h3>
              <p>
                In the Manakamana store, the cart cookie says what you want. The database says what it costs, and the
                payment gateway says whether you paid.
              </p>
            </article>
            <article>
              <h3>Leave out what you can</h3>
              <p>
                TickVane&apos;s gateway skips the usual Redis layer because Kafka already does the job. The store runs on
                one database. Fewer parts means fewer failures.
              </p>
            </article>
            <article>
              <h3>Record why, not just what</h3>
              <p>
                Code shows the decision but not the options I rejected. I keep short decision records, so the next person
                can disagree with the reasoning and not guess at it.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="about" className="wrap section about" aria-labelledby="about-title">
        <img
          src="/portrait-960.webp"
          srcSet="/portrait-480.webp 480w, /portrait-960.webp 960w"
          sizes="(min-width: 900px) 38vw, 92vw"
          alt="Sandesh Subedi outdoors in autumn light, wearing glasses and a grey checked blazer."
          width={960}
          height={1200}
          loading="lazy"
          decoding="async"
        />
        <div>
          <h2 id="about-title">The math is still in there</h2>
          <p className="lead">
            I studied computer science with a minor in mathematics. What stayed with me from the math is a habit: say
            exactly what must be true, then check that it is.
          </p>
          <p>
            That habit is why I like problems where being roughly right isn&apos;t enough. A payment is settled or it
            isn&apos;t. A trade is counted once. The interesting part is keeping that true while networks drop, processes
            die and people click twice.
          </p>
          <p>
            My first job in software was showing ranchers what was happening at their cattle&apos;s water sources. Since then I&apos;ve
            built scheduling tools, dashboards and a store. Next I want to go deeper into event-driven systems, and into
            AI features that know their limits.
          </p>

          <h3>Education</h3>
          <dl className="facts">
            <div>
              <dt>University of Nebraska-Lincoln, May 2026</dt>
              <dd>B.S. in Computer Science, minor in Mathematics. GPA 3.8, graduated with Distinction.</dd>
            </div>
            <div>
              <dt>Coursework I still use</dt>
              <dd>
                Data structures and algorithms, numerical analysis, deep learning, computer systems, programming
                languages, data modeling, testing and verification.
              </dd>
            </div>
            <div>
              <dt>Honors</dt>
              <dd>
                Dean&apos;s List, Global Laureate Scholar, Sylvia &amp; Hans Jeans Scholar, Joel Stebbins Scholar, and
                Pi Mu Epsilon, the national mathematics honor society.
              </dd>
            </div>
          </dl>

          <h3>Beyond code</h3>
          <dl className="facts">
            <div>
              <dt>Teaching what I know</dt>
              <dd>
                With Initialize, a STEM outreach club, I build apps with the DevTeam and mentor K-12 students. I was also
                treasurer of the UNL Coding Club for almost four years.
              </dd>
            </div>
            <div>
              <dt>Languages without compilers</dt>
              <dd>English, Hindi and Nepali.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="contact" className="panel" aria-labelledby="contact-title">
        <div className="wrap section contact">
          <div>
            <h2 id="contact-title">Have a hard problem? Tell me about it.</h2>
            <p className="lead">I&apos;m happy to hear about engineering roles, collaborations, or a bug in the demo above.</p>
            <p className="contact-links">
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              <a href={SITE.linkedin}>LinkedIn</a>
              <a href={SITE.github}>GitHub</a>
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
