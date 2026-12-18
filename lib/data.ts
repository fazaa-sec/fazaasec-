export const SERVICE_OPTIONS = ['Audit', 'Build', 'Secure'] as const;
export type ServiceId = (typeof SERVICE_OPTIONS)[number];

export type ServiceItem = {
  id: ServiceId;
  title: string;
  tag?: string;
  description: string;
  icon: 'search' | 'tool' | 'lock';
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'Audit',
    title: 'Audit',
    tag: 'Start here',
    description: 'Full security audit: RLS, IDOR, Exposed Keys + PDF Report',
    icon: 'search',
  },
  {
    id: 'Build',
    title: 'Build',
    description:
      'Build website / app from zero to launch, built right and secured from day one',
    icon: 'tool',
  },
  {
    id: 'Secure',
    title: 'Secure',
    tag: 'Monthly',
    description: 'Monthly protection: Monitoring + Updates + Monthly Report',
    icon: 'lock',
  },
];

export type ProjectStatus = 'Secured' | 'Built';

export type Project = {
  name: string;
  stack: string[];
  description: string;
  status: ProjectStatus;
  repo?: string;
  live?: string;
};

export const PROJECTS: Project[] = [
  {
    name: 'Sudan Jobs 24',
    stack: ['Next.js', 'Supabase', 'PostgreSQL', 'Vercel', 'GitHub Actions'],
    description:
      'Live job platform for the Sudanese community, built and secured end to end: database designed from scratch (Jobs + Reports), locked-down RLS with server-only service role access, auto-moderation trigger (3 reports closes a job), and privacy protection with HMAC-hashed IPs and hidden WhatsApp numbers.',
    status: 'Secured',
    live: 'https://sudan-jobs-24.vercel.app',
  },
  {
    name: 'SOC Detections Lab',
    stack: ['KQL', 'Azure Sentinel', 'MITRE ATT&CK'],
    description:
      'Hands-on detection engineering lab built on Microsoft Sentinel. KQL hunting queries and analytics rules mapped to MITRE ATT&CK techniques, written the way a SOC analyst would use them on real incidents, not just theory.',
    status: 'Secured',
    repo: 'https://github.com/fazaa-sec/SCO-Detections-Lab',
  },
  {
    name: 'AI SOC Copilot',
    stack: ['AI', 'SOC', 'Python'],
    description:
      'AI assistant for SOC analysts that speeds up triage: it helps summarize alerts, explain suspicious activity in plain language, and suggest the next investigation steps so an analyst reaches a verdict faster.',
    status: 'Secured',
    repo: 'https://github.com/fazaa-sec/-AI-SOC-Copilot',
  },
  {
    name: 'Threat Intel Portfolio',
    stack: ['Threat Intel', 'YARA', 'MITRE'],
    description:
      'Threat intelligence reports and YARA rules for detecting known malware families, with indicators and attacker techniques mapped to MITRE ATT&CK so defenders can turn the intel into detections.',
    status: 'Secured',
    repo: 'https://github.com/fazaa-sec/Threat-Intel-Portfolio',
  },
  {
    name: 'LockBit 3.0 TTP Analysis',
    stack: ['MITRE ATT&CK', 'Ransomware'],
    description:
      'Full breakdown of LockBit 3.0 ransomware tactics, techniques and procedures across the kill chain, from initial access to encryption and extortion, with detection opportunities at each stage.',
    status: 'Secured',
    repo: 'https://github.com/fazaa-sec/LockBit-3.0-TTP-Analysis-',
  },
  {
    name: 'Linux PrivEsc Lab - RHEL',
    stack: ['Linux', 'RHEL', 'PrivEsc'],
    description:
      'Hands-on privilege escalation lab on RHEL: misconfigured permissions, SUID binaries and sudo abuse, practiced in a safe environment with the hardening steps that stop each technique
