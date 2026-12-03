import { Button, Drawer } from 'antd';
import { Mail, X } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../../assets/icons/TechIcons';
import { personalData } from '../../data/personalData';
import { scrollToSection } from '../../utils/scroll';
import { BrandLogo } from '../common/BrandLogo';
import { ResumeButton } from '../common/ResumeButton';
import { ThemeToggle } from '../common/ThemeToggle';

export function MobileDrawer({ open, onClose, activeSection }) {
  const handleNavigate = (sectionId) => {
    onClose();
    setTimeout(() => scrollToSection(sectionId), 120);
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      placement="right"
      size="default"
      width={300}
      closeIcon={null}
      className="portfolio-antd-drawer"
      title={
        <div className="flex items-center justify-between">
          <BrandLogo onClick={onClose} />
          <Button
            type="text"
            aria-label="Close navigation menu"
            onClick={onClose}
            icon={<X className="h-5 w-5 text-[var(--text-secondary)]" />}
            className="!flex !h-9 !w-9 !items-center !justify-center !rounded-xl !border !border-[var(--border-subtle)]"
          />
        </div>
      }
    >
      <nav aria-label="Mobile navigation" className="flex h-full flex-col justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          {personalData.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(link.id);
                }}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? 'border border-[var(--border-accent)] bg-[var(--bg-chip)] text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                )}
              </a>
            );
          })}
        </div>

        <div className="space-y-4 border-t border-[var(--border-subtle)] pt-5">
          <div className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5">
            <span className="text-xs font-medium text-[var(--text-secondary)]">Appearance</span>
            <ThemeToggle />
          </div>

          <ResumeButton variant="primary" size="large" label="Download Resume" block />

          <div className="flex items-center justify-center gap-3 pt-1">
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personalData.email}`}
              aria-label="Send email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </nav>
    </Drawer>
  );
}
