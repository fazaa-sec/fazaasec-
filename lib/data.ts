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
    repo: 'https://github.com/fazaa-sec/sudan-jobs-24',
    live: 'https://sudan-jobs-24.vercel.app',
  },
  {
    name: 'SOC Detections Lab',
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
