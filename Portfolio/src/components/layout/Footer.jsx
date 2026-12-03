import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../../assets/icons/TechIcons';
import { personalData } from '../../data/personalData';
import { scrollToSection } from '../../utils/scroll';
import { BrandLogo } from '../common/BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <BrandLogo />
            <p className="max-w-md text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {personalData.professionalTitle} &middot; Building scalable MERN stack web
              applications and enterprise admin interfaces.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
            {personalData.navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="transition-colors hover:text-[var(--accent-primary)]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalData.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              aria-label="Back to top"
              className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} {personalData.name}. Built with React.js, Tailwind CSS &amp; Ant Design.</p>
          <p className="font-mono-tech">{personalData.email}</p>
        </div>
      </div>
    </footer>
  );
}
