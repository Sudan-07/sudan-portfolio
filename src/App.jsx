import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Spotlight from './components/Spotlight';
import SiteBackdrop from './components/SiteBackdrop';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Hero from './components/Hero';
import BentoAbout from './components/BentoAbout';
import HajirFlowShowcase from './components/HajirFlowShowcase';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { PROFILE } from './data/portfolio';

const DEFAULT_PLAYGROUND = {
  varName: 'developer',
  name: PROFILE.name,
  degree: 'BCA (TU, Nepal)',
  focus: 'Full-Stack Web',
  flagship: 'HajirFlow',
  stack: ['React', 'Node', 'MySQL'],
  status: 'building',
};

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('sp_theme') || 'dark';
    }
    return 'dark';
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [playground, setPlayground] = useState(DEFAULT_PLAYGROUND);

  const isModified =
    playground.varName !== DEFAULT_PLAYGROUND.varName ||
    playground.name !== DEFAULT_PLAYGROUND.name ||
    playground.degree !== DEFAULT_PLAYGROUND.degree ||
    playground.focus !== DEFAULT_PLAYGROUND.focus ||
    playground.flagship !== DEFAULT_PLAYGROUND.flagship ||
    playground.status !== DEFAULT_PLAYGROUND.status ||
    playground.stack.some((s, i) => s !== DEFAULT_PLAYGROUND.stack[i]);

  const updatePlayground = useCallback((field, value) => {
    setPlayground((prev) => ({ ...prev, [field]: value }));
  }, []);

  const resetPlayground = useCallback(() => {
    setPlayground(DEFAULT_PLAYGROUND);
    setToast("Restored Sudan's profile");
    setTimeout(() => setToast((curr) => (curr === "Restored Sudan's profile" ? '' : curr)), 2200);
  }, []);

  const handleHeroReveal = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('sp_theme', theme);
  }, [theme]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? '' : curr)), 2400);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handlePaletteClose = useCallback((mode) => {
    if (mode === 'toggle') setPaletteOpen((prev) => !prev);
    else setPaletteOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
        <CustomCursor />
        <Spotlight />
        <SiteBackdrop show={heroRevealed} />
        <div className="relative z-10">
          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenCommand={() => setPaletteOpen(true)}
            displayName={playground.name}
          />
          <main>
            <Hero
              onToast={showToast}
              onReveal={handleHeroReveal}
              playground={playground}
              onUpdatePlayground={updatePlayground}
              onResetPlayground={resetPlayground}
              isModified={isModified}
            />
            <BentoAbout playground={playground} isModified={isModified} />
            <HajirFlowShowcase flagshipName={playground.flagship} />
            <Journey />
            <Contact onToast={showToast} />
          </main>
          <Footer displayName={playground.name} />
        </div>

        <CommandPalette
          open={paletteOpen}
          onClose={handlePaletteClose}
          theme={theme}
          onToggleTheme={toggleTheme}
          onToast={showToast}
        />

        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 py-2 text-xs font-medium text-[var(--text)] shadow-xl"
            >
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
