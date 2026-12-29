import { motion } from 'framer-motion';
import {
  GraduationCap,
  Award,
  Calendar,
  BookOpen,
  Briefcase,
  MapPin,
  Users,
  CheckCircle2,
  BadgeCheck,
  ExternalLink,
} from 'lucide-react';
import { certifications, education, experience, leadership } from '../data/portfolio';
import { SpotlightCard } from './MotionPrimitives';

export default function EducationSection() {
  return (
    <section id="education" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs tracking-wider text-accent uppercase">
              03 / Experience, Leadership &amp; Education
            </p>
            <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
              Background &amp; Track Record
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Prior Diploma industrial training at TF UTeM, campus leadership across 70+ peers, and a continuous UiTM Jasin computing track.
          </p>
        </motion.div>

        {/* 1. Prior Internship Experience Highlight (TF UTeM + DTES) */}
        <div className="mb-6 space-y-4">
          {experience.map((exp) => (
            <SpotlightCard
              key={exp.organization}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-accent/35 bg-card p-6 shadow-xs transition-colors hover:border-accent/65 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent-soft text-accent">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-accent">
                        Prior Industrial Training
                      </span>
                      <span className="font-mono text-xs text-faint">
                        {exp.duration}
                      </span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl text-ink">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-ink/90">
                      {exp.organization}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-faint">
                      <MapPin className="h-3.5 w-3.5 text-accent" />
                      {exp.location}
                    </p>
                  </div>
                </div>

                <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-line bg-subtle/70 px-3 py-1.5 font-mono text-xs font-medium text-ink">
                  <Calendar className="h-3.5 w-3.5 text-accent" />
                  {exp.period}
                </div>
              </div>

              <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted">
                {exp.summary}
              </p>

              {exp.highlights && (
                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-line bg-subtle px-2.5 py-1 font-mono text-[11px] text-ink/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* 2. Verified QA Certifications */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-accent" />
            <h3 className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
              Verified Certifications
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {certifications.map((cert, idx) => (
              <SpotlightCard
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 shadow-2xs transition-colors hover:border-accent/45"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-accent">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      Verified Credential
                    </span>
                    <span className="font-mono text-xs text-faint">
                      {cert.date}
                    </span>
                  </div>

                  <h4 className="mt-4 font-serif text-xl leading-snug text-ink">
                    {cert.title}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {cert.issuer}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {cert.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                  >
                    Verify
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* 3. Leadership & Community Impact (ISP573 Forum + SULAM ICT652) */}
        <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {leadership.map((item, idx) => (
            <SpotlightCard
              key={item.event}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-line bg-card p-6 shadow-2xs transition-colors hover:border-accent/45"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-subtle px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
                  <Users className="h-3.5 w-3.5" />
                  {item.scale}
                </span>
                <span className="font-mono text-xs text-faint">{item.date}</span>
              </div>

              <h3 className="mt-4 text-base font-semibold text-ink">
                {item.role}
              </h3>
              <p className="mt-1 font-serif text-xl leading-snug text-ink">
                {item.event}
              </p>
              <p className="mt-1 font-mono text-[11px] text-faint">
                {item.context}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-line bg-subtle px-2 py-0.5 font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* 3. Degrees + Relevant Coursework */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            {education.degrees.map((deg, idx) => (
              <SpotlightCard
                key={deg.code}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-line bg-card p-6 shadow-2xs transition-colors hover:border-accent/45 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-subtle text-accent">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-accent">
                      {deg.code}
                    </span>
                    <span className="font-mono text-xs text-faint">
                      · {deg.level}
                    </span>
                  </div>

                  {deg.cgpa && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                      <Award className="h-3.5 w-3.5" />
                      CGPA {deg.cgpa}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-serif text-2xl leading-snug text-ink">
                  {deg.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-muted">
                  {deg.institution}
                </p>

                <div className="mt-3 flex items-center gap-2 font-mono text-xs text-faint">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{deg.period}</span>
                </div>

                <div className="mt-4 rounded-xl border border-line/80 bg-subtle/50 px-4 py-3 text-xs leading-relaxed text-muted">
                  {deg.highlight}
                </div>
              </SpotlightCard>
            ))}
          </div>

          <SpotlightCard
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-line bg-card p-6 shadow-2xs sm:p-8 lg:col-span-6"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-subtle text-accent">
                  <BookOpen className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-ink">
                    Core Engineering Coursework
                  </h3>
                  <p className="text-xs text-muted">
                    Key CS266 subjects across Semesters 3 to 6
                  </p>
                </div>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {education.coursework.map((course, idx) => (
                  <motion.li
                    key={course.code}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: idx * 0.035 }}
                    whileHover={{ y: -2, scale: 1.01 }}
                    className="flex items-start gap-3 rounded-xl border border-line/80 bg-subtle/40 px-3.5 py-3 transition-colors hover:border-accent/45"
                  >
                    <span className="shrink-0 font-mono text-xs font-semibold text-accent">
                      {course.code}
                    </span>
                    <span className="text-sm leading-snug text-ink">
                      {course.name}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-xl border border-accent/25 bg-accent-soft/60 px-4 py-3.5">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                Credit Exemption Advantage
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink/85">
                Progressed directly from UiTM Melaka Kampus Jasin Diploma in Computer Science (CS110) into Degree Part 3 with credit exemptions in Programming I/II, OOP, Data Communication, and Front-End fundamentals.
              </p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
