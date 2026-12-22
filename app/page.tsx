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
  name
