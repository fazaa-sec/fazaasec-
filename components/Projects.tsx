import { PROJECTS, type Project, type ProjectStatus } from '@/lib/data';
import ExtLink from './ExtLink';
import { Icon } from './Icons';

const GROUPS: { status: ProjectStatus; title: string; blurb: string }[] = [
  { status: 'Secured', title: 'Secured', blurb: 'Detection engineering, threat intel and attack labs.' },
  { status: 'Built', title: 'Built', blurb: 'Apps and bots shipped end to end.' },
];

function ProjectRow({ p }: { p: Project }) {
  return (
    <li className="py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="text-lg font-semibold">{p.name}</h4>

        <div className="flex gap-4">
          {p.live && (
            <ExtLink
              href={p.live}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neon hover:underline"
              aria-label={`${p.name} live site`}
            >
              Live ↗
            </ExtLink>
          )}
          {p.repo && (
            <ExtLink
              href={p.repo}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neon hover:underline"
              aria-label={`${p.name} on GitHub`}
            >
              <Icon name="github" className="h-4 w-4" /> GitHub
            </ExtLink>
          )}
        </div>
      </div>

      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/75">
        {p.description}
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {p.stack.map((t) => (
          <li key={t} className="rounded border border-white/15 px-2 py-0.5 font-mono text-xs text-white/70">
            {t}
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="h2">{PROJECTS.length} projects across defense, detection and delivery.</h2>

      <img src="/case-studies/case.jpg" className="mt-8 h-64 w-full rounded-2xl object-cover md:h-80" alt="" />

      <div className="mt-12 space-y-14">
        {GROUPS.map((g) => {
          const items = PROJECTS.filter((p) => p.status === g.status);
          return (
            <div key={g.status}>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="text-xl font-bold text-neon">
                  {g.title} <span className="font-mono text-base text-white/50">({items.length})</span>
                </h3>
                <p className="text-sm text-white/50">{g.blurb}</p>
              </div>
              <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {items.map((p) => (
                  <ProjectRow key={p.name} p={p} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
