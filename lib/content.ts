/** Everything here comes from the resume or from the projects' source code. */

export interface Job {
  title: string;
  company: string;
  from: string;
  to: string;
  summary: string;
  points: string[];
  tech: string[];
}

export const JOBS: Job[] = [
  {
    title: "Software Engineer",
    company: "Beavercreek Marketing",
    from: "May 2026",
    to: "Present",
    summary: "Shipping full-stack features for a social media management platform with 500+ active users.",
    points: [
      "Developed REST and GraphQL APIs that automate post scheduling, cutting the time spent on manual account management by 40%.",
      "Build responsive React features used on both desktop and mobile.",
      "Added unit and integration tests across critical features, reducing the production bug rate by 20%.",
    ],
    tech: ["TypeScript", "React", "Node.js", "GraphQL", "REST"],
  },
  {
    title: "Senior Software Engineer Intern",
    company: "Beavercreek Marketing",
    from: "May 2025",
    to: "April 2026",
    summary: "Built dashboards and interface components, and mentored other interns.",
    points: [
      "Mentored 5 interns through code review and pull request feedback, reducing defects by 15%.",
      "Built responsive, cross-browser dashboards on top of REST APIs.",
      "Turned design specs into production components alongside product managers and UX designers.",
    ],
    tech: ["TypeScript", "React", "Bootstrap 5", "REST"],
  },
  {
    title: "Software Development Intern",
    company: "Cattle Kettle",
    from: "Aug 2024",
    to: "May 2025",
    summary: "Web and mobile apps that show ranchers live data from their cattle water sources.",
    points: [
      "Integrated APIs for redesigned hardware, keeping data collection reliable and increasing data accuracy by 30%.",
      "Developed and maintained the web and mobile applications ranchers use for remote monitoring.",
    ],
    tech: ["Web and mobile", "API integration", "Real-time data"],
  },
];

export interface Skill {
  name: string;
  /** Where it was used, and for what. */
  where: string;
  used: string;
  /** Other jobs or projects from PLACES that used it too. */
  alsoIn?: string[];
  href?: string;
}

export interface SkillGroup {
  name: string;
  skills: Skill[];
  also: string[];
}

const TV = { where: "TickVane", href: "/work/tickvane/" };
const LP = { where: "LoadPulse", href: "/work/loadpulse/" };
const MV = { where: "Manakamana Vet Center", href: "/work/manakamana-vet-center/" };
const BC = { where: "Beavercreek Marketing", href: "#experience" };
const FM = { where: "FarMarT", href: "#more-projects" };
const CAP = { where: "Farmart capstone", href: "#more-projects" };

/** Jobs and projects that can light up the skills list. */
export const PLACES = [
  { ...BC, name: BC.where, about: "A social media platform with 500+ active users.", link: "See the job" },
  { ...TV, name: TV.where, about: "Market data that survives a crash.", link: "Read the case study" },
  { ...LP, name: LP.where, about: "Freight tracking for trucks that lose signal.", link: "Read the case study" },
  { ...MV, name: MV.where, about: "A live store for a farm supplier in Nepal.", link: "Read the case study" },
  { ...FM, name: FM.where, about: "An invoicing system built by two people.", link: "Try the invoice list" },
];

export const SKILLS: SkillGroup[] = [
  {
    name: "Programming languages",
    skills: [
      { name: "TypeScript", ...BC, alsoIn: ["TickVane", "LoadPulse", "Manakamana Vet Center"], used: "Daily work on product features and APIs. Also the Manakamana store and this site." },
      { name: "C#", ...TV, used: "Three services: ingestion, aggregation and the gateway." },
      { name: "SQL", ...TV, alsoIn: ["LoadPulse", "Manakamana Vet Center", "FarMarT"], used: "Hypertables, continuous aggregates and idempotent upserts." },
      { name: "PHP", ...LP, used: "The full tracking backend, organised around a small domain layer." },
      { name: "Java", ...FM, used: "An invoicing system with its own sorted linked list. Also a desktop calculator." },
    ],
    also: ["JavaScript", "Python", "C"],
  },
  {
    name: "Frontend development",
    skills: [
      { name: "React", ...BC, alsoIn: ["TickVane", "LoadPulse", "Manakamana Vet Center"], used: "Production features for desktop and mobile. Also the TickVane and LoadPulse dashboards." },
      { name: "Next.js", ...MV, used: "Storefront, wholesale portal and admin pages, rendered on Cloudflare Workers." },
      { name: "Bootstrap 5", ...BC, alsoIn: ["Manakamana Vet Center"], used: "Responsive, cross-browser dashboards during the internship." },
      { name: "HTML/CSS", where: "This site", used: "Every layout here is hand-written CSS, with no component library.", href: "#home" },
      { name: "Razor Pages", ...CAP, used: "The cart page of an ASP.NET grocery store built by a team." },
    ],
    also: ["Angular", "React Router"],
  },
  {
    name: "Backend development",
    skills: [
      { name: "Node.js", ...BC, used: "APIs that automate post scheduling." },
      { name: "GraphQL", ...BC, used: "Used with REST for the scheduling workflows." },
      { name: ".NET", ...TV, used: ".NET 10 services with health checks, telemetry and rate limits." },
      { name: "Laravel", ...LP, used: "Queue workers, scheduled sweeps and domain events for live truck tracking." },
      { name: "SignalR", ...TV, used: "Pushes candles and live prices to the browser over WebSockets." },
      { name: "ASP.NET MVC", ...CAP, used: "Controllers and views for a team grocery store." },
    ],
    also: ["REST APIs", "tRPC"],
  },
  {
    name: "Databases",
    skills: [
      { name: "TimescaleDB", ...TV, used: "One-minute candles in a hypertable, with longer timeframes derived inside the database." },
      { name: "MySQL", ...LP, alsoIn: ["FarMarT"], used: "Append-only location history with a unique index that rejects duplicates." },
      { name: "Redis", ...LP, used: "Holds each truck's latest position, and the queue in front of the workers." },
      { name: "Cloudflare D1", ...MV, used: "The store's only datastore, queried through Drizzle ORM." },
    ],
    also: ["PostgreSQL", "SQL Server", "Supabase"],
  },
  {
    name: "Cloud and DevOps",
    skills: [
      { name: "Docker", ...TV, alsoIn: ["LoadPulse"], used: "One command starts Kafka, the database and every service. LoadPulse works the same way." },
      { name: "GitHub Actions", ...TV, alsoIn: ["LoadPulse"], used: "Builds, tests and security scans on every change. It deploys this site too." },
      { name: "AWS", ...TV, used: "Infrastructure written in Terraform: EKS, MSK, Cognito and CloudFront." },
      { name: "Cloudflare Workers", ...MV, used: "Runs the entire store, including its AI chat assistant." },
    ],
    also: ["Azure DevOps"],
  },
  {
    name: "Software engineering",
    skills: [
      { name: "Event-driven systems", ...TV, alsoIn: ["LoadPulse"], used: "Kafka topics keyed by symbol, so one consumer owns each symbol and needs no locks." },
      { name: "Automated testing", ...BC, alsoIn: ["TickVane", "LoadPulse"], used: "Unit and integration tests across critical features." },
      { name: "Code review", ...BC, used: "Mentored 5 interns through reviews and pull request feedback." },
      { name: "Decision records", ...TV, used: "Short documents that capture the options, the choice and its cost." },
    ],
    also: ["SOLID principles"],
  },
  {
    name: "AI and development tools",
    skills: [
      { name: "Workers AI", ...MV, used: "A bilingual shop assistant with usage caps, moderation and a fallback when the model is down." },
      { name: "AI coding tools", ...BC, used: "Part of the daily routine for writing, testing and debugging code." },
    ],
    also: ["OpenAI API", "Git", "Stripe", "Figma"],
  },
];
