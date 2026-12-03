import { Button } from 'antd';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, Info, Layers } from 'lucide-react';
import { TechBadge } from '../../../components/common/TechBadge';
import { ProjectPreview } from './ProjectPreview';

export function ProjectCard({ project, onViewDetails, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const visibleFeatures = project.features.slice(0, 6);
  const remainingFeatureCount = Math.max(0, project.features.length - visibleFeatures.length);
  const hasTech = project.technologies && project.technologies.length > 0;
  const visibleTech = hasTech ? project.technologies.slice(0, 6) : [];
  const remainingTechCount = hasTech
    ? Math.max(0, project.technologies.length - visibleTech.length)
    : 0;
  const hasContributions = project.contributions && project.contributions.length > 0;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className="surface-card group flex h-full flex-col overflow-hidden rounded-2xl p-5 sm:p-6"
    >
      {/* Preview / Screenshot */}
      <ProjectPreview project={project} />

      {/* Header */}
      <div className="mt-5 flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-chip)] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--accent-primary)]">
            <Layers className="h-3 w-3" />
            {project.category}
          </span>
          <h3 className="mt-2.5 font-display text-xl font-bold text-[var(--text-primary)]">
            {project.name}
          </h3>
        </div>
      </div>

      <p className="mt-1 font-mono-tech text-xs text-[var(--text-muted)]">{project.role}</p>

      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
        {project.description}
      </p>

      {/* Features / Platform Modules */}
      <div className="mt-5">
        <h4 className="mb-2 font-mono-tech text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
          {project.isPublicScopeOnly ? 'Platform Modules (Publicly Available)' : 'Key Features'}
        </h4>
        <ul className="space-y-1.5">
          {visibleFeatures.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-xs text-[var(--text-secondary)] sm:text-sm"
            >
              <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
              <span className="truncate">{feature}</span>
            </li>
          ))}
        </ul>
        {remainingFeatureCount > 0 && (
          <p className="mt-1.5 pl-5 font-mono-tech text-[11px] text-[var(--accent-primary)]">
            +{remainingFeatureCount} more modules
          </p>
        )}
      </div>

      {/* Role Highlight or Scope Distinction */}
      {hasContributions ? (
        <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-3">
          <p className="font-mono-tech text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            My Contribution Highlight
          </p>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            {project.contributions[0]}
          </p>
        </div>
      ) : (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-3">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]" />
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Displays publicly available platform capabilities. Personal module scope is kept
            separate until confirmed.
          </p>
        </div>
      )}

      {/* Tech Stack (only shown when confirmed) */}
      {hasTech && (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {visibleTech.map((tech) => (
            <TechBadge key={tech} name={tech} showIcon={false} />
          ))}
          {remainingTechCount > 0 && (
            <span className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-muted)]">
              +{remainingTechCount}
            </span>
          )}
        </div>
      )}

      {/* Footer Actions */}
      <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row">
        <Button
          type="primary"
          block
          size="large"
          onClick={() => onViewDetails(project)}
          className="!inline-flex !h-10 !items-center !justify-center !gap-2 !rounded-xl !border !border-[var(--border-accent)] !bg-[var(--bg-chip)] !text-sm !font-semibold !text-[var(--accent-primary)] !shadow-none transition-all hover:!bg-[var(--accent-primary)] hover:!text-white"
        >
          <span>View Details</span>
          <ArrowUpRight className="h-4 w-4" />
        </Button>

        {project.websiteUrl && (
          <Button
            type="default"
            size="large"
            href={project.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            icon={<ExternalLink className="h-4 w-4" />}
            className="!inline-flex !h-10 !shrink-0 !items-center !justify-center !gap-1.5 !rounded-xl !border-[var(--border-subtle)] !bg-[var(--bg-secondary)] !px-4 !text-sm !font-semibold !text-[var(--text-primary)] hover:!border-[var(--border-accent)] hover:!text-[var(--accent-primary)]"
          >
            Visit Site
          </Button>
        )}
      </div>
    </motion.article>
  );
}
