import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Copy,
  Check,
} from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './SocialIcons';
import { PROFILE } from '../data/portfolio';
import LiveCodeCard from './LiveCodeCard';

function useTypewriter(fullText, { speed = 24, startDelay = 20, pauseAfter = 13 } = {}) {
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(prefersReduced ? fullText.length : 0);

  useEffect(() => {
    if (prefersReduced) {
      setCount(fullText.length);
      return;
    }

    let timer;
    let index = 0;

    const step = () => {
      index += 1;
      setCount(index);
      if (index < fullText.length) {
        const delay = index === pauseAfter ? 65 : speed + (index % 3 === 0 ? 5 : -3);
        timer = setTimeout(step, delay);
      }
    };

    timer = setTimeout(step, startDelay);
    return () => clearTimeout(timer);
  }, [fullText, speed, startDelay, pauseAfter, prefersReduced]);

  return { count, done: count >= fullText.length };
}

export default function Hero({
  onToast,
  onReveal,
  playground,
  onUpdatePlayground,
  onResetPlayground,
  isModified,
}) {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const displayName = playground.name.trim() || PROFILE.name;
  const [firstName = '', ...restNames] = displayName.split(/\s+/);
  const lastName = restNames.join(' ');
  const prefix = "Hi, I'm ";
  const line1 = `${prefix}${firstName}`;
  const line2 = lastName ? `${lastName}.` : '.';

  // Typewriter runs once on initial load for Sudan's default name, then updates instantaneously when edited
  const initialFullHeading = `${prefix}${PROFILE.name}.`;
  const [initialFirst = '', ...initialRest] = PROFILE.name.split(' ');
  const initialLine1 = `${prefix}${initialFirst}`;
  const { count, done } = useTypewriter(initialFullHeading, {
    speed: 24,
    startDelay: 20,
    pauseAfter: initialLine1.length,
  });

  // Hide blinking caret shortly after typing finishes for a clean final state
  const [showCaret, setShowCaret] = useState(true);
  useEffect(() => {
    if (!done) {
      setShowCaret(true);
      return;
    }
    if (prefersReduced) {
      setShowCaret(false);
      return;
    }
    const id = setTimeout(() => setShowCaret(false), 800);
    return () => clearTimeout(id);
  }, [done, prefersReduced]);

  // Reveal surrounding content as line 1 finishes (~0.28s) so screen never feels empty
  const reveal = prefersReduced || count >= initialLine1.length;

  useEffect(() => {
    if (reveal) onReveal?.();
  }, [reveal, onReveal]);

  const initialLast = initialRest.join(' ');
  const initialLine2Start = initialLine1.length + (initialLast ? 1 : 0);

  const typedPrefix = done ? prefix : prefix.slice(0, Math.min(count, prefix.length));
  const typedFirst = done
    ? firstName
    : count > prefix.length
      ? initialFirst.slice(0, Math.min(count - prefix.length, initialFirst.length))
      : '';
  const showLine2 = done
    ? Boolean(lastName)
    : Boolean(initialLast) && count > initialLine1.length;
  const typedLast = done
    ? lastName
    : showLine2 && count > initialLine2Start
      ? initialLast.slice(0, Math.min(count - initialLine2Start, initialLast.length))
      : '';
  const typedDot = done ? '.' : count >= initialFullHeading.length ? '.' : '';

  const stackList = playground.stack.map((s) => s.trim()).filter(Boolean);
  const formattedStack =
    stackList.length >= 2
      ? `${stackList.slice(0, -1).join(', ')}, and ${stackList[stackList.length - 1]}`
      : stackList[0] || 'React, Node.js, and MySQL';
  const degreeLabel = playground.degree.trim() || 'BCA (TU, Nepal)';
  const focusLabel = playground.focus.trim() || 'Full-Stack Web';
  const flagshipLabel = playground.flagship.trim() || 'HajirFlow';
  const statusLabel = playground.status.trim() || 'building';
  const varLabel = playground.varName.trim() || 'developer';
  const badgeText = isModified ? `${varLabel} · ${statusLabel}` : PROFILE.availability;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    onToast?.('Email copied to clipboard');
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="top"
      className="relative flex w-full items-center lg:min-h-[92vh]"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-9 px-4 pb-12 pt-24 sm:gap-12 sm:px-6 sm:pb-16 sm:pt-32 lg:grid-cols-12">
        {/* Left copy */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--muted)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{badgeText}</span>
          </motion.div>

          <h1 className="relative font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[var(--text)] sm:text-6xl lg:text-[4rem]">
            {/* Invisible two-line text reserves exact height so nothing jumps while typing */}
            <span className="invisible block select-none" aria-hidden="true">
              {line1}
              {lastName && (
                <>
                  <br />
                  {line2}
                </>
              )}
            </span>
            <span className="sr-only">{`${prefix}${displayName}.`}</span>
            <span className="absolute inset-0 block" aria-hidden="true">
              {typedPrefix}
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                {typedFirst}
              </span>
              {showLine2 && (
                <>
                  <br />
                  <span className="bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent">
                    {typedLast}
                  </span>
                </>
              )}
              {typedDot}
              <span
                className={`ml-1 inline-block h-[0.82em] w-[3px] translate-y-[0.06em] rounded-full bg-gradient-to-b from-blue-400 to-emerald-400 align-baseline transition-opacity duration-500 sm:w-[4px] ${
                  showCaret ? 'typing-caret opacity-100' : 'opacity-0'
                }`}
              />
            </span>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="mt-4 font-display text-xl font-semibold text-[var(--text)]/90 sm:text-2xl"
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.3, delay: reveal ? 0.04 : 0, ease: 'easeOut' }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)]"
          >
            {isModified ? (
              <>
                <strong className="font-semibold text-[var(--text)]">{degreeLabel}</strong> —
                focused on{' '}
                <strong className="font-semibold text-[var(--text)]">{focusLabel}</strong>.
                Building{' '}
                <span className="font-medium text-blue-400">{flagshipLabel}</span> and minimal,
                reliable applications using{' '}
                <span className="font-medium text-[var(--text)]">{formattedStack}</span>.
              </>
            ) : (
              PROFILE.summary
            )}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.3, delay: reveal ? 0.08 : 0, ease: 'easeOut' }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-5 py-3 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90"
            >
              View {flagshipLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--border-strong)]"
            >
              Get in Touch
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-xl border border-transparent px-3.5 py-3 font-mono text-xs text-[var(--muted)] transition hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied ? 'Copied!' : 'Copy email'}
            </button>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={reveal ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.28, delay: reveal ? 0.12 : 0, ease: 'easeOut' }}
            className="mt-8 flex flex-wrap items-center gap-4 text-sm text-[var(--muted)]"
          >
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--text)]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--text)]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex max-w-full items-center gap-1.5 break-all transition hover:text-[var(--text)]"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>
          </motion.div>
        </div>

        {/* Right live editable profile card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.98 }}
          animate={reveal ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 14, scale: 0.98 }}
          transition={{ duration: 0.36, delay: reveal ? 0.05 : 0, ease: 'easeOut' }}
          className="min-w-0 lg:col-span-5"
        >
          <LiveCodeCard
            playground={playground}
            onChange={onUpdatePlayground}
            onReset={onResetPlayground}
            isModified={isModified}
          />
        </motion.div>
      </div>
    </section>
  );
}
