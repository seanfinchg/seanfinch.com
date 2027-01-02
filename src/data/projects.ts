export interface DiagramInfo {
  name: string;
  label: string;
  file: string;
}

/**
 * What the LED on a project's rack unit shows. live: public and running.
 * up: running, but private. wip: still being built. local: runs on my
 * machine, nothing public. done: finished (class projects, mostly).
 */
export type ProjectStatus = "live" | "up" | "wip" | "local" | "done";

/** Which shelf of the rack a project sits on, on the Projects page. */
export type Shelf = "security" | "web" | "coursework";

/**
 * Who a project is for. personal: built because I wanted to (class projects
 * count here too). client: someone came to me, or to my team, for it. Client
 * work has its own page, /client-work; /projects shows only personal work.
 */
export type ProjectKind = "personal" | "client";

export const SHELVES: readonly { id: Shelf; label: string }[] = [
  { id: "security", label: "Security and infrastructure" },
  { id: "web", label: "Web" },
  { id: "coursework", label: "Coursework" },
];

export interface ProjectProps {
  title: string;
  /** URL fragment on /projects, e.g. /projects#electa. */
  slug: string;
  shelf: Shelf;
  kind: ProjectKind;
  /** One line for the rack unit; the description has the detail. */
  summary: string;
  status: ProjectStatus;
  description: string | string[];
  technologies: string[];
  githubLink?: string;
  demoLink?: string;
  dateRange: string;
  featured?: boolean;
  diagrams?: DiagramInfo[];
  /** Said on the spec sheet, e.g. who the client was and what the team was. */
  note?: string;
}

export const projects: ProjectProps[] = [
  {
    title: "Kashmir Living Archive",
    slug: "kashmir-living-archive",
    shelf: "web",
    kind: "client",
    summary:
      "A public digital archive of Kashmir's history for a client: map, timeline and sources.",
    status: "done",
    note: "Northeastern Khoury team project (CS 4535, Kastura Systems), built for a client and handed over in December 2026.",
    description: [
      "A public digital history archive of Kashmir, drawn from the work of Kashmiri scholars and educators: sources, teaching resources, a map and a timeline, with a CMS for editors",
      "Security fixes from QA and review: refused logins that don't reveal who is an admin, an audit log of admin and security events, and a login check before uploads",
      "Emails an admin when their account is locked, and fixes to the upload cleaner that strips identifying metadata from every file before it's stored",
      "Accessibility: keyboard use and screen-reader text for the map, pages that never scroll sideways at large text or 320px wide",
      "CI and Docker images, deploy secrets per environment, and the handover docs: every account, who holds it after handover, and a start-here guide for the next developer",
    ],
    technologies: ["Next.js", "Payload CMS", "TypeScript", "Postgres", "Docker"],
    // TODO(sean): add demoLink "https://kashmir.seanfinch.com/" once it's live.
    dateRange: "Fall 2026",
    featured: true,
  },
  {
    title: "Homelab Infrastructure",
    slug: "homelab",
    shelf: "security",
    kind: "personal",
    summary:
      "TrueNAS and Kubernetes, 15+ services for 10+ users. Wazuh alerts, OpenVAS scans, Tailscale in front.",
    status: "up",
    description: [
      "Built and maintain a home server on TrueNAS and Kubernetes that hosts 15+ services for 10+ users",
      "Wazuh agents log security events and alert on suspicious activity across the lab",
      "OpenVAS scans 15+ services and 15+ endpoints for exposure; remote access goes through Tailscale and Nginx",
    ],
    technologies: [
      "TrueNAS SCALE",
      "RAIDZ1",
      "Proxmox",
      "Kubernetes",
      "Docker",
      "Tailscale",
      "Nginx",
    ],
    dateRange: "June 2022 – Present",
    featured: true,
    diagrams: [
      {
        name: "storage",
        label: "Storage Architecture",
        file: "homelab-storage.drawio",
      },
      {
        name: "networking",
        label: "Network Topology",
        file: "homelab-networking.drawio",
      },
    ],
  },
  {
    title: "Job Search Dashboard",
    slug: "job-search",
    shelf: "web",
    kind: "personal",
    summary:
      "Polls 8 applicant-tracking platforms and tracks 10,000+ open postings from about 1,000 companies.",
    status: "live",
    description: [
      "Built a job-discovery pipeline that polls 8 applicant-tracking platforms (Greenhouse, Lever, Ashby, Workday and more), tracking 10,000+ open postings from ~1,000 companies",
      "Normalizes and de-duplicates postings across sources by content hash, filters them against YAML role profiles, and tags each by level and discipline",
      "Deterministic and free to run: no LLM or paid APIs in the pipeline; results persist in SQLite and refresh daily to a React dashboard",
      "Adding a job board is one adapter file; tests enforce that the engine never hardcodes a platform or seniority level",
    ],
    technologies: ["Python", "SQLite", "React", "TypeScript", "Vite", "Netlify"],
    githubLink: "https://github.com/seanfinchg/jobs.seanfinch.com",
    demoLink: "https://jobs.seanfinch.com/",
    dateRange: "September 2026 – Present",
    featured: true,
  },
  {
    title: "Electa",
    slug: "electa",
    shelf: "web",
    kind: "personal",
    summary:
      "US politics in one place: how to vote, polls, maps, races and results, with an election-night dashboard.",
    status: "live",
    description: [
      "One place for US politics: how and where to vote, polls, electoral maps, races, results and history, pulled from public sources and credited to them",
      "Election-night dashboard with chamber balance bars, a live calls feed, closest races and results depth (counted, remaining, lead size, shifts from past elections)",
      "Typed source adapters validate every feed with Zod; accessible SVG maps of states and all 435 House districts built with d3-geo",
      "Strict neutrality rules in code: no party favored in ordering, color or wording, enforced by tests and review checks",
    ],
    technologies: ["Next.js", "React", "TypeScript", "MUI", "Tailwind CSS", "D3", "Zod"],
    githubLink: "https://github.com/seanfinchg/electa",
    demoLink: "https://electa.seanfinch.com/",
    dateRange: "November 2026 – Present",
    featured: true,
  },
  {
    title: "Cipher Tools",
    slug: "cipher-tools",
    shelf: "security",
    kind: "personal",
    summary: "Caesar, Vigenère, Atbash and ROT13 in the browser. No text is sent anywhere.",
    status: "live",
    description: [
      "Browser tools for four classical ciphers: Caesar, Vigenère, Atbash and ROT13",
      "Caesar has an adjustable shift, updates as you type, and can brute-force all 25 shifts",
      "Options to keep or drop capitalization and punctuation",
      "Everything runs in the browser; no text is sent anywhere",
    ],
    technologies: ["React.js", "TypeScript", "Tailwind CSS"],
    demoLink: "/projects/cipher-tools",
    dateRange: "March 2026 – Present",
    featured: true,
  },
  {
    title: "Port Scanner",
    slug: "port-scanner",
    shelf: "security",
    kind: "personal",
    summary:
      "Concurrent Python port scanner with banner grabbing and JSON output, run against 25+ lab hosts.",
    status: "local",
    description: [
      "Built a concurrent Python port scanner that enumerated 25+ lab hosts, cutting manual port checks from 2+ hours to a few minutes",
      "Added banner grabbing and JSON output to surface exposed services and make results easy to review or extend",
    ],
    technologies: ["Python", "Sockets", "Concurrency", "JSON"],
    dateRange: "2026",
  },
  {
    title: "Attack Surface Mapper",
    slug: "attack-surface-mapper",
    shelf: "security",
    kind: "personal",
    summary:
      "Finds subdomains, live hosts and open ports across a lab target set, with TLS checks.",
    status: "local",
    description: [
      "Built a Go attack-surface mapper that discovered 20+ subdomains, 30+ live hosts, and 100+ open ports across a lab target set",
      "Added concurrent probing, banner grabbing, and TLS checks to flag 10+ exposures across 25+ lab targets and output JSON daily",
    ],
    technologies: ["Go", "Concurrency", "TLS", "JSON"],
    dateRange: "2026",
    featured: true,
  },
  {
    title: "Whenabouts",
    slug: "whenabouts",
    shelf: "web",
    kind: "personal",
    summary: "Shows the local time in every zone at each leg of a business trip.",
    status: "wip",
    description:
      "A web app that takes the itinerary for a business trip across time zones and shows the local time in each zone at every leg, so meetings and flights line up. Work in progress.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS"],
    githubLink: "https://github.com/seanfinchg/whenabouts.seanfinch.com",
    demoLink: "https://whenabouts.seanfinch.com/",
    dateRange: "March 2024 – Present",
  },
  {
    title: "Storefront Website",
    slug: "storefront",
    shelf: "web",
    kind: "personal",
    summary:
      "A storefront for baked goods, with a checkout that handles order tracking and delivery.",
    status: "live",
    description:
      "A storefront for baked goods that works on phones and desktops, with a checkout that handles order tracking and delivery.",
    technologies: ["React.js", "Tailwind", "TypeScript"],
    githubLink: "https://github.com/seanfinchg/finchfamilyfudge.com",
    demoLink: "https://finchfamilyfudge.com/",
    dateRange: "November 2024 – Present",
  },
  {
    title: "Personal Website",
    slug: "personal-website",
    shelf: "web",
    kind: "personal",
    summary: "This site: React and TypeScript, light and dark themes, resized WebP photos.",
    status: "live",
    description:
      "This site. Built with React, TypeScript and Tailwind CSS, with light and dark themes that follow your device or a manual toggle. Photos are served as resized WebP copies and heavier pages load on demand, to keep load times down.",
    technologies: ["React.js", "Tailwind", "TypeScript"],
    githubLink: "https://github.com/seanfinchg/seanfinch.com",
    demoLink: "https://seanfinch.com/",
    dateRange: "March 2024 – Present",
  },
  {
    title: "NUFS File System",
    slug: "nufs",
    shelf: "coursework",
    kind: "personal",
    summary: "An in-memory filesystem on FUSE with 20+ file operations.",
    status: "done",
    description:
      "An in-memory filesystem on the FUSE API that supports 20+ file operations, with separate modules for the bitmap, block allocation and storage.",
    technologies: ["C", "FUSE"],
    dateRange: "December 2024",
  },
  {
    title: "ThreeTrios",
    slug: "threetrios",
    shelf: "coursework",
    kind: "personal",
    summary: "A strategy card game in Java: MVC, a Swing view and JUnit tests.",
    status: "done",
    description:
      "A strategy card game in Java, built as an exercise in object-oriented design: an MVC structure with a Swing view, where abstraction and polymorphism keep new features from touching the core game logic. JUnit unit and integration tests cover the rules.",
    technologies: ["Java", "JUnit", "Swing"],
    dateRange: "December 2024",
  },
  {
    title: "Mini-Shell",
    slug: "mini-shell",
    shelf: "coursework",
    kind: "personal",
    summary: "A Linux shell in C with built-ins, pipes and a tokenizer for quoted strings.",
    status: "done",
    description:
      "A Linux shell in C with built-in commands, pipes, and a tokenizer that handles quoted strings and special characters. It runs programs and connects them with POSIX system calls.",
    technologies: ["C", "Python", "POSIX"],
    dateRange: "October 2024",
  },
  {
    title: "BiblioConnect",
    slug: "biblioconnect",
    shelf: "web",
    kind: "personal",
    summary: "Book recommendations based on what you like, built at PawHacks 2024.",
    status: "wip",
    description:
      "A book recommendation app that suggests books based on what you like. Built with React, Express and SQLite at PawHacks 2024 with Jonathan Ding, Eric Huang and Shishir Pokhrel. Work in progress.",
    technologies: [
      "TypeScript",
      "JavaScript",
      "HTML",
      "React.js",
      "Tailwind CSS",
      "Express.js",
      "SQLite",
    ],
    githubLink: "https://github.com/Biblio-Connect/BiblioConnect",
    demoLink: "https://biblioconnect.seanfinch.com/",
    dateRange: "March 2024",
  },
  {
    title: "FTP Client",
    slug: "ftp-client",
    shelf: "coursework",
    kind: "personal",
    summary: "A basic FTP client that sends files to and fetches files from a server.",
    status: "done",
    description: "A basic FTP client that sends files to and fetches files from a server.",
    technologies: ["Python"],
    dateRange: "January 2024",
  },
  {
    title: "TCP Client",
    slug: "tcp-client",
    shelf: "coursework",
    kind: "personal",
    summary: "A basic TCP client that talks to a server to solve a Worldle-like word game.",
    status: "done",
    description: "A basic TCP client that talks to a server to solve a Worldle-like word game.",
    technologies: ["Python"],
    dateRange: "January 2024",
  },
];

export const personalProjects = projects.filter((p) => p.kind === "personal");
export const clientProjects = projects.filter((p) => p.kind === "client");
