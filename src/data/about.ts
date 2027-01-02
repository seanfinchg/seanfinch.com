export interface SkillGroup {
  label: string;
  items: string[];
}

export const aboutSummary =
  "The longer version: how I work, what I work with and what I do outside it.";

export const aboutBio: string[] = [
  "I'm from Orange County, California, and I'm studying for a B.S. in Computer Science with a Music Minor at Northeastern University. I graduate in May 2027 and return to Palo Alto Networks as a full-time Security Engineer in July 2027.",
  "At work I've built security tooling at Palo Alto Networks, led a Defender XDR and Sentinel rollout at Neuralink, ran endpoint security and vulnerability management at Audax Group, and handled DDoS defense at CENIC for CalREN, the network that serves 20M+ students and educators across California. The details are under Experience.",
  "I learn by digging into how things actually work, and I'll say so when something is broken or risky. Most of my systems administration knowledge started in my homelab, which is on the Projects page.",
];

export const skillGroups: SkillGroup[] = [
  {
    label: "Security",
    items: [
      "Microsoft Defender XDR",
      "Microsoft Sentinel",
      "Tenable Nessus",
      "Qualys",
      "OpenVAS",
      "CrowdStrike Falcon",
      "Elastic SIEM",
      "Kibana",
      "Wazuh",
      "Suricata",
      "Zeek",
      "Wireshark",
      "Burp Suite",
      "Ghidra",
      "Metasploit",
      "MITRE ATT&CK",
      "CIS Benchmarks",
      "NIST CSF",
    ],
  },
  {
    label: "Identity & Infrastructure",
    items: [
      "Okta",
      "Entra ID",
      "Active Directory",
      "Intune",
      "Terraform",
      "GCP / BigQuery",
      "Kubernetes",
      "Docker",
      "Nginx",
      "Caddy",
      "Zscaler",
      "Tailscale",
      "Proxmox",
      "TrueNAS SCALE",
      "Linux",
      "Git",
    ],
  },
  {
    label: "Languages & Development",
    items: [
      "Python",
      "Go",
      "Java",
      "Kotlin",
      "TypeScript",
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "Django",
      "REST APIs",
      "PowerShell",
      "Bash",
      "SQL",
      "C/C++",
      "x86 Assembly",
      "HTML/CSS",
    ],
  },
  {
    label: "Operating Systems",
    items: [
      "Win XP",
      "Win 7",
      "Win 10/11",
      "Win Server 2012",
      "Win Server 2016",
      "Ubuntu",
      "Debian",
      "Linux Mint",
      "CentOS",
      "Fedora",
      "Proxmox VE",
      "TrueNAS SCALE",
      "macOS",
    ],
  },
];

export const interests: string[] = [
  "Street photography",
  "Car culture",
  "Mountain biking",
  "Backpacking",
  "Choral singing",
  "Weight training",
  "Video games",
  "Romanian culture",
];

/** Colours an off-duty module can take; the same cable colours as the rack shelves. */
export type Accent = "security" | "web" | "coursework" | "client";

export interface OffDutyModule {
  id: string;
  label: string;
  accent: Accent;
  /** One or two short lines, from facts above (bio, interests, leadership). */
  line: string;
  link?: { to: string; text: string };
}

/** The "Off duty" modules on the home page: what I do outside work. */
export const offDuty: OffDutyModule[] = [
  {
    id: "singing",
    label: "Singing",
    accent: "coursework",
    line: "Choral singer since eighth grade, and a pianist since first grade.",
    link: { to: "/experience#nu-choral-society", text: "choral society" },
  },
  {
    id: "photography",
    label: "Street photos",
    accent: "web",
    line: "The camera and lens are listed on every shot.",
    link: { to: "/photography", text: "photography" },
  },
  {
    id: "homelab",
    label: "Homelab",
    accent: "security",
    line: "The server I run at home, with diagrams of how its storage and network are wired.",
    link: { to: "/projects/homelab", text: "diagrams" },
  },
  {
    id: "outdoors",
    label: "Outdoors",
    accent: "client",
    line: "Mountain biking and backpacking.",
  },
];

/** Interests that don't get a module of their own. */
export const alsoInto: string[] = interests.filter(
  (i) => !["Street photography", "Choral singing", "Mountain biking", "Backpacking"].includes(i),
);
