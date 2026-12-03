import { Award, Calendar, GraduationCap } from 'lucide-react';
import { Reveal } from '../../../components/animations/Reveal';

export function EducationCard({ item, index = 0 }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-chip)] text-[var(--accent-primary)]">
              <GraduationCap className="h-5 w-5" />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-tech text-xs font-medium text-[var(--text-secondary)]">
              <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              {item.period}
            </span>
          </div>

          <h3 className="mt-5 font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
            {item.degree}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
            {item.institution}
          </p>

          {item.highlights && item.highlights.length > 0 && (
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {item.highlights[0]}
            </p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-accent)] bg-[var(--bg-chip)] px-3 py-1 font-mono-tech text-xs font-semibold text-[var(--accent-primary)]">
            <Award className="h-3.5 w-3.5" />
            {item.scoreLabel}
          </span>
          {item.gradeLabel && (
            <span className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-tech text-xs font-semibold text-[var(--text-primary)]">
              {item.gradeLabel}
            </span>
          )}
        </div>
      </article>
    </Reveal>
  );
}
