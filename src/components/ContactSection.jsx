import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  CalendarClock,
  Phone,
} from 'lucide-react';
import { profile } from '../data/portfolio';
import { Magnetic, SpotlightCard } from './MotionPrimitives';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SpotlightCard
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl border border-line bg-card p-7 shadow-sm sm:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-wider text-accent uppercase">
                04 / Contact &amp; Availability
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
                Open for 2027 Internship Placement
              </h2>
              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Looking for a 20-week industrial training placement where I can contribute to web development, backend engineering, database design, or software QA teams.
              </p>

              <div className="mt-6 flex flex-col gap-2.5 text-sm text-muted">
                <div className="flex items-center gap-2.5">
                  <CalendarClock className="h-4 w-4 shrink-0 text-accent" />
                  <span>{profile.internshipPeriod}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" />
                  <span>{profile.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  <a
                    href={profile.phoneHref}
                    className="transition-colors hover:text-accent"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <Magnetic className="w-full" strength={0.12}>
                <motion.a
                  whileTap={{ scale: 0.98 }}
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent('Internship Opportunity — Muhammad Ikmal')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-xs transition-colors hover:bg-accent"
                >
                  <Mail className="h-4 w-4" />
                  Email Me Directly
                </motion.a>
              </Magnetic>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-between gap-2 rounded-xl border border-line bg-subtle/60 px-4 py-2.5 font-mono text-xs text-ink transition-colors hover:border-accent/60"
              >
                <span className="truncate">{profile.email}</span>
                {copied ? (
                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-accent">
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 text-faint">
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </span>
                )}
              </motion.button>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={profile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Phone className="h-3.5 w-3.5" />
                  WhatsApp
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </motion.a>
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </motion.a>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Minimal Editorial Colophon */}
        <footer className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.fullName}.
          </p>
          <p className="font-mono text-[11px]">
            Built with React, Vite, Tailwind CSS &amp; Framer Motion
          </p>
        </footer>
      </div>
    </section>
  );
}
