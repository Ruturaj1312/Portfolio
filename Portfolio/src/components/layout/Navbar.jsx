import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { useMemo, useState } from 'react';
import { personalData } from '../../data/personalData';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { scrollToSection } from '../../utils/scroll';
import { BrandLogo } from '../common/BrandLogo';
import { ResumeButton } from '../common/ResumeButton';
import { ThemeToggle } from '../common/ThemeToggle';
import { MobileDrawer } from './MobileDrawer';

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const sectionIds = useMemo(() => personalData.navLinks.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const { progress, isScrolled } = useScrollProgress(20);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'surface-glass border-b border-[var(--border-subtle)] shadow-sm'
            : 'bg-transparent'
        }`}
      >
        {/* Scroll Progress Hairline */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] transition-[width] duration-75"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1.5 lg:flex"
          >
            {personalData.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={`relative rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-[var(--border-accent)] bg-[var(--bg-chip)]"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle />
            <ResumeButton variant="primary" size="middle" label="Resume" className="!h-9 !px-4" />
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-accent)]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
