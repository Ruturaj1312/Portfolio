import { personalData } from '../../data/personalData';
import { scrollToSection } from '../../utils/scroll';

export function BrandLogo({ onClick }) {
  const handleClick = (e) => {
    e.preventDefault();
    scrollToSection('home');
    if (onClick) onClick();
  };

  return (
    <a
      href="#home"
      onClick={handleClick}
      className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-lg"
      aria-label={`${personalData.name} - Go to top`}
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#06B6D4] p-[1px] shadow-sm transition-transform duration-200 group-hover:scale-105">
        <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-[var(--bg-secondary)] font-display text-sm font-bold tracking-tight text-[var(--text-primary)]">
          {personalData.initials}
        </span>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
          {personalData.name}
        </span>
        <span className="font-mono-tech text-[10px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
          Full Stack Dev
        </span>
      </span>
    </a>
  );
}
