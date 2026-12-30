import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ArrowUpRight,
  Copy,
  Sun,
  Moon,
  User,
  Layers,
  Milestone,
  Mail,
  Globe,
  Check,
} from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './SocialIcons';
import { PROFILE } from '../data/portfolio';

export default function CommandPalette({ open, onClose, theme, onToggleTheme, onToast }) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else onClose('toggle');
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const actions = useMemo(
    () => [
      {
        id: 'about',
        group: 'Navigate',
        label: 'About & Tech Stack',
        icon: User,
        run: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'projects',
        group: 'Navigate',
        label: 'Projects — HajirFlow Case Study',
        icon: Layers,
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'journey',
        group: 'Navigate',
        label: 'Education & Journey',
        icon: Milestone,
        run: () => {
          document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'contact',
        group: 'Navigate',
        label: 'Send a Message',
        icon: Mail,
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.email})`,
        icon: copied ? Check : Copy,
        run: async () => {
          await navigator.clipboard.writeText(PROFILE.email);
          setCopied(true);
          onToast?.('Email copied to clipboard');
          setTimeout(() => setCopied(false), 1500);
          onClose();
        },
      },
      {
        id: 'theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'hajirflow',
        group: 'Links',
        label: 'HajirFlow Source Code',
        icon: Globe,
        external: true,
        run: () => {
          window.open(PROFILE.links.hajirflow, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'github',
        group: 'Links',
        label: 'GitHub (@Sudan-07)',
        icon: Github,
        external: true,
        run: () => {
          window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'linkedin',
        group: 'Links',
        label: 'LinkedIn (poudelsudan)',
        icon: Linkedin,
        external: true,
        run: () => {
          window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [copied, onClose, onToast, onToggleTheme, theme]
  );

  const filtered = actions.filter(
    (a) =>
      a.label.toLowerCase().includes(query.toLowerCase()) ||
      a.group.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onClose()}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--muted)]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, copy email, or open links..."
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-[var(--muted)]">
                  No matches found.
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-[var(--text)] transition hover:bg-[var(--surface)]"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-[var(--muted)]" />
                        <span>{item.label}</span>
                      </span>
                      <span className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted)]">
                        {item.group}
                        {item.external && <ArrowUpRight className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
