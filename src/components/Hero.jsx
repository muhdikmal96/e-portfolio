import { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowDownRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Layers,
  Database,
  ShieldCheck,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import { profile } from '../data/portfolio';
import {
  AnimatedCounter,
  Magnetic,
  SpotlightCard,
  TiltCard,
  TypewriterRoles,
} from './MotionPrimitives';

const typewriterRoles = [
  'Full-Stack Web Developer (Laravel · React)',
  'Systems Analyst (SRS · SDD · UML)',
  'Database & Java Enterprise Builder',
  'Software QA & Independent Tester',
];

const focusTracks = [
  {
    id: 'fullstack',
    label: 'Full-Stack',
    icon: Layers,
    summary:
      'Builds end-to-end web apps in Laravel 12, React, Tailwind CSS, and Java with clean MVC separation and role-based workflows.',
  },
  {
    id: 'systems',
    label: 'Systems & DB',
    icon: Database,
    summary:
      'Turns user requirements into clean relational database schemas, intuitive UI layouts, and maintainable backend architecture.',
  },
  {
    id: 'qa',
    label: 'QA & Testing',
    icon: ShieldCheck,
    summary:
      'Writes Software Test Descriptions (STD), PHPUnit suites, and serves as an independent QA tester verifying peer systems.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const [activeTrack, setActiveTrack] = useState('fullstack');
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const currentTrack =
    focusTracks.find((t) => t.id === activeTrack) || focusTracks[0];

  return (
    <>
      <section
        id="top"
        ref={sectionRef}
        className="relative overflow-hidden border-b border-line"
      >
        {/* Architectural Dot-Grid Backdrop */}
        <div
          className="dot-pattern pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_85%)]"
          aria-hidden="true"
        />

        {/* Subtle Breathing Ambient Glow */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[680px] -translate-x-1/2 rounded-full bg-accent blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-8 sm:pt-18 sm:pb-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Kinetic Headline, Typewriter Role & Magnetic CTAs */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-7"
            >
              <motion.div variants={itemVariants}>
                <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-accent/35 bg-card/90 px-3.5 py-1.5 text-xs font-medium text-ink shadow-xs backdrop-blur-xs">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                  </span>
                  <span className="font-mono tracking-tight text-accent">
                    {profile.availabilityBadge}
                  </span>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="mb-2.5 min-h-[22px]">
                <TypewriterRoles roles={typewriterRoles} />
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="font-serif text-4xl leading-[1.05] tracking-tight text-ink sm:text-6xl"
              >
                {profile.fullName}
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="mt-5 text-lg leading-relaxed font-medium text-ink/90 sm:text-xl"
              >
                {profile.headline}
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="mt-3.5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base"
              >
                {profile.summary}
              </motion.p>

              {/* Primary CTAs with Magnetic Pull */}
              <motion.div
                variants={itemVariants}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <Magnetic>
                  <motion.a
                    whileTap={{ scale: 0.96 }}
                    href="#projects"
                    className="group inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-sm transition-colors hover:bg-accent"
                  >
                    View Projects
                    <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </motion.a>
                </Magnetic>

                <Magnetic strength={0.2}>
                  <motion.a
                    whileTap={{ scale: 0.96 }}
                    href={profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-3 text-sm font-medium text-ink shadow-2xs transition-colors hover:border-accent/60 hover:text-accent"
                  >
                    <FileText className="h-4 w-4 text-accent" />
                    Resume
                  </motion.a>
                </Magnetic>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-card/70 px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-ink/40 hover:text-ink"
                >
                  Contact
                </motion.a>

                <div className="flex items-center gap-2 pt-1 sm:ml-2 sm:pt-0">
                  {[
                    {
                      href: profile.githubUrl,
                      label: 'GitHub Profile',
                      icon: Github,
                      external: true,
                    },
                    {
                      href: profile.linkedinUrl,
                      label: 'LinkedIn Profile',
                      icon: Linkedin,
                      external: true,
                    },
                    {
                      href: `mailto:${profile.email}`,
                      label: 'Send Email',
                      icon: Mail,
                      external: false,
                    },
                  ].map((social) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={social.label}
                        whileHover={{ y: -3, scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        href={social.href}
                        target={social.external ? '_blank' : undefined}
                        rel={social.external ? 'noopener noreferrer' : undefined}
                        aria-label={social.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-card text-muted shadow-2xs transition-colors hover:border-accent/60 hover:text-accent"
                      >
                        <Icon className="h-4 w-4" />
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>

              {/* Animated Metrics Strip */}
              <motion.div
                variants={itemVariants}
                className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {profile.heroMetrics.map((metric) => (
                  <SpotlightCard
                    key={metric.label}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="rounded-xl border border-line bg-card p-3.5 shadow-2xs transition-colors hover:border-accent/50"
                  >
                    <p className="font-mono text-xl font-bold tracking-tight text-ink">
                      <AnimatedCounter
                        value={metric.value}
                        decimals={metric.decimals || 0}
                        suffix={metric.suffix}
                      />
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-faint">
                      {metric.label}
                    </p>
                  </SpotlightCard>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Column: 3D Tilt Portrait Showcase + Floating Parallax Badges */}
            <motion.div
              style={{ y: portraitY }}
              initial={{ opacity: 0, y: 28, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative lg:col-span-5"
            >
              <TiltCard>
                <SpotlightCard className="rounded-2xl border border-line bg-card p-4 shadow-xl shadow-ink/[0.06] dark:shadow-black/45 sm:p-5">
                  {/* Portrait Frame */}
                  <div className="relative overflow-hidden rounded-xl border border-line bg-subtle">
                    <motion.div
                      initial={{ scale: 1.08, opacity: 0.85 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      className="aspect-[4/4.3] w-full overflow-hidden"
                    >
                      <img
                        src={profile.portrait}
                        alt={profile.portraitAlt}
                        className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.04]"
                      />
                    </motion.div>

                    {/* Floating Prior Internship Badge (Top Left) */}
                    <motion.div
                      style={{ y: badgeY }}
                      className="animate-float-slow absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-black/70 px-2.5 py-1.5 font-mono text-[11px] font-medium text-white shadow-lg backdrop-blur-md"
                    >
                      <Briefcase className="h-3.5 w-3.5 text-emerald-300" />
                      <span>Ex-Intern · TF UTeM</span>
                    </motion.div>

                    {/* Bottom Nameplate Overlay */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pt-12 pb-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {profile.shortName}
                          </p>
                          <p className="font-mono text-[11px] text-white/80">
                            UiTM Melaka (Jasin) · CS110 → CS266
                          </p>
                        </div>
                        <span className="animate-float-delayed inline-flex items-center gap-1 rounded-md bg-emerald-500/20 px-2 py-1 font-mono text-[10px] font-semibold text-emerald-200 ring-1 ring-emerald-400/40 backdrop-blur-xs">
                          <Sparkles className="h-3 w-3" />
                          Ready 2027
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Compact Interactive Role Fit Switcher */}
                  <div className="mt-4">
                    <div className="grid grid-cols-3 gap-1 rounded-xl border border-line bg-subtle/75 p-1">
                      {focusTracks.map((track) => {
                        const Icon = track.icon;
                        const isActive = track.id === activeTrack;
                        return (
                          <button
                            key={track.id}
                            type="button"
                            onClick={() => setActiveTrack(track.id)}
                            className={`relative flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium transition-colors ${
                              isActive ? 'text-ink' : 'text-muted hover:text-ink'
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="hero-track-pill"
                                transition={{
                                  type: 'spring',
                                  stiffness: 420,
                                  damping: 30,
                                }}
                                className="absolute inset-0 rounded-lg border border-line bg-card shadow-2xs"
                              />
                            )}
                            <Icon className="relative z-10 h-3.5 w-3.5 text-accent" />
                            <span className="relative z-10">{track.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-3 min-h-[58px] px-1">
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={currentTrack.id}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18 }}
                          className="text-xs leading-relaxed text-muted"
                        >
                          {currentTrack.summary}
                        </motion.p>
                      </AnimatePresence>
                    </div>
                  </div>
                </SpotlightCard>
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
