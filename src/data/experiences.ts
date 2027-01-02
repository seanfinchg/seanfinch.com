/** What kind of role it was; shown as a tag on the Experience page. */
type ExperienceType =
  | "full-time"
  | "internship"
  | "co-op"
  | "student job"
  | "volunteer"
  | "leadership"
  | "competition";

/** One office held over time in an organization, e.g. a chapter role. */
interface ExperienceRole {
  role: string;
  period: string;
  active?: boolean;
}

export interface ExperienceProps {
  type: ExperienceType;
  /** Anchor on /experience, for entries other pages link to. */
  slug?: string;
  /** Offices held, for leadership entries, oldest first. */
  roles?: ExperienceRole[];
  title: string;
  company: string;
  location: string;
  description: string[];
  logo?: string;
  companyUrl: string;
  dateRange: string;
  featured?: boolean;
}

import paloLogo from "../assets/palo-alto-networks.jpeg";
import neuralinkLogo from "../assets/neuralink.jpeg";
import audaxLogo from "../assets/audax-group.jpeg";
import northeasternLogo from "../assets/northeastern-university.jpeg";
import cenicLogo from "../assets/cenic.jpeg";
import cyberpatriotLogo from "../assets/cyberpatriot.jpeg";
import apoLogo from "../assets/alpha-phi-omega.jpeg";
import nucsLogo from "../assets/nu-choral-society.jpeg";

export const experiences: ExperienceProps[] = [
  {
    type: "full-time",
    title: "Security Engineer (Incoming)",
    company: "Palo Alto Networks",
    location: "Santa Clara, CA",
    description: [
      "Returning to Palo Alto Networks full time as a Security Engineer after I graduate from Northeastern",
    ],
    dateRange: "July 2027 – Present",
    featured: true,
    logo: paloLogo,
    companyUrl: "https://www.paloaltonetworks.com/",
  },
  {
    type: "leadership",
    slug: "alpha-phi-omega",
    title: "Sergeant at Arms",
    company: "Alpha Phi Omega",
    location: "Boston, MA",
    description: [
      "National co-ed service fraternity. As president of the Alpha Theta Eta chapter in fall 2026, I led 130 brothers, the largest chapter in the Northeast and sixth largest in the country",
      "That semester we brought in 43 new members, the largest pledge class on record",
    ],
    roles: [
      { role: "Brother", period: "Spring 2025 →" },
      { role: "Service Committee Member", period: "Fall 2025 – Spring 2026" },
      { role: "Standards Chair", period: "Spring 2026" },
      { role: "President", period: "Fall 2026" },
      { role: "Sergeant at Arms", period: "Spring 2027 →", active: true },
    ],
    companyUrl: "https://www.northeasternapo.com/",
    logo: apoLogo,
    dateRange: "Spring 2025 – Present",
  },
  {
    type: "volunteer",
    slug: "alpha-phi-omega-service",
    title: "Service volunteer",
    company: "Alpha Phi Omega",
    location: "Boston, MA",
    description: [
      "In fall 2026 the chapter logged 2,392 service hours and added Boston Living Center as a weekday service partner",
    ],
    companyUrl: "https://www.northeasternapo.com/",
    logo: apoLogo,
    dateRange: "Fall 2025 – Present",
  },
  {
    type: "internship",
    title: "Security Engineer Intern",
    company: "Palo Alto Networks",
    location: "Santa Clara, CA",
    description: [
      "Designed and built Application Control Posture Check, an internal DAST tool that scans apps against GRC controls, turning a 3-hour manual review into a 5-minute automated scan; demoed it at a local OWASP chapter",
      "Built the scanning engine in Python, provisioning containers via Terraform to run compliance checks across apps in parallel",
      "Structured the engine as a typed Python package: rules are discovered automatically, identity providers (Okta, Idira) can be swapped, and the REST, SQL and DNS clients validate data with Pydantic",
      "Automated 16 GRC controls (NIST CSF) across 10+ apps, covering SSO, privileged access, service accounts, X.509 and DMARC, replacing one-time onboarding checks with daily scans",
      "Built both ends of the risk dashboard's data flow: a pipeline that pushes scan findings into BigQuery and a Django REST API the dashboard reads them from, so the CISO and the board see current posture and control drift",
      "Built the risk dashboard's first RBAC system, giving each InfoSec team least-privilege access to its own data; found and fixed 10+ flaws, including SQL injection",
    ],
    dateRange: "June 2026 – September 2026",
    featured: true,
    logo: paloLogo,
    companyUrl: "https://www.paloaltonetworks.com/",
  },
  {
    type: "internship",
    title: "Systems Engineer Intern (Security Operations)",
    company: "Neuralink",
    location: "Fremont, CA",
    description: [
      "Reworked endpoint, identity and cloud security while the company grew quickly, which won executive support for a dedicated security team",
      "Tested and deployed Microsoft Defender XDR and Sentinel (SIEM) across 500+ endpoints for alerting and incident response",
      "Managed the Intune MDM fleet across macOS and Windows, aligning device baselines to CIS Benchmarks and enforcing Conditional Access lockdowns, registration, and OS update rings that moved 20%+ of devices off outdated versions",
      "Automated provisioning with 10+ Terraform modules (IaC) and attribute-based Entra dynamic groups, auto-assigning 500+ users",
    ],
    dateRange: "April 2026 – June 2026",
    featured: true,
    logo: neuralinkLogo,
    companyUrl: "https://neuralink.com/",
  },
  {
    type: "leadership",
    slug: "nu-choral-society",
    title: "President",
    company: "NU Choral Society",
    location: "Boston, MA",
    description: [
      "80+ member choir across three ensembles",
      "I started Choir Cup, a competition between the ensembles that is now held every year, and grew events outside rehearsal from about 2 to 20+ a semester",
    ],
    roles: [
      { role: "Vice President", period: "Spring 2025" },
      { role: "President", period: "Fall 2025 – Spring 2026" },
    ],
    companyUrl: "https://www.nuchorus.org/",
    logo: nucsLogo,
    dateRange: "Spring 2025 – Spring 2026",
  },
  {
    type: "co-op",
    title: "IT Operations Co-op — Security Operations",
    company: "Audax Group",
    location: "Boston, MA",
    description: [
      "Ran vulnerability scans with Tenable Nessus, triaged the findings and fixed them, reducing exposure by 40%",
      "Reviewed requested applications for permissions, network behavior and security posture, and blocked high-risk software",
      "Hardened 700+ endpoints with Entra ID configuration baselines aligned to CIS Benchmarks, raising compliance by 35%",
      "Wrote and gave briefings on security architecture and automation to senior leadership",
      "Automated Windows Autopilot provisioning via PowerShell and Intune Win32 applications, reducing imaging time by 20%",
    ],
    dateRange: "May 2025 – April 2026",
    featured: false,
    logo: audaxLogo,
    companyUrl: "https://www.audaxgroup.com/",
  },
  {
    type: "student job",
    title: "Mechanical and Industrial Engineering IT Support",
    company: "Northeastern University",
    location: "Boston, MA",
    description: [
      "Supported the department's computers for faculty, staff and teaching",
      "Installed, configured and maintained academic and engineering software",
    ],
    dateRange: "September 2024 – April 2025",
    logo: northeasternLogo,
    companyUrl: "https://www.northeastern.edu/",
  },
  {
    type: "internship",
    title: "Cybersecurity Intern",
    company: "CENIC",
    location: "La Mirada, CA",
    description: [
      "Ran about 5 DDoS analyses a week on the CalREN network, which connects 20,000,000+ students and educators across 12,000 California K–20 schools, including the California State University and University of California systems",
      "Ran Tenable Nessus and Qualys vulnerability scanning, and automated scans with Python to cut review time by 50%",
      "Documented security processes and tracked KPIs that showed faster response times and a better overall posture",
    ],
    dateRange: "May 2024 – August 2024",
    logo: cenicLogo,
    companyUrl: "https://cenic.org/",
  },
  {
    type: "competition",
    title: "Team Commander",
    company: "AFA CyberPatriot",
    location: "Fullerton, CA",
    description: [
      "Led my team in securing deliberately flawed Windows and Linux VMs: fixing vulnerabilities and enforcing access policies",
      "Wrote and taught the team's cybersecurity curriculum; we ranked #1 among California AJROTC teams in 2021 and 2022",
    ],
    dateRange: "January 2020 – January 2023",
    logo: cyberpatriotLogo,
    companyUrl: "https://www.uscyberpatriot.org/",
  },
];
