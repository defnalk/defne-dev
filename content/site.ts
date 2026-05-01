// Single source of truth for editable site content.
// Edit values here and the entire site updates.

export type Section = {
  id: "home" | "about" | "research" | "projects" | "writing" | "contact";
  label: string;
  // Maps section to a normalised stream temperature (deg C) for the HUD.
  streamTempC: number;
};

export const SECTIONS: Section[] = [
  { id: "home",     label: "HOME",     streamTempC: 25  },
  { id: "about",    label: "ABOUT",    streamTempC: 60  },
  { id: "research", label: "RESEARCH", streamTempC: 145 },
  { id: "projects", label: "PROJECTS", streamTempC: 220 },
  { id: "writing",  label: "WRITING",  streamTempC: 95  },
  { id: "contact",  label: "CONTACT",  streamTempC: 40  },
];

export const SITE = {
  name: "Defne Ertugrul",
  domain: "defne.dev",
  tagline: "Engineer. Builder. Decarbonisation nerd.",
  ogTitle: "Defne Ertugrul — Engineer. Builder. Decarbonisation nerd.",
  ogDescription:
    "Process engineering, ML for catalysis, and small useful tools. Walk through a flowsheet to see what I build.",
  email: "defnertugrul@gmail.com",
  cvUrl: "/cv.pdf",
  portrait: "/portrait.svg",
  socials: {
    linkedin: "https://www.linkedin.com/in/defne-ertugrul/",
    github:   "https://github.com/defnalk",
    youtube:  "https://www.youtube.com/@defnertugrul",
  },
};

export const ABOUT = {
  paragraphs: [
    "I'm a chemical engineering student at Imperial College London. I work on the boring-looking parts of decarbonisation — process design, separations, kinetics — and on the less boring parts, like ML surrogates for electrochemical interfaces and tools that make a flowsheet feel like a video game.",
    "Outside of coursework I build small things end to end: a flowsheet simulator, a separations solver, a few ML side quests, the occasional travel reel. I like work that is rigorous and shippable, and I try to keep both ends of that bar high.",
  ],
};

export type ResearchItem = {
  id: string;
  title: string;
  org: string;
  year: string;
  abstract: string;
  link?: string;
};

export const RESEARCH: ResearchItem[] = [
  {
    id: "surf-2026",
    title: "SURF 2026 — Reactor design for green formaldehyde",
    org: "Imperial College London",
    year: "2026",
    abstract:
      "Designing a low-temperature methanol-to-formaldehyde reactor with on-site renewable H2, benchmarked against the BASF silver process.",
  },
  {
    id: "laidlaw",
    title: "Laidlaw Scholarship — Decarbonisation pathways for cement",
    org: "Imperial College London",
    year: "2025",
    abstract:
      "Techno-economic comparison of post-combustion capture vs calcium looping for a 1 Mtpa clinker plant in Turkey.",
  },
  {
    id: "edl-ml",
    title: "EDL surrogates — ML for ion adsorption at charged interfaces",
    org: "Independent",
    year: "2025–26",
    abstract:
      "Training a small neural surrogate for double-layer occupation at metal/electrolyte interfaces, validated against MD trajectories.",
  },
];

export type Project = {
  id: string;
  name: string;
  brand: string;       // short brand label rendered on the card
  blurb: string;       // one-liner
  href?: string;       // repo or live site
  demoUrl?: string;    // optional video URL for the lightbox (mp4 or YouTube embed)
  accent: "hot" | "warm" | "cool" | "cold";
};

export const PROJECTS: Project[] = [
  {
    id: "watt",
    name: "Watt",
    brand: "WATT",
    blurb: "Tiny CLI that estimates the carbon footprint of any Python script.",
    accent: "warm",
    href: "https://github.com/defnalk/watt",
  },
  {
    id: "rgrid",
    name: "rgrid",
    brand: "rgrid",
    blurb: "Reactor sizing & PFD sketches in the browser. Drag, drop, solve.",
    accent: "hot",
    href: "https://github.com/defnalk/rgrid",
    demoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: "plume",
    name: "Plume",
    brand: "PLUME",
    blurb: "Gaussian dispersion playground for stack emissions.",
    accent: "cool",
    href: "https://github.com/defnalk/plume",
  },
  {
    id: "flux",
    name: "Flux",
    brand: "FLUX",
    blurb: "Heat-exchanger network synthesizer with pinch analysis built in.",
    accent: "cold",
    href: "https://github.com/defnalk/flux",
  },
  {
    id: "footprint",
    name: "Footprint",
    brand: "FOOTPRINT",
    blurb: "LCA-lite: drop in a BoM, get a cradle-to-gate CO2e estimate.",
    accent: "warm",
    href: "https://github.com/defnalk/footprint",
  },
];

// Floating contact buttons.
export const CONTACTS = [
  { id: "email",    label: "Email",    href: "mailto:defnertugrul@gmail.com" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/defne-ertugrul/" },
  { id: "github",   label: "GitHub",   href: "https://github.com/defnalk" },
  { id: "youtube",  label: "YouTube",  href: "https://www.youtube.com/@defnertugrul" },
] as const;
