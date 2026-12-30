import { motion, useReducedMotion } from 'framer-motion';

function ReactMark({ color }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill={color} />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke={color} strokeWidth="1.5" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4"
        stroke={color}
        strokeWidth="1.5"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4"
        stroke={color}
        strokeWidth="1.5"
        transform="rotate(120 12 12)"
      />
    </svg>
  );
}

/**
 * Whisper-subtle ambient blurred tech tiles spread across the entire site viewport.
 * Fades in gently right in sync with the Hero reveal so the whole page feels cohesive.
 */
const AMBIENT_ITEMS = [
  {
    id: 'html',
    badge: 'HTML',
    mark: '</>',
    accent: '#F97316',
    position: 'top-[14%] left-[3%] sm:left-[5%]',
    size: 'px-3 py-2 sm:px-3.5 sm:py-2.5',
    rotate: -12,
    blur: 'blur-[2.8px]',
    opacityClass: 'opacity-[0.17] dark:opacity-[0.13]',
    duration: 14,
    y: [-8, 10, -8],
    delay: 0.0,
  },
  {
    id: 'js',
    badge: 'JavaScript',
    mark: 'JS',
    accent: '#FACC15',
    position: 'top-[11%] left-[44%] hidden sm:block',
    size: 'px-3 py-2 sm:px-3.5 sm:py-2.5',
    rotate: 8,
    blur: 'blur-[3px]',
    opacityClass: 'opacity-[0.16] dark:opacity-[0.12]',
    duration: 15,
    y: [-9, 8, -9],
    delay: 0.25,
  },
  {
    id: 'react',
    badge: 'React',
    mark: 'react',
    accent: '#22D3EE',
    position: 'top-[12%] right-[4%] sm:right-[7%]',
    size: 'px-3 py-2 sm:px-3.5 sm:py-2.5',
    rotate: 11,
    blur: 'blur-[2.6px]',
    opacityClass: 'opacity-[0.17] dark:opacity-[0.13]',
    duration: 16,
    y: [-8, 10, -8],
    delay: 0.12,
  },
  {
    id: 'sql',
    badge: 'MySQL',
    mark: 'SQL',
    accent: '#60A5FA',
    position: 'top-[42%] left-[1%] hidden lg:block',
    size: 'px-3 py-2',
    rotate: -8,
    blur: 'blur-[4px]',
    opacityClass: 'opacity-[0.14] dark:opacity-[0.10]',
    duration: 18,
    y: [7, -9, 7],
    delay: 0.4,
  },
  {
    id: 'tailwind',
    badge: 'Tailwind',
    mark: 'TW',
    accent: '#38BDF8',
    position: 'top-[46%] right-[1.5%] hidden md:block',
    size: 'px-3 py-2',
    rotate: 7,
    blur: 'blur-[3.8px]',
    opacityClass: 'opacity-[0.14] dark:opacity-[0.10]',
    duration: 17,
    y: [-7, 9, -7],
    delay: 0.35,
  },
  {
    id: 'css',
    badge: 'CSS',
    mark: '{ }',
    accent: '#38BDF8',
    position: 'bottom-[14%] left-[2.5%] sm:left-[5%]',
    size: 'px-3 py-2 sm:px-3.5 sm:py-2.5',
    rotate: 9,
    blur: 'blur-[3.2px]',
    opacityClass: 'opacity-[0.16] dark:opacity-[0.12]',
    duration: 15.5,
    y: [9, -9, 9],
    delay: 0.2,
  },
  {
    id: 'ts',
    badge: 'TypeScript',
    mark: 'TS',
    accent: '#3B82F6',
    position: 'bottom-[9%] left-[41%] hidden sm:block',
    size: 'px-3.5 py-2.5',
    rotate: -7,
    blur: 'blur-[2.8px]',
    opacityClass: 'opacity-[0.17] dark:opacity-[0.13]',
    duration: 14.5,
    y: [8, -8, 8],
    delay: 0.3,
  },
  {
    id: 'node',
    badge: 'Node.js',
    mark: 'NJ',
    accent: '#10B981',
    position: 'bottom-[12%] right-[3.5%] sm:right-[6%]',
    size: 'px-3 py-2 sm:px-3.5 sm:py-2.5',
    rotate: -10,
    blur: 'blur-[3px]',
    opacityClass: 'opacity-[0.16] dark:opacity-[0.12]',
    duration: 16.5,
    y: [8, -10, 8],
    delay: 0.18,
  },
  {
    id: 'git',
    badge: 'Git',
    mark: 'git',
    accent: '#FB923C',
    position: 'top-[69%] left-[2%] hidden xl:block',
    size: 'px-2.5 py-1.5',
    rotate: -11,
    blur: 'blur-[4.2px]',
    opacityClass: 'opacity-[0.13] dark:opacity-[0.09]',
    duration: 19,
    y: [-6, 8, -6],
    delay: 0.5,
  },
  {
    id: 'express',
    badge: 'Express',
    mark: 'ex',
    accent: '#A78BFA',
    position: 'top-[28%] right-[2%] hidden xl:block',
    size: 'px-2.5 py-1.5',
    rotate: -6,
    blur: 'blur-[4.2px]',
    opacityClass: 'opacity-[0.13] dark:opacity-[0.09]',
    duration: 18.5,
    y: [6, -8, 6],
    delay: 0.45,
  },
];

export default function SiteBackdrop({ show = true }) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Ultra-soft ambient color washes */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="absolute left-[14%] top-[16%] h-80 w-80 rounded-full bg-blue-500/6 blur-[110px]"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: show ? 1 : 0 }}
        transition={{ duration: 1.4, ease: 'easeOut', delay: 0.1 }}
        className="absolute bottom-[14%] right-[16%] h-80 w-80 rounded-full bg-emerald-500/6 blur-[110px]"
      />

      {AMBIENT_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          initial={
            prefersReduced
              ? { opacity: show ? 1 : 0, rotate: item.rotate }
              : { opacity: 0, scale: 0.9, rotate: item.rotate }
          }
          animate={
            prefersReduced
              ? { opacity: show ? 1 : 0, rotate: item.rotate }
              : show
                ? {
                    opacity: 1,
                    scale: 1,
                    y: item.y,
                    rotate: [item.rotate, item.rotate + 2.5, item.rotate],
                  }
                : { opacity: 0, scale: 0.9, rotate: item.rotate }
          }
          transition={
            prefersReduced
              ? { duration: 0.6 }
              : {
                  opacity: { duration: 0.7, delay: item.delay * 0.4, ease: 'easeOut' },
                  scale: { duration: 0.7, delay: item.delay * 0.4, ease: 'easeOut' },
                  y: {
                    duration: item.duration,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: item.delay,
                  },
                  rotate: {
                    duration: item.duration * 1.25,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: item.delay,
                  },
                }
          }
          className={`absolute ${item.position}`}
        >
          <div className={`${item.blur} ${item.opacityClass}`}>
            <div
              className={`flex items-center gap-2 rounded-2xl border backdrop-blur-md ${item.size}`}
              style={{
                background: `color-mix(in srgb, ${item.accent} 10%, var(--surface))`,
                borderColor: `color-mix(in srgb, ${item.accent} 28%, var(--border))`,
                boxShadow: `0 12px 36px -14px color-mix(in srgb, ${item.accent} 34%, transparent)`,
              }}
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-lg font-mono text-[11px] font-bold tracking-tight sm:h-8 sm:w-8 sm:text-xs"
                style={{
                  backgroundColor: `color-mix(in srgb, ${item.accent} 16%, transparent)`,
                  color: item.accent,
                }}
              >
                {item.mark === 'react' ? <ReactMark color={item.accent} /> : item.mark}
              </span>
              <span className="font-display text-xs font-bold tracking-tight text-[var(--text)] sm:text-sm">
                {item.badge}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
