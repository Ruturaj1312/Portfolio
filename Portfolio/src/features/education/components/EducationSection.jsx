import { BadgeCheck } from 'lucide-react';
import { Reveal } from '../../../components/animations/Reveal';
import { SectionHeader } from '../../../components/common/SectionHeader';
import { certificationsData, educationData } from '../../../data/educationData';
import { EducationCard } from './EducationCard';

export function EducationSection() {
  return (
    <section id="education" className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education & Credentials"
          title="Academic Background"
          description="Postgraduate computer applications foundation paired with specialized MERN stack engineering certification."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className={certificationsData.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
            {educationData.map((item, idx) => (
              <EducationCard key={item.id} item={item} index={idx} />
            ))}
          </div>

          {certificationsData.length > 0 && (
            <Reveal delay={0.1} className="lg:col-span-5">
              <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-chip)] text-[var(--accent-secondary)]">
                    <BadgeCheck className="h-5 w-5" />
                  </div>
                  <p className="mt-5 font-mono-tech text-[11px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
                    Certification
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                    {certificationsData[0].title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                    Focused on end-to-end full-stack web application development across frontend
                    interfaces, RESTful backend services, and MongoDB databases.
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                  <span className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-tech text-xs text-[var(--text-secondary)]">
                    {certificationsData[0].focus}
                  </span>
                </div>
              </article>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
