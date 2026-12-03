import { Button, Modal } from 'antd';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Crown,
  ExternalLink,
  FileText,
  Info,
  Layers,
  Share2,
  Shield,
  Wrench,
} from 'lucide-react';
import { TechBadge } from '../../../components/common/TechBadge';
import { ProjectPreview } from './ProjectPreview';

const MODULE_ICONS = {
  'course-management': BookOpen,
  'learning-practice': Award,
  'membership-management': Crown,
  'professional-resources': FileText,
  'career-consultation': Compass,
  'affiliate-program': Share2,
};

export function ProjectDetailModal({ project, open, onClose }) {
  if (!project) return null;

  const hasTech = project.technologies && project.technologies.length > 0;
  const hasContributions = project.contributions && project.contributions.length > 0;
  const hasModuleGroups = project.moduleGroups && project.moduleGroups.length > 0;
  const overviewList = project.overviewParagraphs || [project.description];

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={880}
      centered
      className="portfolio-antd-modal"
      aria-labelledby="project-modal-title"
    >
      <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 pr-10 sm:flex-row sm:items-start">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-chip)] px-3 py-1 font-mono-tech text-xs font-medium text-[var(--accent-primary)]">
              <Layers className="h-3.5 w-3.5" />
              {project.category}
            </span>
            <h3
              id="project-modal-title"
              className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
            >
              {project.name}
            </h3>
            <p className="mt-1 font-mono-tech text-xs text-[var(--text-muted)]">
              {project.role}
            </p>
          </div>

          {project.websiteUrl && (
            <Button
              type="primary"
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={<ExternalLink className="h-4 w-4" />}
              className="!inline-flex !h-10 !shrink-0 !items-center !gap-2 !rounded-xl !border-0 !bg-gradient-to-r !from-[#3B82F6] !to-[#06B6D4] !px-4 !text-sm !font-semibold !text-white"
            >
              Visit Official Website
            </Button>
          )}
        </div>

        {/* Visual Preview */}
        <div className="mt-5">
          <ProjectPreview project={project} className="aspect-[16/8]" />
        </div>

        {/* Project Overview */}
        <div className="mt-6">
          <h4 className="font-mono-tech text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Project Overview
          </h4>
          <div className="mt-2 space-y-2.5">
            {overviewList.map((para, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Organized Platform Module Cards (when provided) */}
        {hasModuleGroups ? (
          <div className="mt-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-[var(--accent-secondary)]" />
                <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                  Major Platform Modules (Publicly Available Features)
                </h4>
              </div>
              <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono-tech text-[11px] text-[var(--text-muted)]">
                {project.moduleGroups.length} Modules
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {project.moduleGroups.map((group) => {
                const Icon = MODULE_ICONS[group.id] || Layers;
                return (
                  <div
                    key={group.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-4"
                  >
                    <div className="mb-2.5 flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-accent)] bg-[var(--bg-chip)] text-[var(--accent-primary)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h5 className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {group.title}
                      </h5>
                    </div>
                    <ul className="space-y-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mt-6">
            <div className="mb-3 flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[var(--accent-secondary)]" />
              <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                Implemented Modules &amp; Key Features ({project.features.length})
              </h4>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* My Role & Contributions vs Public Scope Distinction */}
        {hasContributions ? (
          <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-5">
            <div className="mb-3 flex items-center gap-2">
              <Shield className="h-4 w-4 text-[var(--accent-primary)]" />
              <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                My Role &amp; Contributions
              </h4>
            </div>
            <ul className="space-y-2.5">
              {project.contributions.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-chip)] p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
              <div className="space-y-1">
                <h4 className="font-display text-sm font-bold text-[var(--text-primary)]">
                  Scope Note: Public Features vs. Personal Contributions
                </h4>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  The modules listed above represent the publicly available features on{' '}
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--accent-primary)] underline underline-offset-2"
                  >
                    technicalspark.com
                  </a>
                  . Personal module ownership is intentionally kept separate and will be listed once
                  confirmed.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Technologies (only shown when confirmed) */}
        {hasTech && (
          <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
            <h4 className="mb-3 font-mono-tech text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <TechBadge key={tech} name={tech} size="md" />
              ))}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
