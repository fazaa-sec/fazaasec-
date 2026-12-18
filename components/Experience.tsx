const EXPERIENCE = [
  {
    role: 'Independent Security & Web Developer',
    place: 'FAZAA SEC',
    period: '2025 - Present',
    desc: 'Building and securing web apps, including Sudan Jobs. Security audits, RLS hardening and secure app development.',
  },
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

const CERTIFICATIONS = [
  {
    title: 'Certified in Cybersecurity (Professional Certificate)',
    place: 'ISC2 via Coursera',
    period: 'Nov 2025',
    desc: 'Security Principles | Incident Response | Access Control | Network Security | Security Operations',
  },
  {
    title: 'Digital Forensics Workshop',
    place: 'Cybersecurity Club - King Saud University',
    period: 'May 2026',
    desc: '4 Hours | Digital Forensics | Digital Evidence',
  },
  {
    title: 'Google AI',
    place: 'Google',
    period: 'Credential ID: PSA3CFZ8C4O7',
    desc: 'Artificial Intelligence | AI Essentials',
  },
  {
    title: 'Red Hat Certified Engineer (RHCE) EX294: Unit 1',
    place: 'Pearson',
    period: 'Apr 2026',
    desc: 'Credential ID: AAPRMP0PU6L1 | Linux Administration | Ansible Automation',
  },
  {
    title: 'Certified in Cybersecurity - Specialization',
    place: 'United Latino Students Association',
    period: 'Credential ID: QBHTBSWV5YNP',
    desc: 'Cybersecurity Fundamentals',
  },
  {
    title: 'Introduction to Ethical Hacking and Recon Techniques',
    place: 'Packt via Coursera',
    period: 'Sep 2025',
    desc: 'Ethical Hacking | Recon | Information Gathering',
  },
];

const COURSES = [
  'Advanced SOC & Threat Intelligence',
  'Network Security & Compliance',
  'Advanced Malware Analysis',
  'Python for Cybersecurity',
  'Microsoft SC-900 Preparation',
  'Generative AI & AI Tools',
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

      <h2 className="mt-16 text-3xl font-bold">Certifications</h2>

      <div className="mt-10 space-y-4">
        {CERTIFICATIONS.map((cert) => (
          <div key={cert.title + cert.place} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold">{cert.title}</h3>
              <span className="text-sm font-bold text-emerald-400">{cert.period}</span>
            </div>
            <p className="mt-1 font-medium text-white/80">{cert.place}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{cert.desc}</p>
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
