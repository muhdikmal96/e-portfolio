import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Github,
  Maximize2,
  X,
  Check,
  ShieldCheck,
  Cpu,
} from 'lucide-react';
import { featuredProjects, qaHighlight } from '../data/portfolio';
import ScrollFade from './ScrollFade';

const easeOutExpo = [0.16, 1, 0.3, 1];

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
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded project photo"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white transition-colors hover:bg-accent"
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
              <div className="border-t border-line bg-surface px-5 py-3.5 text-xs leading-relaxed text-muted sm:text-sm">
                {photo.caption}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ProjectShowcase({ project, defaultExpanded = false, onOpenPhoto }) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [activeModuleId, setActiveModuleId] = useState(
    project.interactiveModules?.[0]?.id ?? null
  );

  const activeModule = project.interactiveModules?.find(
    (m) => m.id === activeModuleId
  );

  return (
    <ScrollFade
      as="article"
      className="group overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-line-hover"
    >
      {/* Top Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-elevated/50 px-6 py-3.5">
        <div className="flex items-center gap-2.5 text-xs text-muted">
          <span className="font-semibold text-accent">{project.category}</span>
          <span className="text-line-hover" aria-hidden="true">·</span>
          <span className="font-tabular">{project.timeline}</span>
        </div>

        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
          {project.statusLabel}
        </span>
      </div>

      <div className="p-6 sm:p-8">
        {/* Header + Action Buttons */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
          <div className="max-w-3xl">
            <h3 className="font-display text-2xl leading-[1.15] font-bold tracking-[-0.025em] text-ink sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1.5 text-xs text-faint">
              <span className="font-medium text-muted">{project.role}</span>
              {project.client ? ` — ${project.client}` : ''}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-accent-ink shadow-md shadow-accent/15 transition-opacity hover:opacity-95"
              >
                Visit nrstay.app
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            )}
            {project.githubUrl && (
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-elevated/60 px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Github className="h-3.5 w-3.5" />
                Source Code
              </motion.a>
            )}
          </div>
        </div>

        {/* Main Content Split */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className={project.image ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <p className="max-w-[68ch] text-[15px] leading-relaxed text-muted">
              {project.summary}
            </p>

            {/* Challenge & Architecture */}
            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold text-faint">Challenge</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.problem}
                </p>
              </div>
              <div className="sm:border-l sm:border-line sm:pl-6">
                <h4 className="text-xs font-semibold text-accent">
                  Architecture &amp; Execution
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Interactive Module Explorer with Spring Pill */}
            {project.interactiveModules && activeModule && (
              <div className="mt-7 rounded-xl border border-line bg-canvas/70 p-4 sm:p-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-ink">
                    <Cpu className="h-4 w-4 text-accent" />
                    <span>Core System Modules</span>
                  </div>

                  <div
                    className="flex flex-wrap gap-1 rounded-xl border border-line bg-surface p-1"
                    role="tablist"
                    aria-label="System modules"
                  >
                    {project.interactiveModules.map((mod) => {
                      const isActive = mod.id === activeModuleId;
                      return (
                        <button
                          key={mod.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveModuleId(mod.id)}
                          className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            isActive ? 'text-accent-ink' : 'text-muted hover:text-ink'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId={`module-pill-${project.id}`}
                              transition={{
                                type: 'spring',
                                stiffness: 420,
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
                    transition={{ duration: 0.2, ease: easeOutExpo }}
                    className="mt-4 flex flex-col justify-between gap-4 border-t border-line pt-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-accent">
                        {activeModule.code}
                      </p>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
                        {activeModule.summary}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-1.5">
                      {activeModule.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink"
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
                aria-expanded={expanded}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition-colors hover:text-accent"
              >
                {expanded ? (
                  <>
                    <ChevronUp className="h-4 w-4 text-accent" />
                    Hide engineering deliverables
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-4 w-4 text-accent" />
                    Read engineering deliverables ({project.engineeringHighlights.length})
                  </>
                )}
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: easeOutExpo }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3.5 space-y-2 border-l border-accent/50 pl-4">
                      {project.engineeringHighlights.map((item) => (
                        <li
                          key={item}
                          className="text-sm leading-relaxed text-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </div>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>

            {/* Tech Stack Strip */}
            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-line bg-elevated/60 px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent/50 hover:text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Real Project Photograph */}
          {project.image && (
            <figure className="lg:col-span-5">
              <button
                type="button"
                onClick={() =>
                  onOpenPhoto({
                    src: project.image,
                    alt: project.imageAlt,
                    caption: project.imageCaption,
                  })
                }
                className="group/img relative block w-full overflow-hidden rounded-xl border border-line bg-elevated text-left transition-colors hover:border-accent/60"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                  />
                </div>
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs transition-colors group-hover/img:bg-accent">
                  <Maximize2 className="h-3 w-3" />
                  Zoom
                </span>
              </button>
              <figcaption className="mt-2.5 text-xs leading-relaxed text-faint">
                {project.imageCaption}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </ScrollFade>
  );
}

export default function ProjectsSection() {
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  return (
    <section id="projects" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollFade className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
            Selected Work
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            End-to-end web systems built from requirements analysis and database engineering through deployment and live QA verification.
          </p>
        </ScrollFade>

        <div className="space-y-8">
          {featuredProjects.map((project, idx) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              defaultExpanded={idx === 0}
              onOpenPhoto={setLightboxPhoto}
            />
          ))}
        </div>

        {/* Independent QA Testing Showcase */}
        <ScrollFade
          id="qa-testing"
          className="mt-10 overflow-hidden rounded-2xl border border-accent/30 bg-surface"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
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
                className="group/qa relative block h-full min-h-[260px] w-full overflow-hidden bg-elevated text-left"
              >
                <img
                  src={qaHighlight.image}
                  alt={qaHighlight.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover/qa:scale-105"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs transition-colors group-hover/qa:bg-accent">
                  <Maximize2 className="h-3 w-3" />
                  Zoom
                </span>
              </button>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
              <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-semibold text-accent">
                <ShieldCheck className="h-3.5 w-3.5" />
                {qaHighlight.badge}
              </div>

              <h3 className="mt-4 font-display text-2xl leading-snug font-bold tracking-tight text-ink sm:text-3xl">
                {qaHighlight.title}
              </h3>
              <p className="mt-1 text-xs text-faint">{qaHighlight.subtitle}</p>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                {qaHighlight.description}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                {qaHighlight.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollFade>
      </div>

      <LightboxModal
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
    </section>
  );
}
