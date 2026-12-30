import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Mail,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  AlertCircle,
} from 'lucide-react';
import {
  GithubIcon as Github,
  LinkedinIcon as Linkedin,
  FacebookIcon as Facebook,
} from './SocialIcons';
import { PROFILE } from '../data/portfolio';

function CascadingBlocks() {
  const delays = [0, 0.14, 0.28, 0.14];
  return (
    <span className="grid h-4 w-4 grid-cols-2 gap-[2.5px]" aria-hidden="true">
      {delays.map((delay, i) => (
        <motion.span
          key={i}
          className="rounded-[2.5px] bg-current"
          animate={{
            scale: [1, 0.45, 1],
            opacity: [1, 0.35, 1],
          }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: 'easeInOut',
            delay,
          }}
        />
      ))}
    </span>
  );
}

function AnimatedCheck() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <motion.path
        d="M5 12.5l4.5 4.5L19 7.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      />
    </svg>
  );
}

export default function Contact({ onToast }) {
  const [form, setForm] = useState({ name: '', email: '', message: '', botcheck: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [buttonState, setButtonState] = useState('idle'); // idle | sending | sent
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (buttonState !== 'sent') return;
    const id = setTimeout(() => setButtonState('idle'), 3000);
    return () => clearTimeout(id);
  }, [buttonState]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    onToast?.('Email copied to clipboard');
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botcheck) return; // Honeypot spam trap

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Please fill in your name, email, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    // Require Web3Forms key for direct inbox delivery (never hijack the visitor's Mail app).
    if (!PROFILE.web3formsKey) {
      setStatus('error');
      setFeedback(
        'Direct email sending is not configured yet. Add your free VITE_WEB3FORMS_KEY in .env and restart the dev server.'
      );
      return;
    }

    setStatus('sending');
    setButtonState('sending');
    setFeedback('');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: PROFILE.web3formsKey,
          subject: `New portfolio message from ${form.name.trim()}`,
          from_name: `${PROFILE.domain} Portfolio`,
          replyto: form.email.trim(),
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setButtonState('sent');
        setFeedback('Message sent! I will get back to you via email soon.');
        setForm({ name: '', email: '', message: '', botcheck: '' });
        onToast?.('Message sent!');
      } else {
        throw new Error(data.message || 'Submission failed.');
      }
    } catch {
      setStatus('error');
      setButtonState('idle');
      setFeedback(
        `Could not send right now. Please try again or email ${PROFILE.email}.`
      );
    }
  };

  const socials = [
    { label: 'GitHub', value: '@Sudan-07', href: PROFILE.links.github, icon: Github },
    { label: 'LinkedIn', value: 'in/poudelsudan', href: PROFILE.links.linkedin, icon: Linkedin },
    { label: 'Facebook', value: 'Sudan Poudel', href: PROFILE.links.facebook, icon: Facebook },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.45 }}
        className="grid gap-8 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-10 lg:grid-cols-12"
      >
        {/* Left info */}
        <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-emerald-400">
              04 / Contact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Let&apos;s build something useful.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Have a project in mind, need a custom web system, or want to collaborate? Send a
              message
              and it will go straight to my inbox.
            </p>

            {/* Copyable Email Card */}
            <div className="mt-6 flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-blue-400">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="truncate font-mono text-xs font-medium text-[var(--text)] sm:text-sm">
                  {PROFILE.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--text)] transition hover:border-blue-500/40"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-2.5">
            {socials.map(({ label, value, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-4 py-3 text-sm transition hover:border-[var(--border-strong)]"
              >
                <span className="flex items-center gap-3 font-medium text-[var(--text)]">
                  <Icon className="h-4 w-4 text-[var(--muted)] transition group-hover:text-[var(--text)]" />
                  {label}
                </span>
                <span className="flex items-center gap-1 font-mono text-xs text-[var(--muted)]">
                  {value}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Right form */}
        <form onSubmit={handleSubmit} className="min-w-0 space-y-4 lg:col-span-7" noValidate>
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            checked={Boolean(form.botcheck)}
            onChange={(e) => setForm({ ...form, botcheck: e.target.checked ? '1' : '' })}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-[var(--muted)]">
                Your Name
              </span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ram Sharma"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 transition focus:border-blue-500 focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-[var(--muted)]">
                Email Address
              </span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 transition focus:border-blue-500 focus:outline-none"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-[var(--muted)]">
              Message
            </span>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project, question, or opportunity..."
              className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)]/60 transition focus:border-blue-500 focus:outline-none"
            />
          </label>

          {feedback && (
            <div
              className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium ${
                status === 'success'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                  : 'border-red-500/30 bg-red-500/10 text-red-400'
              }`}
            >
              {status === 'success' ? (
                <Check className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{feedback}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={buttonState === 'sending'}
            className={`group relative inline-flex h-12 w-full min-w-[172px] items-center justify-center overflow-hidden rounded-xl px-6 text-sm font-semibold transition-all duration-300 sm:w-auto ${
              buttonState === 'sent'
                ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
                : 'bg-[var(--text)] text-[var(--bg)] hover:opacity-95'
            } ${buttonState === 'sending' ? 'cursor-wait' : ''}`}
          >
            {/* Subtle shimmer sweep & progress bar while sending */}
            {buttonState === 'sending' && (
              <>
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
                  animate={{ x: ['-120%', '120%'] }}
                  transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-1/2 rounded-full bg-gradient-to-r from-blue-400 via-emerald-400 to-indigo-400"
                  animate={{ x: ['-100%', '220%'] }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                />
              </>
            )}

            <AnimatePresence mode="wait" initial={false}>
              {buttonState === 'sending' && (
                <motion.span
                  key="sending"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="relative z-10 inline-flex items-center gap-2.5"
                >
                  <CascadingBlocks />
                  <span className="inline-flex items-center gap-0.5">
                    Sending
                    {[0, 0.16, 0.32].map((d, i) => (
                      <motion.span
                        key={i}
                        animate={{ opacity: [0.25, 1, 0.25] }}
                        transition={{ duration: 1, repeat: Infinity, delay: d }}
                      >
                        .
                      </motion.span>
                    ))}
                  </span>
                </motion.span>
              )}

              {buttonState === 'sent' && (
                <motion.span
                  key="sent"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 inline-flex items-center gap-2"
                >
                  <AnimatedCheck />
                  Message Sent
                </motion.span>
              )}

              {buttonState === 'idle' && (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="relative z-10 inline-flex items-center gap-2"
                >
                  <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  Send Message
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </form>
      </motion.div>
    </section>
  );
}
