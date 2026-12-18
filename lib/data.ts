import { GITHUB_URL } from './site';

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

export type ProjectStatus = 'Secured' | 'Built' | 'Private';

export type Project = {
  name: string;
  stack: string[];
  description: string;
  status: ProjectStatus;
  repo?: string;
};

const PRIVATE_NOTE = 'Private Project - Details on request';

export const PROJECTS: Project[] = [
  {
    name: 'SCO Detections Lab',
    stack: ['KQL', 'Azure Sentinel', 'MITRE ATT&CK'],
    description: 'Detection lab for SOC',
    status: 'Secured',
    repo: GITHUB_URL,
  },
  {
    name: 'AI SOC Copilot',
    stack: ['AI', 'SOC', 'Python'],
    description: 'AI assistant for SOC analysts',
    status: 'Secured',
    repo: GITHUB_URL,
  },
  {
    name: 'Threat Intel Portfolio',
    stack: ['Threat Intel', 'YARA', 'MITRE'],
    description: 'Reports and YARA rules',
    status: 'Secured',
    repo: GITHUB_URL,
  },
  {
    name: 'LockBit 3.0 TTP Analysis',
    stack: ['MITRE ATT&CK', 'Ransomware'],
    description: 'Full TTP breakdown',
    status: 'Secured',
    repo: GITHUB_URL,
  },
  {
    name: 'Linux PrivEsc Lab - RHEL',
    stack: ['Linux', 'RHEL', 'PrivEsc'],
    description: 'Hands-on privilege escalation lab',
    status: 'Secured',
    repo: GITHUB_URL,
  },
  {
    name: 'Detect Encoded PowerShell',
    stack: ['KQL', 'Sentinel'],
    description: 'KQL detection for encoded PowerShell',
    status: 'Secured',
    repo: GITHUB_URL,
  },
  {
    name: 'E3maar App',
    stack: ['Dart', 'Flutter'],
    description: 'Real estate app',
    status: 'Built',
    repo: GITHUB_URL,
  },
  {
    name: 'Sudan Jobs Bot',
    stack: ['Python', 'Telegram Bot'],
    description: 'Bot that posts Sudan jobs automatically',
    status: 'Built',
    repo: GITHUB_URL,
  },
  {
    name: 'SIM Guardian',
    stack: ['Kotlin', 'Android', 'Security'],
    description: PRIVATE_NOTE,
    status: 'Private',
  },
  {
    name: 'Eagle',
    stack: ['CSS', 'Web'],
    description: PRIVATE_NOTE,
    status: 'Private',
  },
  {
    name: 'AhlalNeil',
    stack: ['Web'],
    description: PRIVATE_NOTE,
    status: 'Private',
  },
  {
    name: 'Jobs3',
    stack: ['HTML', 'Web'],
    description: PRIVATE_NOTE,
    status: 'Private',
  },
];

export const STATS = [
  { label: 'Projects Built', value: '8+' },
  { label: 'Focus', value: 'SOC / Threat Intel' },
  { label: 'Stack', value: 'Next.js / Supabase' },
  { label: 'Approach', value: 'Build & Secure' },
];

export const SKILL_GROUPS = [
  { title: 'Security', skills: ['SOC', 'Threat Intel', 'Sigma', 'KQL', 'Malware Analysis'] },
  { title: 'Development', skills: ['Next.js', 'TypeScript', 'Python', 'Supabase', 'PostgreSQL'] },
  { title: 'DevSecOps', skills: ['Vercel', 'RLS', 'HMAC', 'Service Role'] },
];

export const SOFT_SKILLS = [
  { title: 'Analysis', desc: 'Breaking down threats and problems step by step.' },
  { title: 'Problem Solving', desc: 'Finding the root cause, not just the symptom.' },
  { title: 'Documentation', desc: 'Clear reports you can actually act on.' },
  { title: 'Communication', desc: 'Explaining security in simple words.' },
];

export const TERMINAL_TEXT = [
  '$ whoami',
  'muatez - SOC / Threat Intel / Secure Builder',
  '$ ls projects/',
  'Sudan Jobs 24  Threat Intel  AI SOC Copilot',
  '$ ./secure.sh',
  'Build. Break. Secure.',
];
