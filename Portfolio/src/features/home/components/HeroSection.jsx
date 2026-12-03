import { Button } from 'antd';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Building2, CheckCircle2, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../../../assets/icons/TechIcons';
import { ResumeButton } from '../../../components/common/ResumeButton';
import { personalData } from '../../../data/personalData';
import { scrollToSection } from '../../../utils/scroll';
import { HeroVisual } from './HeroVisual';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[calc(100vh-2rem)] items-center pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <motion.div {...fadeUp(0.05)} className="mb-5 inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-[var(--bg-chip)] px-3.5 py-1.5 font-mono-tech text-xs font-medium text-[var(--accent-primary)]">
                <Building2 className="h-3.5 w-3.5" />
                <span>
                  {personalData.designation} &middot; {personalData.currentCompany}
                </span>
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.1)}
              className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]"
            >
              {personalData.hero.greeting}
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-4 font-display text-xl font-semibold leading-snug text-[var(--text-primary)]/90 sm:text-2xl lg:text-[1.65rem]"
            >
              <span className="text-gradient-accent">Full Stack Developer</span> building modern,
              scalable and user-focused web applications.
            </motion.p>

            <motion.p
              {...fadeUp(0.22)}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base sm:leading-relaxed"
            >
              {personalData.hero.supportingText}
            </motion.p>

            {/* Key engineering highlights */}
            <motion.div
              {...fadeUp(0.28)}
              className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              {personalData.hero.highlights.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>

            {/* Primary Actions */}
            <motion.div
              {...fadeUp(0.34)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button
                type="primary"
                size="large"
                onClick={() => scrollToSection('projects')}
                className="!inline-flex !h-11 !items-center !gap-2 !rounded-xl !border-0 !bg-gradient-to-r !from-[#3B82F6] !to-[#06B6D4] !px-6 !text-sm !font-semibold !text-white !shadow-lg hover:!opacity-95"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </Button>

              <ResumeButton
                variant="default"
                size="large"
                label="Download Resume"
                className="!h-11 !px-5 !text-sm"
              />

              <Button
                type="default"
                size="large"
                onClick={() => scrollToSection('contact')}
                icon={<Mail className="h-4 w-4" />}
                className="!inline-flex !h-11 !items-center !gap-2 !rounded-xl !border-[var(--border-subtle)] !bg-[var(--bg-surface)] !px-5 !text-sm !font-semibold !text-[var(--text-primary)] hover:!border-[var(--border-accent)] hover:!text-[var(--accent-primary)]"
              >
                Contact Me
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              {...fadeUp(0.4)}
              className="mt-7 flex items-center gap-4 border-t border-[var(--border-subtle)] pt-6"
            >
              <span className="font-mono-tech text-xs tracking-wider text-[var(--text-muted)] uppercase">
                Connect
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ruturaj Bhandari GitHub"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-all hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
                >
                  <GitHubIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ruturaj Bhandari LinkedIn"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-all hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
