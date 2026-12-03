import { TechIcon } from '../../assets/icons/TechIcons';

export function TechBadge({ name, showIcon = true, size = 'sm' }) {
  const paddingClass =
    size === 'md' ? 'px-3 py-1.5 text-xs' : 'px-2.5 py-1 text-[11px] sm:text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--border-accent)] hover:text-[var(--text-primary)] ${paddingClass}`}
    >
      {showIcon && <TechIcon name={name} className="h-3.5 w-3.5 text-[var(--accent-primary)]" />}
      <span>{name}</span>
    </span>
  );
}
