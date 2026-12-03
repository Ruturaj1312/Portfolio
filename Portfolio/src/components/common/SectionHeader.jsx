import { Reveal } from '../animations/Reveal';

export function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  const isCenter = align === 'center';

  return (
    <Reveal className={`mb-10 sm:mb-12 ${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-chip)] px-3 py-1 font-mono-tech text-xs font-medium tracking-wide text-[var(--accent-primary)] uppercase ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {description}
        </p>
      )}
    </Reveal>
  );
}
