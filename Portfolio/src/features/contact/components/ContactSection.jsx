import { Button } from 'antd';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../../../assets/icons/TechIcons';
import { useState } from 'react';
import { Reveal } from '../../../components/animations/Reveal';
import { ResumeButton } from '../../../components/common/ResumeButton';
import { SectionHeader } from '../../../components/common/SectionHeader';
import { personalData } from '../../../data/personalData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  };

  return (
    <section id="contact" className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect"
          description="Reach out directly via email, phone, GitHub, or LinkedIn for engineering discussions and technical collaborations."
        />

        <Reveal>
          <div className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[var(--accent-glow)] blur-3xl"
            />

            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left Info */}
              <div className="space-y-4 lg:col-span-6">
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  Direct Communication Channels
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  You can reach me directly by email or phone, explore my repositories on GitHub,
                  or connect with me on LinkedIn. My resume is also available for immediate download.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button
                    type="primary"
                    size="large"
                    href={`mailto:${personalData.email}`}
                    icon={<Mail className="h-4 w-4" />}
                    className="!inline-flex !h-11 !items-center !gap-2 !rounded-xl !border-0 !bg-gradient-to-r !from-[#3B82F6] !to-[#06B6D4] !px-6 !text-sm !font-semibold !text-white !shadow-md hover:!opacity-95"
                  >
                    Email Me
                  </Button>

                  <Button
                    type="default"
                    size="large"
                    onClick={handleCopyEmail}
                    icon={copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    className="!inline-flex !h-11 !items-center !gap-2 !rounded-xl !border-[var(--border-subtle)] !bg-[var(--bg-secondary)] !px-5 !text-sm !font-semibold !text-[var(--text-primary)] hover:!border-[var(--border-accent)]"
                  >
                    {copied ? 'Email Copied' : 'Copy Email'}
                  </Button>

                  <ResumeButton
                    variant="default"
                    size="large"
                    label="Download Resume"
                    className="!h-11 !px-5 !text-sm"
                  />
                </div>
              </div>

              {/* Right Cards */}
              <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-6">
                <a
                  href={`mailto:${personalData.email}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 transition-all hover:border-[var(--border-accent)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-chip)] text-[var(--accent-primary)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]" />
                  </div>
                  <div className="mt-4">
                    <p className="font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                      Email
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[var(--text-primary)]">
                      {personalData.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${personalData.phone.replace(/\s+/g, '')}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 transition-all hover:border-[var(--border-accent)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-chip)] text-[var(--accent-primary)]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]" />
                  </div>
                  <div className="mt-4">
                    <p className="font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                      Phone
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                      {personalData.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 transition-all hover:border-[var(--border-accent)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-chip)] text-[var(--accent-primary)]">
                      <GitHubIcon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]" />
                  </div>
                  <div className="mt-4">
                    <p className="font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                      GitHub
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[var(--text-primary)]">
                      github.com/Ruturaj1312
                    </p>
                  </div>
                </a>

                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 p-4 transition-all hover:border-[var(--border-accent)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-chip)] text-[var(--accent-primary)]">
                      <LinkedInIcon className="h-4 w-4" />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]" />
                  </div>
                  <div className="mt-4">
                    <p className="font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                      LinkedIn
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[var(--text-primary)]">
                      linkedin.com/in/ruturaj-bhandari
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
