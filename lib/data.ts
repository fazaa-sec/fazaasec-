export const SERVICE_OPTIONS = ['Audit', 'Build', 'Secure', 'Supabase'] as const;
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
    title: 'Security Audit',
    tag: 'Start here',
    description:
      'Your app reviewed the way an attacker sees it: RLS and access control, IDOR, exposed keys and security headers. You get a PDF report in 48 hours, ranked by risk, with the exact fix for every finding.',
    icon: 'search',
  },
  {
    id: 'Build',
    title: 'Secure Build',
    description:
      'Websites and apps built from zero to launch, with security designed in from day one: locked-down access control, protected user data and hardened headers. No patching it later.',
    icon: 'tool',
  },
  {
    id: 'Supabase',
    title: 'Supabase Integration',
    description:
      'Already have an app? I connect it to Supabase and secure it: database design, authentication, locked-down RLS policies and server-only access for sensitive operations, so users only ever see their own data.',
    icon: 'lock',
  },
  {
    id: 'Secure',
    title: 'Monthly Protection',
    tag: 'Monthly',
    description:
      'Ongoing cover after launch: monitoring, security updates and a monthly report on what was checked, what changed and what needs attention. Your app stays as secure as the day it shipped.',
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
      'Hands-on privilege escalation lab on RHEL: misconfigured permissions, SUID binaries and sudo abuse, practiced in a safe environment with the hardening steps that stop each technique.',
    status: 'Secured',
  },
];

export const TERMINAL_TEXT = [
  "Checking RLS policies - FAILED: 3 tables open",
  "Scanning for exposed keys - FOUND: 1 leaked key",
  "Testing IDOR - VULNERABLE",
  "Applying fixes - DONE",
  "All checks passed. App secured.",
];

export const SOFT_SKILLS = [
  { title: 'Clear PDF reports', desc: 'Every finding ranked by risk with the exact fix.' },
  { title: '48h delivery', desc: 'Full audit report in 48 hours, not weeks.' },
  { title: 'Plain-language fixes', desc: 'No jargon. Devs can apply the fix directly.' },
  { title: 'Direct WhatsApp support', desc: 'Talk to me directly, no tickets, no waiting.' },
];

export type SkillGroup = {
  title: string;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Security & Auditing',
    skills: ['RLS Policies', 'IDOR Testing', 'OWASP Top 10', 'Security Headers', 'Penetration Testing'],
  },
  {
    title: 'Development',
    skills: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    title: 'SOC & Detection',
    skills: ['KQL', 'Microsoft Sentinel', 'MITRE ATT&CK', 'YARA', 'Threat Intel'],
  },
];

export const STATS = [
  { value: '48h', label: 'Audit delivery' },
  { value: '10+', label: 'Years experience' },
  { value: '100%', label: 'Fixes included' },
  { value: '24/7', label: 'Support' },
];
