import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Code2, Layers3, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { personalData } from '../../../data/personalData';

export function HeroVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[380px] sm:max-w-[420px] lg:ml-auto"
    >
      {/* Ambient frame glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-[#3B82F6]/25 via-cyan-500/10 to-transparent blur-2xl"
      />

      {/* Dedicated Image Container */}
      <div className="surface-card relative overflow-hidden rounded-[24px] p-3 sm:p-3.5">
        {/* Top terminal-like bar */}
        <div className="mb-3 flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]" />
          </div>
          <span className="font-mono-tech text-[11px] text-[var(--text-secondary)]">
            {personalData.designation} &middot; {personalData.currentCompany}
          </span>
        </div>

        {/* Portrait frame */}
        <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          {personalData.profileImage && !imgError ? (
            <img
              src={personalData.profileImage}
              alt={`${personalData.name} - ${personalData.designation}`}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-elevated)] p-6 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-chip)] font-display text-2xl font-bold text-[var(--accent-primary)]">
                {personalData.initials}
              </div>
              <div>
                <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {personalData.name}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Profile photo placeholder
                </p>
              </div>
            </div>
          )}

          {/* Subtle bottom gradient overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060A13]/90 via-[#060A13]/40 to-transparent"
          />

          {/* Bottom identity strip inside frame */}
          <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-[#060A13]/75 px-3.5 py-2.5 backdrop-blur-md">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  {personalData.name}
                </p>
                <p className="text-xs text-slate-300">
                  {personalData.professionalTitle}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-blue-400/30 bg-blue-500/20 px-2 py-1 font-mono-tech text-[11px] font-medium text-blue-300">
                <Briefcase className="h-3 w-3" />
                {personalData.experienceDuration}
              </span>
            </div>
          </div>
        </div>

        {/* Compact tech pillars footer */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-2 py-2 text-[11px] font-medium text-[var(--text-secondary)]">
            <Code2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>MERN Stack</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-2 py-2 text-[11px] font-medium text-[var(--text-secondary)]">
            <Layers3 className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
            <span>RTK Query</span>
          </div>
          <div className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-2 py-2 text-[11px] font-medium text-[var(--text-secondary)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>JWT &amp; RBAC</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
