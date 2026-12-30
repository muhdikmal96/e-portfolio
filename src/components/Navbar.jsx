import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolio';

const navLinks = [
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'qa-testing', label: 'QA', href: '#qa-testing' },
  { id: 'skills', label: 'Stack', href: '#skills' },
  { id: 'education', label: 'Journey', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [dark, setDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6">
      <div className="relative mx-auto flex h-14 max-w-5xl items-center justify-between overflow-hidden rounded-2xl border border-line bg-surface/80 px-3.5 shadow-lg shadow-black/5 backdrop-blur-xl dark:shadow-black/30">
        {/* Left: Compact Avatar + Name */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-xl pr-2 text-sm font-semibold text-ink"
        >
          <img
            src={profile.portrait}
            alt={profile.shortName}
            className="h-8 w-8 rounded-lg object-cover object-top ring-1 ring-line transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-sm font-bold tracking-tight transition-colors group-hover:text-accent">
            {profile.shortName}
          </span>
        </a>

        {/* Center: Floating Hover-Pill Nav */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
          onMouseLeave={() => setHoveredId(null)}
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onMouseEnter={() => setHoveredId(link.id)}
              className="relative rounded-xl px-3.5 py-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              {hoveredId === link.id && (
                <motion.span
                  layoutId="nav-hover-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-elevated"
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </a>
          ))}
        </nav>

        {/* Right: Theme Toggle + Mobile Menu */}
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-elevated/80 text-muted transition-colors hover:border-accent/50 hover:text-ink"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dark ? 'sun' : 'moon'}
                initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.16 }}
              >
                {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-elevated/80 text-muted md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Hairline Scroll Progress */}
        <motion.div
          style={{ scaleX }}
          className="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-accent"
          aria-hidden="true"
        />
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-line bg-surface/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-elevated hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
