import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, BadgeCheck } from 'lucide-react';
import { certifications, education, experience, leadership } from '../data/portfolio';
import ScrollFade from './ScrollFade';

const easeOutExpo = [0.16, 1, 0.3, 1];

export default function EducationSection() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollFade className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-5xl">
            Journey &amp; Credentials
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Prior Diploma industrial training at TF UTeM, verified QA credentials, campus leadership, and continuous UiTM Jasin studies.
          </p>
        </ScrollFade>

        {/* Scroll-Linked Vertical Timeline Container */}
        <div ref={timelineRef} className="relative pl-6 sm:pl-9">
          {/* Background Track */}
          <div
            className="absolute top-2 bottom-2 left-1.5 w-[2px] bg-line sm:left-2"
            aria-hidden="true"
          />
          {/* Scroll-Driven Accent Fill */}
          <motion.div
            style={{ scaleY: railScaleY }}
            className="absolute top-2 bottom-2 left-1.5 w-[2px] origin-top bg-accent sm:left-2"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {/* 1. Prior Industrial Training */}
            <ScrollFade className="relative">
              <span
                className="absolute top-2 -left-[25px] h-3 w-3 rounded-full border-2 border-accent bg-canvas sm:-left-[35px]"
                aria-hidden="true"
              />
              <h3 className="text-xs font-semibold text-accent">
                Prior Industrial Training
              </h3>

              {experience.map((exp) => (
                <div
                  key={exp.organization}
                  className="mt-4 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-hover sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h4 className="font-display text-2xl font-bold tracking-tight text-ink">
                        {exp.role}
                      </h4>
                      <p className="mt-0.5 text-sm font-semibold text-accent">
                        {exp.organization} · {exp.location}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-xl border border-line bg-elevated px-3 py-1.5 font-mono text-xs text-ink">
                      {exp.period} ({exp.duration})
                    </span>
                  </div>

                  <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-muted">
                    {exp.summary}
                  </p>

                  {exp.highlights && (
                    <ul className="mt-4 space-y-2 border-t border-line pt-4">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-ink"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-line bg-elevated/60 px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </ScrollFade>

            {/* 2. Verified Certifications */}
            <ScrollFade className="relative">
              <span
                className="absolute top-2 -left-[25px] h-3 w-3 rounded-full border-2 border-accent bg-canvas sm:-left-[35px]"
                aria-hidden="true"
              />
              <h3 className="text-xs font-semibold text-accent">
                Verified QA Certifications
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/50"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-faint">
                        <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                          <BadgeCheck className="h-4 w-4 text-accent" />
                          {cert.issuer}
                        </span>
                        <span className="font-tabular">{cert.date}</span>
                      </div>
                      <h4 className="mt-3 font-display text-xl font-bold tracking-tight text-ink">
                        {cert.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {cert.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {cert.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg bg-elevated px-2 py-0.5 font-mono text-[11px] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition-opacity hover:opacity-80"
                      >
                        Verify
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollFade>

            {/* 3. Leadership & Community */}
            <ScrollFade className="relative">
              <span
                className="absolute top-2 -left-[25px] h-3 w-3 rounded-full border-2 border-accent bg-canvas sm:-left-[35px]"
                aria-hidden="true"
              />
              <h3 className="text-xs font-semibold text-accent">
                Leadership &amp; Community
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                {leadership.map((item) => (
                  <div
                    key={item.event}
                    className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-hover"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-faint">
                      <span className="font-medium text-accent">{item.scale}</span>
                      <span className="font-tabular">{item.date}</span>
                    </div>
                    <p className="mt-3 text-xs font-semibold text-ink">
                      {item.role}
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold tracking-tight text-ink">
                      {item.event}
                    </h4>
                    <p className="mt-1 text-xs text-faint">{item.context}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollFade>

            {/* 4. Academic Track & Coursework (NO CGPA) */}
            <ScrollFade className="relative">
              <span
                className="absolute top-2 -left-[25px] h-3 w-3 rounded-full border-2 border-accent bg-canvas sm:-left-[35px]"
                aria-hidden="true"
              />
              <h3 className="text-xs font-semibold text-accent">
                Education &amp; Core Coursework
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-6">
                  {education.degrees.map((deg) => (
                    <div
                      key={deg.code}
                      className="rounded-2xl border border-line bg-surface p-6"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold text-accent">
                          {deg.code} · {deg.level}
                        </span>
                        <span className="font-tabular text-faint">
                          {deg.period}
                        </span>
                      </div>
                      <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-ink">
                        {deg.title}
                      </h4>
                      <p className="mt-1 text-xs text-muted">{deg.institution}</p>
                      <p className="mt-3 text-xs leading-relaxed text-muted">
                        {deg.highlight}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-line bg-surface p-6 lg:col-span-6">
                  <h4 className="font-display text-base font-bold text-ink">
                    Core CS266 Engineering Coursework
                  </h4>
                  <p className="mt-1 text-xs text-muted">
                    Credit-exempted from Diploma CS110 directly into Degree Part 3.
                  </p>

                  <ul className="mt-5 grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                    {education.coursework.map((course) => (
                      <li
                        key={course.code}
                        className="flex items-baseline gap-2.5 border-b border-line py-2.5 text-sm"
                      >
                        <span className="shrink-0 font-mono text-xs font-semibold text-accent">
                          {course.code}
                        </span>
                        <span className="text-ink">{course.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollFade>
          </div>
        </div>
      </div>
    </section>
  );
}
