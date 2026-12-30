import { motion } from 'framer-motion';
import { JOURNEY } from '../data/portfolio';

export default function Journey() {
  return (
    <section id="journey" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="mb-10"
      >
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-indigo-400">
          03 / Journey
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
          Learning &amp; Building
        </h2>
      </motion.div>

      <div className="relative space-y-4 border-l border-[var(--border)] pl-6 sm:pl-8">
        {JOURNEY.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
          >
            <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-[var(--bg)] bg-emerald-400 sm:-left-[39px]" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-[var(--text)]">
                {item.title}
              </h3>
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-0.5 font-mono text-xs text-[var(--muted)]">
                {item.period}
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-blue-400">{item.place}</p>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
