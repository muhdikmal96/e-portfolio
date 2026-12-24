import { motion } from 'framer-motion';
import { Layout, Server, Database, ClipboardCheck } from 'lucide-react';
import { skillGroups } from '../data/portfolio';
import { SpotlightCard } from './MotionPrimitives';

const iconMap = {
  frontend: Layout,
  backend: Server,
  database: Database,
  engineering: ClipboardCheck,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="border-b border-line py-16 sm:py-24">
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
              02 / Capabilities
            </p>
            <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
              Technical Skills
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Grouped by engineering layer—focused on tools applied directly across my Final Year Project, full-SDLC builds, and QA evaluations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.id] || Layout;
            return (
              <SpotlightCard
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-line bg-card p-6 shadow-2xs transition-colors hover:border-accent/50 sm:p-7"
              >
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-subtle text-accent transition-colors group-hover/spot:border-accent/40 group-hover/spot:bg-accent-soft">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-ink">
                      {group.category}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{group.description}</p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.li
                      key={skill}
                      whileHover={{ y: -2, scale: 1.03 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      className="rounded-lg border border-line bg-subtle px-2.5 py-1 font-mono text-xs text-ink/90 transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
