import type React from "react";
import { createElement } from "react";
import type { IconType } from "react-icons";
import {
  LuBackpack,
  LuBike,
  LuBug,
  LuCamera,
  LuCar,
  LuDumbbell,
  LuFlag,
  LuGamepad2,
  LuMusic,
  LuScanSearch,
  LuShield,
  LuBinary,
  LuBraces,
  LuCode,
  LuCpu,
  LuDatabase,
  LuFileJson,
  LuHardDrive,
  LuLock,
  LuMonitor,
  LuNetwork,
  LuPlug,
  LuShieldCheck,
  LuTerminal,
  LuWorkflow,
} from "react-icons/lu";
import {
  SiC,
  SiCplusplus,
  SiDjango,
  SiDocker,
  SiExpress,
  SiGit,
  SiGnubash,
  SiGo,
  SiGooglecloud,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiKubernetes,
  SiLinux,
  SiMui,
  SiNetlify,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOpenjdk,
  SiPayloadcms,
  SiPostgresql,
  SiProxmox,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailscale,
  SiTailwindcss,
  SiTerraform,
  SiTruenas,
  SiTypescript,
  SiVite,
  SiZod,
  SiD3,
  SiJunit5,
  SiUbuntu,
  SiDebian,
  SiFedora,
  SiCentos,
  SiLinuxmint,
  SiMacos,
  SiOkta,
  SiWireshark,
  SiKibana,
  SiElastic,
  SiCaddy,
  SiBurpsuite,
  SiMetasploit,
  SiQualys,
} from "react-icons/si";

/**
 * Logos for the technologies on the rack and the About page (and glyphs for
 * the interests there). Brand logos come
 * from Simple Icons (CC0) and the rest from Lucide (ISC), both through
 * react-icons. Anything not listed gets a plain code glyph.
 */
const ICONS: Record<string, IconType> = {
  "Next.js": SiNextdotjs,
  "Payload CMS": SiPayloadcms,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Postgres: SiPostgresql,
  Docker: SiDocker,
  "TrueNAS SCALE": SiTruenas,
  RAIDZ1: LuHardDrive,
  Proxmox: SiProxmox,
  "Proxmox VE": SiProxmox,
  Kubernetes: SiKubernetes,
  Tailscale: SiTailscale,
  Nginx: SiNginx,
  Caddy: SiCaddy,
  Python: SiPython,
  SQLite: SiSqlite,
  React: SiReact,
  "React.js": SiReact,
  Vite: SiVite,
  Netlify: SiNetlify,
  MUI: SiMui,
  "Tailwind CSS": SiTailwindcss,
  Tailwind: SiTailwindcss,
  D3: SiD3,
  Zod: SiZod,
  Go: SiGo,
  Sockets: LuPlug,
  Concurrency: LuWorkflow,
  JSON: LuFileJson,
  TLS: LuLock,
  C: SiC,
  "C/C++": SiCplusplus,
  FUSE: LuHardDrive,
  Java: SiOpenjdk,
  JUnit: SiJunit5,
  Swing: LuMonitor,
  POSIX: LuTerminal,
  HTML: SiHtml5,
  "HTML/CSS": SiHtml5,
  "Express.js": SiExpress,
  "Node.js": SiNodedotjs,
  Django: SiDjango,
  Kotlin: SiKotlin,
  Terraform: SiTerraform,
  "GCP / BigQuery": SiGooglecloud,
  Linux: SiLinux,
  Git: SiGit,
  Bash: SiGnubash,
  PowerShell: LuTerminal,
  SQL: LuDatabase,
  "REST APIs": LuBraces,
  "x86 Assembly": LuBinary,
  Ubuntu: SiUbuntu,
  Debian: SiDebian,
  Fedora: SiFedora,
  CentOS: SiCentos,
  "Linux Mint": SiLinuxmint,
  macOS: SiMacos,
  Okta: SiOkta,
  Wireshark: SiWireshark,
  Kibana: SiKibana,
  "Elastic SIEM": SiElastic,
  "Burp Suite": SiBurpsuite,
  Metasploit: SiMetasploit,
  Qualys: SiQualys,
  "Active Directory": LuNetwork,
  "Entra ID": LuShieldCheck,
  Intune: LuMonitor,
  "Microsoft Defender XDR": LuShield,
  "Microsoft Sentinel": LuShield,
  "Tenable Nessus": LuScanSearch,
  OpenVAS: LuScanSearch,
  Wazuh: LuShield,
  Zeek: LuScanSearch,
  Ghidra: LuBug,
  "MITRE ATT&CK": LuBug,
  "CIS Benchmarks": LuShieldCheck,
  "NIST CSF": LuShieldCheck,
  // Off the clock.
  "Street photography": LuCamera,
  "Car culture": LuCar,
  "Mountain biking": LuBike,
  Backpacking: LuBackpack,
  "Choral singing": LuMusic,
  "Weight training": LuDumbbell,
  "Video games": LuGamepad2,
  "Romanian culture": LuFlag,
};

// An element, not a component, so no component is made during render.
const iconFor = (name: string): React.ReactElement =>
  createElement(ICONS[name] ?? (name.startsWith("Win") ? LuCpu : LuCode), {
    "aria-hidden": true,
    focusable: "false",
  });

/** One technology as a chip: logo and name. */
const TechChip: React.FC<{ name: string }> = ({ name }) => {
  return (
    <li className="chip">
      {iconFor(name)}
      {name}
    </li>
  );
};

/** A row of chips, for the spec sheet and the About page. */
export const StackChips: React.FC<{ items: string[]; label: string }> = ({ items, label }) => (
  <ul className="chips" aria-label={label}>
    {items.map((name) => (
      <TechChip key={name} name={name} />
    ))}
  </ul>
);

/** Logos only, for a unit's face; the names are in each logo's tooltip and for screen readers. */
export const StackStrip: React.FC<{ items: string[] }> = ({ items }) => (
  <span className="strip">
    {items.map((name) => (
      <span key={name} className="strip-icon" title={name}>
        {iconFor(name)}
        <span className="sr-only">{name}</span>
      </span>
    ))}
  </span>
);
