import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';
import ScrollFade from './ScrollFade';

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
    <section id="contact" className="pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollFade
          fadeOutTop={false}
          className="relative overflow-hidden rounded-3xl border border-line bg-surface p-7 sm:p-12"
        >
          {/* Subtle corner accent glow */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl leading-[1.06] font-extrabold tracking-[-0.03em] text-ink text-balance sm:text-5xl">
                Open for 2027 Internship Placement.
              </h2>
              <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-muted sm:text-base">
                Looking for a 20-week industrial training placement ({profile.internshipPeriod}) where I can contribute to Software QA, UAT, system testing, or systems analysis teams — backed by hands-on full-stack and database experience.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent('Internship Opportunity — Muhammad Ikmal')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-accent-ink shadow-lg shadow-accent/20 transition-opacity hover:opacity-95"
              >
                <Mail className="h-4 w-4" />
                Email {profile.shortName} directly
              </motion.a>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-between gap-2 rounded-xl border border-line bg-elevated/70 px-4 py-3 font-mono text-xs text-ink transition-colors hover:border-accent/60"
              >
                <span className="truncate">{profile.email}</span>
                {copied ? (
                  <span className="inline-flex shrink-0 items-center gap-1 font-sans font-semibold text-accent">
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 font-sans text-faint">
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </span>
                )}
              </motion.button>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <a
                  href={profile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-line bg-canvas px-3 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/60 hover:text-accent"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-line bg-canvas px-3 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/60 hover:text-accent"
                >
                  GitHub
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-line bg-canvas px-3 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-accent/60 hover:text-accent"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </div>
            </div>
          </div>
        </ScrollFade>

        {/* Minimal Footer */}
        <footer className="mt-14 flex flex-col justify-between gap-2 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {profile.fullName}</p>
          <p>{profile.location} · {profile.phone}</p>
        </footer>
      </div>
    </section>
  );
}
