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
    summary: "Moved from writing features to also raising the standard of everyone else's.",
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
  href?: string;
}

export interface SkillGroup {
  name: string;
  skills: Skill[];
  also: string[];
}

const TV = { where: "TickVane", href: "/work/tickvane/" };
const MV = { where: "Manakamana Vet Center", href: "/work/manakamana-vet-center/" };
const BC = { where: "Beavercreek Marketing", href: "#experience" };
const FM = { where: "FarMarT, university project", href: "#earlier" };
const CAP = { where: "Farmart, team capstone", href: "#earlier" };

export const SKILLS: SkillGroup[] = [
  {
    name: "Languages",
    skills: [
      { name: "TypeScript", ...BC, used: "Daily work: product features and APIs. Also this site, and the whole Manakamana store." },
      { name: "C#", ...TV, used: "Three services: ingestion, aggregation and the gateway." },
      { name: "SQL", ...TV, used: "Hypertables, continuous aggregates and idempotent upserts." },
      { name: "Java", ...FM, used: "An invoicing system with its own sorted linked list, loaded from MySQL through JDBC." },
      { name: "HTML/CSS", where: "This site", used: "Every layout here is hand-written CSS, with no component library.", href: "#top" },
    ],
    also: ["JavaScript", "Python", "C", "PHP"],
  },
  {
    name: "Frontend",
    skills: [
      { name: "React", ...BC, used: "Production features for desktop and mobile. Also the TickVane dashboard." },
      { name: "Next.js", ...MV, used: "Storefront, wholesale portal and admin pages, rendered on Cloudflare Workers." },
      { name: "Bootstrap 5", ...BC, used: "Responsive, cross-browser dashboards during the internship." },
      { name: "Razor Pages", ...CAP, used: "The cart page of an ASP.NET grocery store built by a team." },
    ],
    also: ["Angular", "React Router"],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", ...BC, used: "APIs that automate post scheduling." },
      { name: "GraphQL", ...BC, used: "Used with REST for the scheduling workflows." },
      { name: ".NET", ...TV, used: ".NET 10 services with health checks, telemetry and rate limits." },
      { name: "Kafka", ...TV, used: "Trades are keyed by symbol, so one consumer owns each symbol and needs no locks." },
      { name: "SignalR", ...TV, used: "Pushes candles and coalesced trades to the browser over WebSockets." },
      { name: "ASP.NET MVC", ...CAP, used: "Controllers and views for a team grocery store." },
    ],
    also: ["REST APIs", "tRPC", "Laravel"],
  },
  {
    name: "Data",
    skills: [
      { name: "TimescaleDB", ...TV, used: "One-minute candles in a hypertable, with longer timeframes derived inside the database." },
      { name: "Cloudflare D1", ...MV, used: "The store's only datastore, queried through Drizzle ORM." },
      { name: "MySQL", ...FM, used: "Schema, reporting queries and persistence for invoices." },
    ],
    also: ["PostgreSQL", "SQL Server", "Redis", "Supabase"],
  },
  {
    name: "Cloud and tools",
    skills: [
      { name: "Docker", ...TV, used: "One command starts Kafka, the database and every service." },
      { name: "GitHub Actions", ...TV, used: "Builds, tests and security scans on every change. It deploys this site too." },
      { name: "AWS", ...TV, used: "Infrastructure written in Terraform: EKS, MSK, Cognito and CloudFront." },
      { name: "Cloudflare Workers", ...MV, used: "Runs the entire store, including its AI chat assistant." },
    ],
    also: ["Git", "Azure DevOps", "Stripe", "Figma"],
  },
  {
    name: "AI",
    skills: [
      { name: "Workers AI", ...MV, used: "A bilingual shop assistant with usage caps, moderation and a fallback when the model is unavailable." },
      { name: "AI coding tools", ...BC, used: "Part of the daily routine for writing, testing and debugging code." },
    ],
    also: ["OpenAI API"],
  },
];
