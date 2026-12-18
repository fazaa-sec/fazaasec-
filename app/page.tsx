import About from '@/components/About';
import ChatBot from '@/components/ChatBot';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import Projects from '@/components/Projects';
import Services from '@/components/Services';
import Templates from '@/components/Templates';
import { LangProvider } from '@/components/LanguageContext';
import { STATS, SKILL_GROUPS, SOFT_SKILLS, TERMINAL_TEXT } from '@/lib/data';

export default function Home() {
  return (
    <LangProvider>
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <Projects />
        <About />
        <Experience />

        {/* STATS */}
        <section className="mx-auto max-w-6xl px-4 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center">
                <div className="text-3xl font-bold text-emerald-400">{s.value}</div>
                <div className="mt-1 text-sm text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold mb-6">Skills</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {SKILL_GROUPS.map((g) => (
              <div key={g.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="font-bold mb-3">{g.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {g.skills.map((skill) => (
                    <span key={skill} className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TERMINAL */}
        <section className="mx-auto max-w-6xl px-4 py-10">
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-black">
            <div className="bg-white/10 px-4 py-2 text-xs text-white/70">muatez@secure-node: ~/profile/summary.sh</div>
            <div className="p-5 font-mono text-sm text-green-400 space-y-2">
              {TERMINAL_TEXT.map((line) => <p key={line}>{line}</p>)}
            </div>
          </div>
        </section>

        {/* SOFT SKILLS */}
        <section className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold mb-6">Soft Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOFT_SKILLS.map((s) => (
              <div key={s.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-white/60">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <Templates />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </LangProvider>
  );
}
