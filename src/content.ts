export const site = {
  name: "Ben Cully",
  role: "Software developer",
  location: "Chicago",
  since: "2007",
  url: "https://bencully.com",
  github: "https://github.com/BenCully",
  githubLabel: "GitHub",
  linkedin: "https://www.linkedin.com/in/benjamin-cully-3bb773147/",
  linkedinLabel: "LinkedIn",
  lede: "I write software in Chicago. I've been making things since 2007.",
  portrait: "/portrait.jpg",
  about: [
    "The projects on this page are the public ones. Most of the software I work on stays in private repositories.",
    "GitHub is the best way to reach me. I'm open to hearing about interesting work.",
  ],
} as const

// Roles are Ben's own record. Keep dates, employers, and tools limited to that record.
export const experience = [
  {
    role: "Software Engineer",
    org: "BidFTA Online Auctions",
    icon: "/icons/companies/bidfta.png",
    employment: "Full-time",
    start: "2025-01",
    end: null,
    place: "United States · Remote",
    summary: null,
    points: [
      "Client-facing team focused on web and mobile applications in TypeScript, React, Next.js, Expo, Java, and Python.",
      "Backend scaffolding of infrastructure with Terraform.",
      "Managing AWS infrastructure.",
    ],
    skills: ["TypeScript", "React", "Next.js", "Expo", "Java", "Python", "Terraform", "AWS"],
  },
  {
    role: "Software Engineer",
    org: "Adaptive Intelligence International",
    icon: "/icons/companies/adaptive.png",
    employment: "Contract",
    start: "2023-10",
    end: "2025-04",
    place: "United States · Remote",
    summary: null,
    points: [
      "Software engineer on internal specialized projects.",
      "Developer and consultant on customer-facing projects.",
      "Managed the cloud provider.",
    ],
    skills: ["AWS", "Back-end development"],
  },
  {
    role: "Full-stack Developer",
    org: "levAR",
    icon: "/icons/companies/levar.png",
    employment: "Full-time",
    start: "2019-09",
    end: "2024-09",
    place: "Greater Chicago Area",
    summary:
      "levAR is a company working in the augmented reality (AR) marketing and deployment field.",
    points: [
      "Designed custom web interfaces with React, Next.js, Node.js, and Go.",
      "Custom Shopify app and integration using GraphQL, Express, and Node.js.",
      "Set up and managed AWS infrastructure.",
      "Wrote custom serverless APIs in Express.",
      "Developed automated CI/CD deployment pipelines.",
      "Set up a custom monitoring dashboard with Datadog.",
      "Experience in static code testing and mitigation processes.",
      "Some experience developing apps in C# and Unity.",
    ],
    skills: [
      "React",
      "Next.js",
      "Node.js",
      "Go",
      "Shopify",
      "GraphQL",
      "Express",
      "AWS",
      "CI/CD",
      "Datadog",
      "C#",
      "Unity",
    ],
  },
  {
    role: "IT Specialist",
    org: "DePaul University College of Computing and Digital Media",
    icon: "/icons/companies/depaul.svg",
    employment: null,
    start: "2018-09",
    end: "2019-09",
    place: "Greater Chicago Area",
    summary:
      "Managed faculty and facility computer systems, built custom software packages, and deployed software remotely to Mac, Linux, and Windows. Re-designed 15-year-old Visual Basic Script code for remote install.",
    points: [],
    skills: ["macOS", "Linux", "Windows", "VBScript"],
  },
  {
    role: "Shop Technician",
    org: "Matrix Design, LLC",
    icon: "/icons/companies/matrix.png",
    employment: null,
    start: "2016-09",
    end: "2017-07",
    place: "United States",
    summary:
      "Built robotic cells that were deployed in automotive factories around the world. Used FANUC, Rockwell Automation, and technical drawings to bring those cells to life.",
    points: [],
    skills: ["FANUC", "Rockwell Automation", "Industrial automation"],
  },
] as const

export const marks = [
  "TypeScript",
  "React",
  "Next.js",
  "Expo",
  "Terraform",
  "AWS",
  "Java",
  "Python",
  "Go",
  "Node.js",
  "GraphQL",
  "Express",
  "Shopify",
  "Datadog",
  "C#",
  "Unity",
  "CI/CD",
  "VBScript",
] as const

export const posts = [
  {
    slug: "first-post",
    title: "First post",
    date: "2026-11-02",
    paragraphs: ["This is my first post. More coming soon."],
  },
] as const

export const projects = [
  {
    name: "Used-Car Flood Watch",
    summary:
      "Which vehicles are likely to hit the used market as auto-loan delinquencies rise, scored from public lender and auction data, with a 12-month price forecast.",
    language: "HTML",
    year: "2026",
    href: "/used-cars",
  },
  {
    name: "Parlay Slate",
    summary:
      "2- and 3-leg moneyline parlays for football, soccer, hockey, basketball, baseball, and Formula 1, priced from FanDuel, DraftKings, BetMGM, and Caesars.",
    language: "TypeScript",
    year: "2026",
    href: "https://parlay.bencully.com",
  },
  {
    name: "Vampire Survivors Evolution Finder",
    summary:
      "Offline search over the evolution chart: weapons, passives, evolved items, and 224 characters, with recipe previews and a zoomable chart.",
    language: "JavaScript",
    year: "2026",
    href: "https://github.com/BenCully/vampire-survivors-ocr-search",
  },
  {
    name: "Discord chatbot",
    summary: "A Discord bot that can target specific usernames.",
    language: "JavaScript",
    year: "2019",
    href: "https://github.com/BenCully/discordchatbot",
  },
  {
    name: "Battleship AI",
    summary: "Battleship, with machine learning.",
    language: "Python",
    year: "2018",
    href: "https://github.com/BenCully/battleshipAI",
  },
] as const

// Header menu, in this order. The work section still lists every project.
export const menuProjects = projects.filter(
  (project) => project.href === "/used-cars" || project.href === "https://parlay.bencully.com",
)
