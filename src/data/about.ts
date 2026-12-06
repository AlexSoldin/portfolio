import { sleeps } from "@/data/projects";

export const locations = [
  {
    period: "2023 — Present",
    location: "Amsterdam",
    organization: "Coolset",
    role: "Founding engineer",
    isActive: true,
  },
  {
    period: "2021 — 2022",
    location: "Johannesburg",
    organization: "Isazi Consulting",
    role: "Data scientist turned software engineer",
    isActive: false,
  },
  {
    period: "2017 — 2020",
    location: "Cape Town",
    organization: "University of Cape Town",
    role: "Electrical and computer engineering",
    isActive: false,
  },
  {
    period: "1998 — 2016",
    location: "Johannesburg",
    organization: "King David Linksfield",
    role: "Schooling",
    isActive: false,
  },
] as const;

interface ToolRow {
  label: string;
  items: readonly string[];
  /** A side project the row links to, shown with its icon */
  project?: typeof sleeps;
}

// Tools grouped by where I use them, not by category
export const tools: readonly ToolRow[] = [
  {
    label: "Coolset",
    items: [
      "Python",
      "Django",
      "Celery",
      "PostgreSQL",
      "Docker",
      "Terraform",
      "GitHub Actions",
      "Google Cloud",
      "Sentry",
    ],
  },
  {
    label: "Sleeps",
    items: ["Swift", "TypeScript", "Next.js", "Cloudflare", "RevenueCat"],
    project: sleeps,
  },
  { label: "Every day", items: ["Linear", "Slack", "Claude", "Grok Bot", "n8n"] },
];

export const offTheClock = [
  "Pilates",
  "Squash",
  "Travelling",
  "Cooking and baking",
  "Gaming",
  "Photography",
  "Specialty coffee",
  "Chess",
  "Puzzles",
  "Sudoku",
] as const;
