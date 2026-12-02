/**
 * Site-wide settings. Everything a non-developer edit should touch lives here.
 *
 * Values marked `TODO` are placeholders. Values marked `TODO(verify)` were
 * carried over from the previous version of the site and should be confirmed.
 */
export const siteConfig = {
  name: "Eric Pierpont",
  /** Production origin, no trailing slash. Used for canonical URLs, OG, RSS, sitemap. */
  url: "https://ericpierpont.com",
  domain: "ericpierpont.com",

  // TODO: final tagline
  tagline:
    "Full-stack web developer. 20 years shipping CMSs, media platforms, and the glue between them.",

  // TODO: final bio paragraph (shown under the hero)
  bio: "I started on the back end with PHP, Python and SQL, building custom CMSs for resort marketing teams, and moved forward with the web into Node, TypeScript and React. These days I take on contract work: new builds, migrations, and the unglamorous integrations that keep content moving.",

  location: "Portland, Maine",

  availability: {
    /** Flip to false to show the "booked" state instead. */
    available: true,
    availableText: "available for contract",
    unavailableText: "booked through Q1", // TODO: adjust when relevant
  },

  // TODO: real Cal.com booking link
  calUrl: "https://cal.com/TODO",

  // TODO(verify): carried over from the previous site
  email: "info@ericpierpont.com",

  social: {
    github: "https://github.com/epierpont", // TODO(verify)
    linkedin: "https://www.linkedin.com/in/epierpont/", // TODO(verify)
  },

  /** Public source for this site. */
  repoUrl: "https://github.com/epierpont/Portfolio", // TODO(verify) once the repo is public
} as const;

export type SiteConfig = typeof siteConfig;
