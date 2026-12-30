import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillGroups } from '../data/portfolio';
import ScrollFade from './ScrollFade';

const filterOptions = [
  { id: 'all', label: 'All layers' },
  { id: 'frontend', label: 'Front-End' },
  { id: 'backend', label: 'Back-End' },
  { id: 'database', label: 'Database & Cloud' },
  { id: 'engineering', label: 'Systems & QA' },
];

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleGroups =
    activeFilter === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.id === activeFilter);

  return (
    <section id="skills" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollFade className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
              Technical Stack
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              Filter by engineering layer — tools applied across deployed web apps, relational databases, and QA evaluations.
            </p>
          </div>

          {/* Sliding Spring Pill Filter */}
          <div
            className="flex flex-wrap gap-1 rounded-2xl border border-line bg-surface p-1"
            role="group"
            aria-label="Filter capabilities by engineering layer"
          >
            {filterOptions.map((opt) => {
              const active = activeFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveFilter(opt.id)}
                  aria-pressed={active}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active ? 'text-accent-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-accent"
                    />
                  )}
                  <span className="relative z-10">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </ScrollFade>

        {/* Animated Layout-Reflowing Matrix */}
        <ScrollFade className="mt-10">
          <motion.div
            layout
            className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface"
          >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-12 lg:items-center lg:gap-8 sm:p-7"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {group.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2 lg:col-span-8">
                  {group.items.map((skill) => (
                    <motion.li
                      key={skill}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.14 }}
                      className="rounded-xl border border-line bg-elevated/70 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </AnimatePresence>
          </motion.div>
        </ScrollFade>
      </div>
    </section>
  );
}
