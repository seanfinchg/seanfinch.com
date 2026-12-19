export interface DiagramInfo {
  name: string;
  label: string;
  file: string;
}

export interface ProjectProps {
  title: string;
  description: string | string[];
  technologies: string[];
  githubLink?: string;
  demoLink?: string;
  dateRange: string;
  featured?: boolean;
  diagrams?: DiagramInfo[];
}

export const projects: ProjectProps[] = [
  {
    title: "Job Search Dashboard",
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
  },
  {
    title: "Electa",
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
  },
  {
    title: "Cipher Tools",
    description: [
      "Interactive web-based cryptography tools for encoding, decoding, and analyzing classical ciphers",
      "Features Caesar cipher with customizable shift values, brute-force decryption, and real-time encoding/decoding",
      "Includes options to preserve capitalization and punctuation for flexible text transformation",
      "All encryption happens locally in the browser, ensuring complete privacy with no external data transmission",
    ],
    technologies: ["React.js", "TypeScript", "Tailwind CSS"],
    demoLink: "/projects/cipher-tools",
    dateRange: "March 2026 – Present",
  },
  {
    title: "Port Scanner",
    description: [
      "Built a concurrent Python port scanner that enumerated 25+ lab hosts, cutting manual port checks from 2+ hours to a few minutes",
      "Added banner grabbing and JSON output to surface exposed services and make results easy to review or extend",
    ],
    technologies: ["Python", "Sockets", "Concurrency", "JSON"],
    dateRange: "2026",
  },
  {
    title: "Attack Surface Mapper",
    description: [
      "Built a Go attack-surface mapper that discovered 20+ subdomains, 30+ live hosts, and 100+ open ports across a lab target set",
      "Added concurrent probing, banner grabbing, and TLS checks to flag 10+ exposures across 25+ lab targets and output JSON daily",
    ],
    technologies: ["Go", "Concurrency", "TLS", "JSON"],
    dateRange: "2026",
  },
  {
    title: "Whenabouts",
    description:
      "A web app that takes the itinerary for a business trip across time zones and shows the local time in each zone at every leg, so meetings and flights line up. Work in progress.",
    technologies: ["React.js", "JavaScript", "Tailwind CSS"],
    githubLink: "https://github.com/seanfinchg/whenabouts.seanfinch.com",
    demoLink: "https://whenabouts.seanfinch.com/",
    dateRange: "March 2024 – Present",
  },
  {
    title: "Storefront Website",
    description:
      "This responsive website was designed and developed to showcase baked goods and ensure accessibility across devices. Dynamic features were implemented to enhance user engagement and provide seamless navigation, creating a user-friendly shopping experience. Additionally, a robust checkout system was integrated to streamline order tracking and facilitate efficient product delivery, ensuring a smooth and satisfying experience for customers.",
    technologies: ["React.js", "Tailwind", "TypeScript"],
    githubLink: "https://github.com/seanfinchg/finchfamilyfudge.com",
    demoLink: "https://finchfamilyfudge.com/",
    dateRange: "Nov 2024 – Present",
  },
  {
    title: "Personal Website",
    description:
      "This website, built using React, Tailwind CSS, and TypeScript, serves as a professional portfolio to highlight my projects and technical expertise. It features a responsive design to enhance accessibility and personal branding, integrates light and dark mode with device theme detection and a manual toggle for user personalization, and leverages modern web technologies to optimize performance, reducing load times and improving the overall user experience.",
    technologies: ["React.js", "Tailwind", "TypeScript"],
    githubLink: "https://github.com/seanfinchg/seanfinch.com",
    demoLink: "https://seanfinch.com/",
    dateRange: "March 2024 – Present",
  },
  {
    title: "Homelab Infrastructure",
    description: [
      "Built and maintain a production-grade home server on TrueNAS and Kubernetes, self-hosting 15+ services for 10+ users",
      "Deployed Wazuh agents for security logging and alerting on suspicious activity across the lab",
      "Continuously scan 15+ services and 15+ endpoints for exposure with OpenVAS, securing access via Tailscale and Nginx",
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
    title: "NUFS File System",
    description:
      "Engineered an in-memory filesystem using the FUSE API, supporting over 20 file operations. Designed modular components for efficient bitmap, block, and storage management, facilitating streamlined file allocation and system performance.",
    technologies: ["C", "FUSE"],
    dateRange: "December 2024 – December 2024",
  },
  {
    title: "ThreeTrios",
    description:
      "ThreeTrios is a strategic card game developed with a focus on Object-Oriented Design principles, leveraging abstraction and polymorphism to enhance code reusability and user engagement. The project features a modular MVC architecture built with encapsulation, ensuring scalability and simplifying the integration of new features. Comprehensive unit and integration tests were implemented to validate game logic, delivering a robust and error-free gameplay experience while maintaining high development standards.",
    technologies: ["Java", "JUnit", "Swing"],
    dateRange: "December 2024 – December 2024",
  },
  {
    title: "Mini-Shell",
    description:
      "Developed a custom Linux shell in C, supporting built-in commands, piping, and input tokenization with advanced features like quoted strings and special characters. Integrated POSIX system calls for process execution and inter-process communication, ensuring robust functionality.",
    technologies: ["C", "Python", "POSIX"],
    dateRange: "October 2024 – October 2024",
  },
  {
    title: "BiblioConnect",
    description:
      "A book recommendation application that allows users to discover new books based on their preferences. The application was developed using React.js, Express.js, and SQLite. Developed for PawHacks 2024 alongside Jonathan Ding, Eric Huang, and Shishir Pokhrel. Currently a work in progress.",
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
    dateRange: "March 2024 – March 2024",
  },
  {
    title: "FTP Client",
    description:
      "Developed a basic FTP Client to interface with a server to send, receive, and transfer files between the server and the client.",
    technologies: ["Python"],
    dateRange: "January 2024 – January 2024",
  },
  {
    title: "TCP Client",
    description:
      "Developed a basic TCP Client to interface with a server to solve a Worldle-like word game.",
    technologies: ["Python"],
    dateRange: "January 2024 – January 2024",
  },
];
