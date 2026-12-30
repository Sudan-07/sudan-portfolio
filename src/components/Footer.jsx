import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Footer({ displayName }) {
  const shownName = (displayName || '').trim() || PROFILE.name;
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center text-xs text-[var(--muted)] sm:flex-row sm:px-6 sm:text-left">
        <p>
          © {new Date().getFullYear()} <span className="font-semibold text-[var(--text)]">{shownName}</span> ·{' '}
          <span className="font-mono">{PROFILE.domain}</span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <span className="font-mono">Built with React · Tailwind · Framer Motion</span>
          <a
            href="#top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition hover:border-[var(--border-strong)]"
            aria-label="Back to top"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
