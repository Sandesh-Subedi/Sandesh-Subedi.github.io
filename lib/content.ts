/** Everything here comes from Sandesh's resumes, their own account, or the projects' source code. */

export interface Job {
  title: string;
  company: string;
  dates: string;
  /** The years, for the step itself. */
  short: string;
  summary: string;
  points: string[];
  tech: string[];
}

/** Latest first. */
export const JOBS: Job[] = [
  {
    title: "Software Engineer",
    company: "Beavercreek Marketing",
    dates: "May 2026 to present",
    short: "2026 to now",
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
    dates: "May 2025 to April 2026",
    short: "2025 to 2026",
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
    dates: "August 2024 to May 2025",
    short: "2024 to 2025",
    summary: "Web and mobile apps that show ranchers live data from their cattle water sources.",
    points: [
      "Integrated APIs for redesigned hardware, keeping data collection reliable and increasing data accuracy by 30%.",
      "Developed and maintained the web and mobile applications ranchers use for remote monitoring.",
    ],
    tech: ["Web and mobile", "API integration", "Real-time data"],
  },
  {
    title: "IT Assistant",
    company: "University of Nebraska",
    dates: "August 2023 to April 2026",
    short: "2023 to 2026",
    summary: "Kept computers, software and networks running for faculty and staff.",
    points: [
      "Set up and deployed over 100 computers with JAMF Pro and PXE boot.",
      "Diagnosed and fixed software, hardware and network problems, reducing downtime.",
      "Handled support requests through a ticketing system, with a 95% user satisfaction rate.",
    ],
    tech: ["JAMF Pro", "PXE boot", "Ticketing systems"],
  },
  {
    title: "Teaching Assistant",
    company: "University of Nebraska-Lincoln",
    dates: "August to December 2023",
    short: "2023",
    summary: "Helped over 50 students make sense of pre-calculus.",
    points: ["Led discussions and detailed review sessions of complex pre-calculus concepts."],
    tech: [],
  },
  {
    title: "Research Assistant",
    company: "Nebraska Center for Research on Children, Youth, Families and Schools",
    dates: "May to August 2023",
    short: "2023",
    summary: "Worked with high school teachers to bring emerging media art into their lessons, reaching over 200 students.",
    points: ["Helped art teams collect data, care for artifacts and keep workshops and classrooms ready for learning."],
    tech: [],
  },
  {
    title: "Selleck Dining Aide",
    company: "UNL Dining Services",
    dates: "August 2022 to February 2023",
    short: "2022 to 2023",
    summary: "Served customers and kept the dining hall running with the rest of the team.",
    points: [
      "Looked after customers in a friendly, professional way.",
      "Worked with teammates to finish tasks efficiently and meet daily goals.",
      "Took on different shifts and responsibilities as they were needed.",
    ],
    tech: [],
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
