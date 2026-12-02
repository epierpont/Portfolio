/**
 * Career as a changelog, newest first.
 *
 * `period` is free text so it can say "2021 – present", "TODO", etc.
 * Change `type` controls the little badge: added | changed | migrated | shipped | fixed.
 */
export type ChangeType = "added" | "changed" | "migrated" | "shipped" | "fixed";

export type Change = { type: ChangeType; text: string };

export type Release = {
  version: string;
  title: string;
  org: string;
  location?: string;
  period: string;
  changes: Change[];
  /** Optional link to a case study under /work/[slug]. */
  caseStudy?: string;
};

export const experience: Release[] = [
  {
    version: "v4.0.0",
    title: "Independent web developer (1099)",
    org: "Self-employed",
    location: "Portland, ME → remote",
    period: "TODO – present",
    changes: [
      { type: "added", text: "Next.js, TypeScript, React and Node builds for client sites." },
      {
        type: "shipped",
        text: "SMS-to-CMS invoice intake for Big Sky Property Management: Twilio → Next.js → Sanity.",
      },
      { type: "added", text: "Automation side projects, including a TypeScript trading bot on a paper account." },
    ],
    caseStudy: "big-sky-property-management",
  },
  {
    version: "v3.0.0",
    title: "Web developer, production deployments", // TODO: exact title
    org: "Tampa Bay Times",
    location: "Remote",
    period: "TODO",
    changes: [
      { type: "shipped", text: "Ran weekly production deployments in the Arc XP environment for a major newsroom." },
      { type: "changed", text: "TODO: a second change, e.g. tooling or process you improved." },
    ],
  },
  {
    version: "v2.0.0",
    title: "WordPress developer",
    org: "Swift Communications",
    location: "Remote",
    period: "2014 – 2021", // TODO(verify): from the previous site (09.14 – 06.21)
    changes: [
      { type: "added", text: "Custom WordPress plugins and themes for a network of local media sites." },
      {
        type: "migrated",
        text: "QA lead on moving 15+ media sites to AWS behind CloudFront.",
      },
    ],
    caseStudy: "media-migration-aws",
  },
  {
    version: "v1.1.0",
    title: "Developer", // TODO: exact title
    org: "Sunday River",
    location: "Newry, ME",
    period: "TODO",
    changes: [
      { type: "added", text: "Built and maintained a custom PHP/MySQL CMS for the resort's web team." },
    ],
  },
  {
    version: "v1.0.0",
    title: "Internet marketing specialist",
    org: "Resort Group",
    location: "Steamboat Springs, CO",
    period: "2007 – 2010", // TODO(verify): from the previous site (10.07 – 06.10)
    changes: [
      { type: "added", text: "Built and maintained a separate custom PHP/MySQL CMS for lodging and marketing sites." },
    ],
  },
];
