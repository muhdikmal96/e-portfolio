import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Terminal,
  Server,
  ShieldCheck,
  MapPin,
  Calendar,
  X,
} from 'lucide-react';
import { profile } from '../data/portfolio';

const easeOutExpo = [0.16, 1, 0.3, 1];

const workbenchTabs = [
  {
    id: 'qa',
    label: 'QA Track',
    icon: ShieldCheck,
    badge: 'Software QA Focus',
    title: 'UAT, Playwright, Postman & QA Docs',
    description:
      'Served as an independent QA tester evaluating CEMS, co-authored STD/STR & test cases for Team PYXIS, and earned verified Playwright & Postman credentials.',
    specs: [
      { key: 'Manual & UAT', val: 'Black-Box · UAT · STD / STR' },
      { key: 'E2E Testing', val: 'Playwright · POM · Trace Viewer' },
      { key: 'API & Unit', val: 'Postman v12 · PHPUnit Tests' },
    ],
    link: { label: 'See QA showcase', href: '#qa-testing' },
  },
  {
    id: 'deployed',
    label: 'nrstay.app',
    icon: Server,
    badge: 'Live Production',
    title: 'UiTM Off-Campus Housing & Matching',
    description:
      'Dockerized Laravel 12 + Neon PostgreSQL deployed 24/7 on Google Cloud Run with Python e-KYC verification, Sentry monitoring, and PHPUnit feature tests.',
    specs: [
      { key: 'Runtime', val: 'Google Cloud Run · Docker' },
      { key: 'Database', val: 'Neon Serverless PostgreSQL' },
      { key: 'Quality & Auth', val: 'PHPUnit · Sentry · Python e-KYC' },
    ],
    link: { label: 'Open nrstay.app', href: 'https://nrstay.app' },
  },
  {
    id: 'internship',
    label: 'TF UTeM',
    icon: Terminal,
    badge: '5.5 Mo Prior Intern',
    title: 'Drone Training Evaluation System',
    description:
      'Built end-to-end in PHP, MySQL, and JavaScript at Teaching Factory UTeM to digitize evaluator onboarding, flight checklists, and automated reports.',
    specs: [
      { key: 'Duration', val: 'Sep 2024 – Feb 2025' },
      { key: 'Core Stack', val: 'PHP · MySQL · PHPMailer' },
      { key: 'Scope', val: 'ERD, Backend, Reports & Studio IT' },
    ],
    link: { label: 'Jump to experience', href: '#education' },
  },
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState('qa');
  const [photoOpen, setPhotoOpen] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    if (!photoOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setPhotoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photoOpen]);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.9, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const currentTab =
    workbenchTabs.find((t) => t.id === activeTab) || workbenchTabs[0];

  return (
    <section id="top" ref={heroRef} className="relative overflow-hidden border-b border-line">
      {/* Subtle Architectural Grid + Top Radial Ambient Glow */}
      <div
        className="studio-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,black_30%,transparent_100%)]"
        aria-hidden="true"
      />
      <motion.div
        animate={{ opacity: [0.12, 0.2, 0.12], scale: [1, 1.04, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-36 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-accent blur-[120px]"
        aria-hidden="true"
      />

      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Cols: Compact Avatar Header + Bold Kinetic Headline + CTAs */}
          <div className="lg:col-span-7">
            {/* Compact Identity Chip (click avatar to enlarge in a clean popup) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: easeOutExpo }}
              className="inline-flex items-center gap-3 rounded-2xl border border-line bg-surface/90 p-1.5 pr-4 shadow-sm backdrop-blur-md"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPhotoOpen(true)}
                aria-label="View profile photo"
                title="View profile photo"
                className="relative shrink-0 overflow-hidden rounded-xl ring-1 ring-line transition-all hover:ring-2 hover:ring-accent"
              >
                <img
                  src={profile.portrait}
                  alt={profile.portraitAlt}
                  className="h-11 w-11 object-cover object-top"
                />
              </motion.button>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-ink">
                  {profile.fullName}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>Available · Feb – Jul 2027 (20 Weeks)</span>
                </p>
              </div>
            </motion.div>

            {/* Kinetic Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: easeOutExpo }}
              className="mt-7 font-display text-4xl leading-[1.03] font-extrabold tracking-[-0.035em] text-ink text-balance sm:text-6xl"
            >
              Software QA &amp; Testing Intern with full-stack system knowledge.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: easeOutExpo }}
              className="mt-5 max-w-[58ch] text-base leading-relaxed text-muted sm:text-[17px]"
            >
              {profile.summary}
            </motion.p>

            {/* Meta Line */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: easeOutExpo }}
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-accent" />
                {profile.internshipPeriod}
              </span>
            </motion.div>

            {/* Action Buttons + Socials */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: easeOutExpo }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink shadow-lg shadow-accent/20 transition-opacity hover:opacity-95"
              >
                Explore Projects
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-line-hover hover:bg-elevated"
              >
                Get in Touch
              </motion.a>

              <div className="flex items-center gap-2 sm:ml-2">
                {[
                  {
                    href: profile.githubUrl,
                    label: 'GitHub',
                    icon: Github,
                    external: true,
                  },
                  {
                    href: profile.linkedinUrl,
                    label: 'LinkedIn',
                    icon: Linkedin,
                    external: true,
                  },
                  {
                    href: `mailto:${profile.email}`,
                    label: 'Email',
                    icon: Mail,
                    external: false,
                  },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      whileHover={{ y: -2, scale: 1.05 }}
                      whileTap={{ scale: 0.94 }}
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      aria-label={social.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-muted transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right 5 Cols: Interactive Engineering Workbench Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.16, ease: easeOutExpo }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/10 dark:shadow-black/50">
              {/* Top Interactive Tab Switcher */}
              <div className="flex items-center gap-1 border-b border-line bg-elevated/60 p-1.5">
                {workbenchTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                        active ? 'text-ink' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="workbench-tab-bg"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-xl border border-line bg-surface shadow-xs"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5 text-accent" />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Workbench Panel */}
              <div className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22, ease: easeOutExpo }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-accent">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {currentTab.badge}
                      </span>
                      <span className="font-mono text-[11px] text-faint">
                        CS110 → CS266
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                      {currentTab.title}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {currentTab.description}
                    </p>

                    <dl className="mt-5 divide-y divide-line rounded-xl border border-line bg-canvas/60 px-4">
                      {currentTab.specs.map((spec) => (
                        <div
                          key={spec.key}
                          className="flex items-center justify-between gap-4 py-2.5 text-xs"
                        >
                          <dt className="text-faint">{spec.key}</dt>
                          <dd className="text-right font-mono font-medium text-ink">
                            {spec.val}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xs text-faint">
                        Target: Software QA · UAT · System Analyst
                      </span>
                      <a
                        href={currentTab.link.href}
                        target={
                          currentTab.link.href.startsWith('http')
                            ? '_blank'
                            : undefined
                        }
                        rel={
                          currentTab.link.href.startsWith('http')
                            ? 'noopener noreferrer'
                            : undefined
                        }
                        className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                      >
                        {currentTab.link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Profile Photo Popup */}
      <AnimatePresence>
        {photoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setPhotoOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label="Profile photo preview"
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 8 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xs overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl sm:max-w-sm"
            >
              <button
                type="button"
                onClick={() => setPhotoOpen(false)}
                aria-label="Close profile photo"
                className="absolute top-3 right-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-accent hover:text-accent-ink"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[4/4.6] w-full overflow-hidden bg-elevated">
                <img
                  src={profile.portrait}
                  alt={profile.portraitAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="border-t border-line bg-surface px-4 py-3">
                <p className="font-display text-sm font-bold text-ink">
                  {profile.fullName}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  B.IS (Hons.) Information Systems Engineering · UiTM Jasin
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
