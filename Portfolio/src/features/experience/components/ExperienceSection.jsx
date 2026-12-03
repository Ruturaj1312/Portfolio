import { SectionHeader } from '../../../components/common/SectionHeader';
import { experienceData } from '../../../data/experienceData';
import { ExperienceTimelineCard } from './ExperienceTimelineCard';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Professional Engineering Experience"
          description="Building and maintaining full-stack enterprise web applications with clean frontend architecture, secure REST APIs, and scalable data workflows."
        />

        <div className="space-y-8">
          {experienceData.map((item) => (
            <ExperienceTimelineCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
