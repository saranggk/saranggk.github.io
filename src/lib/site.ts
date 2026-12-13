// All site copy lives here. Source of truth: docs/CONTENT.md (kept local).

export const site = {
  name: "Sarang Kashyap",
  url: "https://saranggk.github.io",
  description:
    "Software engineer focused on agentic solutions for small businesses. Previously at Bank of America and Cisco.",
  links: {
    github: "https://github.com/saranggk",
    linkedin: "https://www.linkedin.com/in/sarang-kashyap",
    email: "kashyapsarang@gmail.com",
  },
} as const;

export type Card = {
  title: string;
  when: string;
  role: string;
  line?: string;
  stack?: string;
  href: string;
};

export const cards = {
  bofa: {
    title: "Bank of America",
    when: "Jun 2025 to Dec 2026",
    role: "Software Engineer",
    line: "Shipped scheduled and recurring wire and ACH payments in Swift, led the bill pay redesign, and ran workshops on building custom agents for GitHub Copilot.",
    stack: "Swift, UIKit, Appium, Java",
    href: "https://www.bankofamerica.com",
  },
  gatech: {
    title: "Georgia Tech",
    when: "Since Aug 2026",
    role: "M.S. Computer Science, AI specialization, online",
    href: "https://www.gatech.edu",
  },
  prism: {
    title: "Prism",
    when: "Sep 2026",
    role: "Project",
    line: "An agentic video research assistant with multimodal search over transcripts and frames.",
    stack: "Next.js, TypeScript, FastAPI, PostgreSQL, pgvector, CLIP",
    href: "https://github.com/saranggk/prism",
  },
  seedrisk: {
    title: "SeedRisk AI",
    when: "Jun to Jul 2026",
    role: "Project",
    line: "Wimbledon upset predictions, backtested on about 723 real matches, with Claude explaining each pick in plain English.",
    stack: "Next.js, TypeScript, Python, FastAPI, Claude API",
    href: "https://github.com/saranggk/seedrisk-ai",
  },
  tactilecon: {
    title: "TactileCon",
    when: "Jan to Apr 2025",
    role: "Project",
    line: "A mobile app that turns typed text into Braille on a physical sign, with 98% satisfaction in user testing.",
    stack: "React Native, Expo, STM32, Figma",
    href: "https://github.com/saranggk/TactileCon",
  },
  purdue: {
    title: "Purdue University",
    when: "Aug 2021 to May 2025",
    role: "B.S. Computer Engineering",
    href: "https://www.purdue.edu",
  },
  cisco: {
    title: "Cisco",
    when: "May to Aug 2024",
    role: "Software Engineer Intern, Security Business Group",
    line: "Built AWS QuickSight dashboards that made access audits 40% faster, and cut CI/CD deploy time 30% by cleaning up Terraform.",
    stack: "AWS QuickSight, Lambda, Athena, S3, Terraform",
    href: "https://www.cisco.com",
  },
} satisfies Record<string, Card>;

export type CardId = keyof typeof cards;

// A paragraph is plain text with linked names mixed in.
export type Segment = string | { ref: CardId; text: string };

export const about: Segment[][] = [
  [
    "I'm a software engineer, most recently at ",
    { ref: "bofa", text: "Bank of America" },
    ", where I worked on iOS development. Right now I'm focused on agentic solutions for small businesses, where I get to see the direct impact of what I build. I'm also pursuing an online Master's in Computer Science at ",
    { ref: "gatech", text: "Georgia Tech" },
    ", specializing in AI. Recently I built ",
    { ref: "prism", text: "Prism" },
    ", an agentic research assistant that searches inside videos. I've also built ",
    { ref: "seedrisk", text: "SeedRisk AI" },
    ", a Wimbledon upset predictor, and ",
    { ref: "tactilecon", text: "TactileCon" },
    ", a mobile app for visually impaired people. I earned my Bachelor's in Computer Engineering at ",
    { ref: "purdue", text: "Purdue University" },
    ", and while there I interned at ",
    { ref: "cisco", text: "Cisco" },
    " in the Security Business Group (SBG), on the cloud security platform team.",
  ],
  [
    "Outside of work, I enjoy playing tennis, working out, cooking, and building fun passion projects.",
  ],
];
