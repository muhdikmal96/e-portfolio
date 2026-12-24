import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Github,
  ShieldCheck,
  Maximize2,
  X,
  CheckCircle2,
  Cpu,
  Building2,
} from 'lucide-react';
import { featuredProjects, qaHighlight } from '../data/portfolio';
import { SpotlightCard } from './MotionPrimitives';

function LightboxModal({ photo, onClose }) {
  useEffect(() => {
    if (!photo) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [photo, onClose]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded project photo"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-card shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-black"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="max-h-[75vh] overflow-hidden bg-black">
              <img
                src={photo.src}
                alt={photo.alt}
                className="mx-auto max-h-[75vh] w-full object-contain"
              />
            </div>

            {photo.caption && (
              <div className="border-t border-line bg-card px-5 py-3.5 text-xs leading-relaxed text-muted sm:text-sm">
                {photo.caption}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProjectCard({ project, defaultExpanded = false, onOpenPhoto }) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [activeModuleId, setActiveModuleId] = useState(
    project.interactiveModules?.[0]?.id ?? null
  );

  const activeModule = project.interactiveModules?.find(
    (m) => m.id === activeModuleId
  );

  return (
    <SpotlightCard
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-line bg-card shadow-xs transition-all duration-300 hover:border-accent/45 hover:shadow-lg hover:shadow-ink/[0.04]"
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-subtle/60 px-6 py-3.5">
        <div className="flex items-center gap-3 font-mono text-xs text-muted">
          <span className="font-semibold text-accent">{project.index}</span>
          <span aria-hidden="true">/</span>
          <span>{project.category}</span>
        </div>
        <div className="flex items-center gap-2.5 font-mono text-xs text-faint">
          <span>{project.timeline}</span>
          <span className="hidden h-1 w-1 rounded-full bg-line sm:inline-block" />
          <span className="rounded-md bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent">
            {project.statusLabel}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Text & Problem/Solution Column */}
          <div className={project.image ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <h3 className="font-serif text-2xl leading-snug text-ink sm:text-3xl">
              {project.title}
            </h3>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-faint">
              <span>{project.role}</span>
              {project.client && (
                <span className="inline-flex items-center gap-1 text-accent">
                  <Building2 className="h-3.5 w-3.5" />
                  {project.client}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              {project.summary}
            </p>

            {/* Problem vs Solution Grid */}
            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-2">
              <div className="rounded-xl border border-line/80 bg-subtle/40 p-4 transition-colors hover:border-line">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-faint uppercase">
                  Problem
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.problem}
                </p>
              </div>

              <div className="rounded-xl border border-line/80 bg-subtle/40 p-4 transition-colors hover:border-accent/30">
                <h4 className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  Solution &amp; Architecture
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>

          {/* Optional Real Showcase Photo Column (for Project 02) */}
          {project.image && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5"
            >
              <button
                type="button"
                onClick={() =>
                  onOpenPhoto({
                    src: project.image,
                    alt: project.imageAlt,
                    caption: project.imageCaption,
                  })
                }
                className="group relative block w-full overflow-hidden rounded-xl border border-line bg-subtle text-left"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-xs transition-colors group-hover:bg-accent">
                  <Maximize2 className="h-3 w-3" />
                  Zoom
                </div>
                <div className="border-t border-line bg-card/95 px-3.5 py-2.5">
                  <p className="text-xs leading-snug text-muted">
                    {project.imageCaption}
                  </p>
                </div>
              </button>
            </motion.div>
          )}
        </div>

        {/* Interactive System Architecture Explorer (for FYP Project 01) */}
        {project.interactiveModules && activeModule && (
          <div className="mt-6 rounded-xl border border-line bg-subtle/45 p-4 sm:p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-ink">
                <Cpu className="h-4 w-4 text-accent" />
                <span>Core System Modules</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.interactiveModules.map((mod) => {
                  const isActive = mod.id === activeModuleId;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveModuleId(mod.id)}
                      className={`relative rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                        isActive
                          ? 'text-paper'
                          : 'border border-line bg-card text-muted hover:text-ink'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={`module-tab-${project.id}`}
                          transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-lg bg-accent"
                        />
                      )}
                      <span className="relative z-10">{mod.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeModule.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mt-4 flex flex-col justify-between gap-4 border-t border-line/80 pt-4 sm:flex-row sm:items-center"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-accent">
                    {activeModule.code}
                  </span>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
                    {activeModule.summary}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-1.5">
                  {activeModule.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-[11px] text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        {/* Expandable Engineering Deliverables */}
        <div className="mt-5">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink transition-colors hover:text-accent"
          >
            {expanded ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                Hide engineering deliverables
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                View engineering deliverables ({project.engineeringHighlights.length})
              </>
            )}
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-3.5 space-y-2 border-l-2 border-accent/50 pl-4 text-sm text-muted">
                  {project.engineeringHighlights.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </div>
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Tech Stack & Action Links */}
        <div className="mt-7 flex flex-col justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ y: -2 }}
                className="rounded-md border border-line bg-subtle px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/45 hover:text-ink"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {project.githubUrl && (
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-paper px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub Repo
              </motion.a>
            )}
            {project.liveUrl && (
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-xs font-semibold text-paper transition-colors hover:bg-accent"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function ProjectsSection() {
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  return (
    <section id="projects" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs tracking-wider text-accent uppercase">
              01 / Selected Work
            </p>
            <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            End-to-end systems built from formal requirements and normalized schemas through full-stack implementation and live verification.
          </p>
        </motion.div>

        <div className="space-y-8">
          {featuredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              defaultExpanded={idx === 0}
              onOpenPhoto={setLightboxPhoto}
            />
          ))}
        </div>

        {/* Visual Independent QA Testing Showcase */}
        <SpotlightCard
          id="qa-testing"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 rounded-2xl border border-line bg-card shadow-xs transition-all duration-300 hover:border-accent/45 hover:shadow-lg"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Real QA Testing Photo */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  setLightboxPhoto({
                    src: qaHighlight.image,
                    alt: qaHighlight.imageAlt,
                    caption: qaHighlight.imageCaption,
                  })
                }
                className="group relative block h-full min-h-[260px] w-full overflow-hidden bg-subtle text-left"
              >
                <img
                  src={qaHighlight.image}
                  alt={qaHighlight.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 pt-12">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/15 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                    ISP601 Live Evaluation · CEMS
                  </span>
                </div>
                <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-xs transition-colors group-hover:bg-accent">
                  <Maximize2 className="h-3 w-3" />
                  Zoom
                </div>
              </button>
            </div>

            {/* QA Role Details */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-semibold text-accent">
                <ShieldCheck className="h-3.5 w-3.5" />
                {qaHighlight.badge}
              </div>

              <h3 className="mt-3.5 font-serif text-2xl leading-snug text-ink sm:text-3xl">
                {qaHighlight.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-faint">
                {qaHighlight.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {qaHighlight.description}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {qaHighlight.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SpotlightCard>
      </div>

      <LightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
    </section>
  );
}
