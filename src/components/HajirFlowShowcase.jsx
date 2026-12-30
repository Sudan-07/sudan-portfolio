import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  MapPin,
  CalendarDays,
  Wallet,
  ShieldCheck,
  Database,
  Layers,
  Cpu,
  CheckCircle2,
} from 'lucide-react';
import { GithubIcon as Github } from './SocialIcons';
import { FLAGSHIP_PROJECT, MORE_PROJECTS } from '../data/portfolio';

const HIGHLIGHT_ICONS = [MapPin, CalendarDays, Wallet, ShieldCheck];

const TABS = [
  { id: 'overview', label: 'Key Features', icon: CheckCircle2 },
  { id: 'architecture', label: 'Architecture', icon: Layers },
  { id: 'logic', label: 'Core Logic', icon: Cpu },
  { id: 'schema', label: 'Database (6)', icon: Database },
];

export default function HajirFlowShowcase({ flagshipName }) {
  const [tab, setTab] = useState('overview');
  const shownTitle = (flagshipName || '').trim() || FLAGSHIP_PROJECT.title;
  const shownBadge = shownTitle
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase() || 'HF';

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-400">
            02 / Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Featured Work
          </h2>
        </div>
        <a
          href="https://github.com/Sudan-07"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--muted)] transition hover:text-[var(--text)]"
        >
          View all on GitHub
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </motion.div>

      {/* Flagship HajirFlow Card */}
      <motion.article
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.08 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/12 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

        {/* Header */}
        <div className="relative border-b border-[var(--border)] p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-blue-400">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                {FLAGSHIP_PROJECT.badge}
              </div>

              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 font-display text-lg font-extrabold text-white shadow-lg shadow-blue-600/25">
                  {shownBadge}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
                    {shownTitle}
                  </h3>
                  <p className="text-sm font-medium text-[var(--muted)]">
                    {FLAGSHIP_PROJECT.subtitle}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {FLAGSHIP_PROJECT.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {FLAGSHIP_PROJECT.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text)]/90"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-wrap gap-3 lg:w-auto">
              <a
                href={FLAGSHIP_PROJECT.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--text)] px-4 py-2.5 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90 sm:w-auto"
              >
                <Github className="h-4 w-4" />
                Source Code
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Interactive Tabs */}
          <div
            className="mt-7 grid grid-cols-2 gap-1.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-2"
            role="tablist"
            aria-label="HajirFlow details"
          >
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(id)}
                  className={`relative inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition sm:justify-start sm:gap-2 sm:px-4 sm:text-sm ${
                    active
                      ? 'text-[var(--text)]'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hf-tab"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)]"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab content */}
        <div className="relative min-h-[200px] p-5 sm:min-h-[240px] sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            {tab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid gap-4 sm:grid-cols-2"
              >
                {FLAGSHIP_PROJECT.highlights.map((item, idx) => {
                  const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-5 transition hover:border-blue-500/35"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-blue-400">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                            {item.label}
                          </p>
                          <h4 className="font-display text-sm font-bold text-[var(--text)]">
                            {item.title}
                          </h4>
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </motion.div>
            )}

            {tab === 'architecture' && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid gap-3 md:grid-cols-4"
              >
                {FLAGSHIP_PROJECT.architecture.map((node, idx) => (
                  <div
                    key={node.layer}
                    className="relative flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-5"
                  >
                    <div>
                      <span className="font-mono text-[11px] text-emerald-400">
                        0{idx + 1} · {node.layer}
                      </span>
                      <p className="mt-2 font-display text-sm font-bold text-[var(--text)]">
                        {node.stack}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                        {node.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {tab === 'logic' && (
              <motion.div
                key="logic"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid gap-6 lg:grid-cols-12"
              >
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
                  {FLAGSHIP_PROJECT.coreRules.map((rule) => (
                    <div
                      key={rule.label}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-4"
                    >
                      <p className="text-xs text-[var(--muted)]">{rule.label}</p>
                      <p className="mt-1.5 font-mono text-sm font-semibold text-[var(--text)]">
                        {rule.value}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 lg:col-span-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-blue-400">
                    Haversine Geofence Check
                  </p>
                  <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-[var(--muted)]">
                    <code>{`// Rejects check-ins beyond office radius
const R = 6371000; // meters
if (distance > allowed_radius_meters) {
  return res.status(400).json({ ... });
}
// Classify shift status
status = time <= shiftStart + grace
  ? 'Present'
  : 'Late';`}</code>
                  </pre>
                </div>
              </motion.div>
            )}

            {tab === 'schema' && (
              <motion.div
                key="schema"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
              >
                {FLAGSHIP_PROJECT.schema.map((table) => (
                  <div
                    key={table.name}
                    className="flex items-start gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/70 p-4"
                  >
                    <Database className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <div>
                      <p className="font-mono text-sm font-semibold text-[var(--text)]">
                        {table.name}
                      </p>
                      <p className="mt-1 text-xs text-[var(--muted)]">{table.note}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.article>

      {/* More projects slot */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {MORE_PROJECTS.map((proj) => (
          <a
            key={proj.title}
            href={proj.href}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:border-blue-500/40 md:col-span-2 sm:flex-row sm:items-center sm:p-7"
          >
            <div className="max-w-xl">
              <span className="font-mono text-[11px] uppercase tracking-wider text-blue-400">
                {proj.tag}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[var(--text)]">
                {proj.title}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--muted)]">{proj.description}</p>
            </div>
            <span className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition group-hover:border-blue-500/40 sm:mt-0">
              <Github className="h-4 w-4" />
              {proj.cta}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
