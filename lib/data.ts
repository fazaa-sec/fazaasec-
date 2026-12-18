export const SERVICE_OPTIONS = ['Audit', 'Build', 'Secure'] as const;

export const SERVICES = [
  {
    id: 'Audit',
    icon: 'search',
    tag: 'Start here',
    title: 'Audit',
    description: 'I check your app for leaks, exposed keys, broken access control and unsafe database rules, and send you a clear report.',
  },
  {
    id: 'Build',
    icon: 'tool',
    title: 'Build',
    description: 'I build your app or page with security built in from day one, not added after it leaks.',
  },
  {
    id: 'Secure',
    icon: 'shield',
    tag: 'Monthly',
    title: 'Secure',
    description: 'Monthly protection, checks and fixes so your app stays safe after launch.',
  },
] as const;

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
