import { motion } from 'framer-motion';
import { Code2, GraduationCap, ShieldCheck, Sparkles, Cloud } from 'lucide-react';
import { PROFILE, TECH_STACK } from '../data/portfolio';

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.12 },
  transition: { duration: 0.45 },
};

export default function BentoAbout({ playground, isModified }) {
  const degreeText = (playground?.degree || '').trim() || 'BCA (TU, Nepal)';
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20">
      <motion.div {...fadeUp} className="mb-10">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-400">
          01 / About
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
          Simple thinking, reliable software.
        </h2>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-12">
        {/* Main bio card */}
        <motion.div
          {...fadeUp}
          className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 md:col-span-7"
        >
          <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] text-blue-400">
            <Code2 className="h-5 w-5" />
          </div>
          <h3 className="font-display text-xl font-bold text-[var(--text)]">
            Developer focused on real-world workflows
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            I&apos;m a <strong className="font-semibold text-[var(--text)]">BCA student</strong>{' '}
            based in Nepal who enjoys taking messy, manual processes — like office attendance,
            leave approvals, and payroll — and turning them into clean web applications people
            actually understand and enjoy using.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            My goal is straightforward: write understandable code, design uncluttered interfaces,
            and ship fast, reliable web experiences under{' '}
            <span className="font-mono text-xs text-emerald-400">{PROFILE.domain}</span>.
          </p>
        </motion.div>

        {/* Education card */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 md:col-span-5"
        >
          <div>
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] text-emerald-400">
              <GraduationCap className="h-5 w-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-[var(--text)]">
              {isModified ? degreeText : 'Bachelor in Computer Applications'}
            </h3>
            <p className="mt-1.5 text-sm text-[var(--muted)]">
              {isModified ? (playground?.focus || 'Full-Stack Web') : 'Tribhuvan University · Nepal'}
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {['Web Technologies', 'DBMS / SQL', 'System Design', 'Software Engineering'].map(
              (topic) => (
                <span
                  key={topic}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs font-medium text-[var(--muted)]"
                >
                  {topic}
                </span>
              )
            )}
          </div>
        </motion.div>

        {/* Tech stack card */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 md:col-span-8"
        >
          <div className="mb-5">
            <h3 className="font-display text-lg font-bold text-[var(--text)]">
              Tech Stack I Build With
            </h3>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-2.5">
            {TECH_STACK.map((item) => (
              <div
                key={item.name}
                className="group flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text)] transition hover:border-blue-500/40 hover:-translate-y-0.5 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80 transition group-hover:bg-blue-400" />
                <span>{item.name}</span>
                <span className="hidden font-mono text-[10px] text-[var(--muted)] sm:inline">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick principles card */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="grid gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 md:col-span-4"
        >
          {[
            { icon: Sparkles, title: 'Minimal UX', desc: 'Clean layouts, fast load, zero clutter.' },
            { icon: ShieldCheck, title: 'Secure Auth', desc: 'JWT sessions, hashed passwords, RBAC.' },
            { icon: Cloud, title: 'Production Ready', desc: 'Fast loading, HTTPS, and responsive UI.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-3.5"
            >
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
              <div>
                <p className="text-sm font-semibold text-[var(--text)]">{title}</p>
                <p className="text-xs text-[var(--muted)]">{desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
