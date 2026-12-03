import { motion, useReducedMotion } from 'framer-motion';
import { Database, Layout, Server, Wrench } from 'lucide-react';
import { TechIcon } from '../../../assets/icons/TechIcons';
import { Reveal } from '../../../components/animations/Reveal';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
};

export function SkillCategoryCard({ categoryGroup, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();
  const CategoryIcon = CATEGORY_ICONS[categoryGroup.id] || Layout;

  return (
    <Reveal delay={index * 0.06} className="h-full">
      <div className="surface-card flex h-full flex-col rounded-2xl p-6">
        <div className="mb-5 flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-chip)] text-[var(--accent-primary)]">
              <CategoryIcon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {categoryGroup.category}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {categoryGroup.subtitle}
              </p>
            </div>
          </div>

          <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--text-muted)]">
            {categoryGroup.items.length} skills
          </span>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {categoryGroup.items.map((skill) => (
            <motion.div
              key={skill.name}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.18 }}
              className="group flex items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/65 p-3 transition-colors duration-200 hover:border-[var(--border-accent)] hover:bg-[var(--bg-chip)]"
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-primary)] transition-colors group-hover:border-[var(--border-accent)]">
                <TechIcon name={skill.name} className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                  {skill.name}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-[var(--text-muted)]">
                  {skill.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
