import { useEffect, useState } from 'react';
import { MapPin, Clock, Terminal, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

function useNepalTime() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('UTC+5:45');
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

/**
 * True pixel-exact auto-sizing inline input using CSS inline-grid sizer.
 * Never clips wide/narrow characters or padding in any font.
 */
function InlineCodeInput({
  value,
  onChange,
  ariaLabel,
  className = '',
  maxLength = 32,
  placeholder = '...',
}) {
  return (
    <span className="relative inline-block align-baseline">
      <span
        aria-hidden="true"
        className="invisible inline-block whitespace-pre font-mono text-[11.5px] leading-[1.6] sm:text-[12.5px]"
      >
        {value || placeholder}
      </span>
      <input
        type="text"
        size={1}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-label={ariaLabel}
        spellCheck={false}
        className={`absolute inset-0 m-0 h-full w-full min-w-0 bg-transparent p-0 font-mono text-[11.5px] leading-[1.6] sm:text-[12.5px] border-b border-dashed border-transparent transition-colors hover:border-[var(--border-strong)] focus:border-emerald-400 focus:outline-none ${className}`}
      />
    </span>
  );
}

export default function LiveCodeCard({
  playground,
  onChange,
  onReset,
  isModified,
}) {
  const nepalTime = useNepalTime();

  const updateStackItem = (idx, nextValue) => {
    const nextStack = playground.stack.map((item, i) => (i === idx ? nextValue : item));
    onChange('stack', nextStack);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-2xl shadow-black/20 sm:p-6">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl" />

      {/* Header bar */}
      <div className="relative flex items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-[var(--muted)]">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span className="truncate">{PROFILE.domain}</span>
        </div>

        <div className="flex items-center gap-2.5">
          {isModified && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-400 transition hover:bg-emerald-500/20"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
        </div>
      </div>

      {/* Editable JS object */}
      <div className="code-scroll relative mt-4 overflow-x-auto font-mono text-[11.5px] leading-[1.85] text-[var(--muted)] sm:mt-5 sm:text-[12.5px]">
        <div className="whitespace-nowrap">
          <span className="text-indigo-400">const</span>{' '}
          <InlineCodeInput
            value={playground.varName}
            onChange={(val) => onChange('varName', val.replace(/\s+/g, ''))}
            ariaLabel="Edit variable name"
            maxLength={20}
            placeholder="developer"
            className="text-[var(--text)]"
          />{' '}
          <span>= {'{'}</span>
        </div>

        <div className="whitespace-nowrap pl-4">
          <span>name: </span>
          <span className="text-emerald-400">&quot;</span>
          <InlineCodeInput
            value={playground.name}
            onChange={(val) => onChange('name', val)}
            ariaLabel="Edit displayed name"
            maxLength={30}
            placeholder="Your Name"
            className="text-emerald-400"
          />
          <span className="text-emerald-400">&quot;</span>,
        </div>

        <div className="whitespace-nowrap pl-4">
          <span>degree: </span>
          <span className="text-emerald-400">&quot;</span>
          <InlineCodeInput
            value={playground.degree}
            onChange={(val) => onChange('degree', val)}
            ariaLabel="Edit degree"
            maxLength={34}
            placeholder="Your Degree"
            className="text-emerald-400"
          />
          <span className="text-emerald-400">&quot;</span>,
        </div>

        <div className="whitespace-nowrap pl-4">
          <span>focus: </span>
          <span className="text-emerald-400">&quot;</span>
          <InlineCodeInput
            value={playground.focus}
            onChange={(val) => onChange('focus', val)}
            ariaLabel="Edit focus area"
            maxLength={28}
            placeholder="Full-Stack Web"
            className="text-emerald-400"
          />
          <span className="text-emerald-400">&quot;</span>,
        </div>

        <div className="whitespace-nowrap pl-4">
          <span>flagship: </span>
          <span className="text-blue-400">&quot;</span>
          <InlineCodeInput
            value={playground.flagship}
            onChange={(val) => onChange('flagship', val)}
            ariaLabel="Edit flagship project name"
            maxLength={24}
            placeholder="Project"
            className="text-blue-400"
          />
          <span className="text-blue-400">&quot;</span>,
        </div>

        <div className="whitespace-nowrap pl-4">
          <span>stack: [</span>
          {playground.stack.map((tech, idx) => (
            <span key={idx}>
              <span className="text-amber-400">&quot;</span>
              <InlineCodeInput
                value={tech}
                onChange={(val) => updateStackItem(idx, val)}
                ariaLabel={`Edit stack item ${idx + 1}`}
                maxLength={16}
                placeholder="Tech"
                className="text-amber-400"
              />
              <span className="text-amber-400">&quot;</span>
              {idx < playground.stack.length - 1 ? <span>, </span> : null}
            </span>
          ))}
          <span>],</span>
        </div>

        <div className="whitespace-nowrap pl-4">
          <span>status: </span>
          <span className="text-emerald-400">&quot;</span>
          <InlineCodeInput
            value={playground.status}
            onChange={(val) => onChange('status', val)}
            ariaLabel="Edit status"
            maxLength={22}
            placeholder="building"
            className="text-emerald-400"
          />
          <span className="text-emerald-400">&quot;</span>
        </div>

        <div>{'};'}</div>
      </div>

      {/* Bottom stats */}
      <div className="relative mt-5 grid grid-cols-2 gap-2.5 border-t border-[var(--border)] pt-4 sm:mt-6 sm:gap-3">
        <div className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-2.5 sm:p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--muted)]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-400" />
            Location
          </div>
          <p className="mt-1 whitespace-nowrap font-display text-xs font-semibold text-[var(--text)] sm:text-sm">
            Nepal · NPT
          </p>
        </div>
        <div className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 p-2.5 sm:p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--muted)]">
            <Clock className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            Local Time
          </div>
          <p className="mt-1 whitespace-nowrap font-mono text-xs font-semibold text-[var(--text)] sm:text-sm">
            {nepalTime || '--:--:--'}
          </p>
        </div>
      </div>
    </div>
  );
}
