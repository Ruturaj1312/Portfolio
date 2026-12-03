import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../../../components/animations/Reveal';
import { TechBadge } from '../../../components/common/TechBadge';

export function ExperienceTimelineCard({ item }) {
  return (
    <Reveal>
      <div className="relative pl-6 sm:pl-10">
        {/* Vertical timeline line */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-transparent sm:left-[11px]"
        />

        {/* Timeline node */}
        <div
          aria-hidden="true"
          className="absolute top-2 left-0 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)] shadow-[0_0_16px_var(--accent-glow)] sm:h-6 sm:w-6"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] sm:h-2 sm:w-2" />
        </div>

        <article className="surface-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-start">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  {item.designation}
                </h3>
                <span className="rounded-full border border-[var(--border-accent)] bg-[var(--bg-chip)] px-3 py-0.5 font-mono-tech text-xs font-medium text-[var(--accent-primary)]">
                  {item.employmentType}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] sm:text-base">
                <Briefcase className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>{item.company}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-end">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 font-mono-tech text-xs font-medium text-[var(--text-primary)]">
                <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {item.duration}
              </span>
              <span className="font-mono-tech text-xs text-[var(--accent-secondary)]">
                Experience: {item.experienceLabel}
              </span>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {item.summary}
          </p>

          <div className="mt-6">
            <h4 className="mb-3 font-mono-tech text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Key Responsibilities &amp; Engineering Work
            </h4>
            <ul className="grid gap-3 md:grid-cols-2">
              {item.responsibilities.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-3.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
            <h4 className="mb-3 font-mono-tech text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <TechBadge key={tech} name={tech} size="sm" />
              ))}
            </div>
          </div>
        </article>
      </div>
    </Reveal>
  );
}
