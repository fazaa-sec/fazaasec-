const EXPERIENCE = [
  {
    role: 'IT Department',
    place: 'Dal Group - Coca-Cola Plant',
    period: '2017 - 2019',
    desc: 'IT and security department at the Coca-Cola plant.',
  },
  {
    role: 'IT Department',
    place: 'Civil Registry & Passports - Republic of Sudan',
    period: '2013 - 2018',
    desc: 'Five years in the IT department of a sensitive government institution.',
  },
];

const EDUCATION = [
  {
    title: 'BSc in Computer Science',
    place: 'Sudan University of Science and Technology',
    period: '2015',
  },
  {
    title: 'Diploma in Multimedia (3 years)',
    place: 'Al Mashreq University',
    period: '2010',
  },
];

const COURSES = [
  'Advanced SOC & Threat Intelligence',
  'Certified in Cybersecurity (CC) Specialization',
  'Network Security & Compliance',
  'Advanced Malware Analysis',
  'Python for Cybersecurity',
  'RHEL Administration',
  'Microsoft SC-900 Preparation',
  'Generative AI & AI Tools',
  'Google AI',
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-3xl font-bold">Experience</h2>

      <div className="mt-10 space-y-4">
        {EXPERIENCE.map((job) => (
          <div key={job.place} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold">{job.role}</h3>
              <span className="text-sm font-bold text-emerald-400">{job.period}</span>
            </div>
            <p className="mt-1 font-medium text-white/80">{job.place}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{job.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-16 text-3xl font-bold">Education</h2>

      <div className="mt-10 space-y-4">
        {EDUCATION.map((edu) => (
          <div key={edu.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold">{edu.title}</h3>
              <span className="text-sm font-bold text-emerald-400">{edu.period}</span>
            </div>
            <p className="mt-1 font-medium text-white/80">{edu.place}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-16 text-3xl font-bold">Courses & Training</h2>

      <div className="mt-10 flex flex-wrap gap-3">
        {COURSES.map((course) => (
          <span
            key={course}
            className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-medium"
          >
            {course}
          </span>
        ))}
      </div>
    </section>
  );
}
