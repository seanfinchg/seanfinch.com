import apoLogo from "../assets/alpha-phi-omega.jpeg";
import nucsLogo from "../assets/nu-choral-society.jpeg";

export interface SkillGroup {
  label: string;
  items: string[];
}

interface LeadershipRole {
  role: string;
  period: string;
  active?: boolean;
}

export interface LeadershipEntry {
  name: string;
  url: string;
  badge: string;
  description: string;
  active?: boolean;
  logo?: string;
  roles: LeadershipRole[];
}

export const aboutSummary =
  "Computer science student at Northeastern and incoming security engineer at Palo Alto Networks. From Orange County. Off the clock I run a homelab, sing and take street photos.";

export const aboutStatus = {
  education: "B.S. Computer Science · Music Minor · Anticipated May 2027",
  job: "Incoming Security Engineer · Palo Alto Networks",
};

export const aboutBio: string[] = [
  "I'm Sean Finch, from Orange County, California, studying for a B.S. in Computer Science with a Music Minor at Northeastern University. I graduate in May 2027 and return to Palo Alto Networks as a full-time Security Engineer in July 2027.",
  "During my 2026 internship at Palo Alto Networks, I built Application Control Posture Check, an internal DAST tool that turned a three-hour compliance review into a five-minute automated scan across 16 GRC controls. I also built the risk dashboard's first role-based access control, and the pipeline and API that feed it scan results, so the CISO and the board see current security posture. Before that, I helped stand up Neuralink's first security function, leading a Defender XDR and Sentinel rollout across 500+ endpoints and resetting endpoint, identity, and cloud baselines, which earned executive buy-in for a dedicated security team. Earlier, I led endpoint security and vulnerability management at Audax Group and handled DDoS defense at CENIC for the CalREN network serving 20M+ students and educators across California.",
  "I learn by digging into how things actually work, and I'll say so when something is broken or risky. Outside of work, I run a homelab on TrueNAS SCALE, Proxmox and Kubernetes that hosts 15+ services for 10+ users, with Wazuh for logging and alerts and OpenVAS scanning it continuously. It's where most of my systems administration knowledge started.",
  "I also sing, take street photos, mountain bike and backpack. I've led two student organizations, listed below.",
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

export const leadership: LeadershipEntry[] = [
  {
    name: "Alpha Phi Omega",
    url: "https://www.northeasternapo.com/",
    logo: apoLogo,
    badge: "Sergeant at Arms",
    active: true,
    description:
      "National co-ed service fraternity. As president of the Alpha Theta Eta chapter in fall 2026, I led 130 brothers, the largest chapter in the Northeast and sixth largest in the country. That semester we logged 2,392 service hours, brought in 43 new members (the largest pledge class on record) and added Boston Living Center as a weekday service partner.",
    roles: [
      { role: "Brother", period: "Spring 2025 →" },
      {
        role: "Service Committee Member",
        period: "Fall 2025 – Spring 2026",
      },
      { role: "Standards Chair", period: "Spring 2026" },
      { role: "President", period: "Fall 2026" },
      { role: "Sergeant at Arms", period: "Spring 2027 →", active: true },
    ],
  },
  {
    name: "NU Choral Society",
    url: "https://www.nuchorus.org/",
    logo: nucsLogo,
    badge: "Past President",
    description:
      "80+ member choir across three ensembles. I started Choir Cup, a competition between the ensembles that is now held every year, and grew events outside rehearsal from about 2 to 20+ a semester.",
    roles: [
      { role: "Vice President", period: "Spring 2025" },
      { role: "President", period: "Fall 2025 – Spring 2026" },
    ],
  },
];
