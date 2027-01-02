export interface ExperienceProps {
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

export const experiences: ExperienceProps[] = [
  {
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
