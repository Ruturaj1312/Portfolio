import { Reveal } from '../../../components/animations/Reveal';
import { SectionHeader } from '../../../components/common/SectionHeader';
import { personalData } from '../../../data/personalData';
import { EngineeringFocusGrid } from './EngineeringFocusGrid';

export function AboutSection() {
  const { about } = personalData;

  return (
    <section id="about" className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={about.eyebrow}
          title={about.title}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <Reveal className="space-y-5 lg:col-span-6">
            <div className="surface-card space-y-4 rounded-2xl p-6 sm:p-7">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base sm:leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-3">
                <div>
                  <p className="font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                    Experience
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[var(--text-primary)]">
                    {personalData.experienceDuration}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                    Role
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[var(--text-primary)]">
                    {personalData.designation}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                    Primary Stack
                  </p>
                  <p className="mt-1 font-display text-sm font-bold text-[var(--accent-primary)]">
                    MERN Stack
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Engineering Pillars */}
          <div className="lg:col-span-6">
            <EngineeringFocusGrid focusAreas={about.focusAreas} />
          </div>
        </div>
      </div>
    </section>
  );
}
