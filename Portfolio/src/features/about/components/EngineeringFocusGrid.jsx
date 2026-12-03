import { Layers, Radio, Server, ShieldCheck } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '../../../components/animations/StaggerContainer';

const FOCUS_ICONS = [Layers, Server, Radio, ShieldCheck];

export function EngineeringFocusGrid({ focusAreas }) {
  return (
    <StaggerContainer className="grid gap-4 sm:grid-cols-2">
      {focusAreas.map((item, idx) => {
        const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
        return (
          <StaggerItem key={item.title}>
            <div className="surface-card flex h-full flex-col rounded-2xl p-5 sm:p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-chip)] text-[var(--accent-primary)]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </p>
            </div>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}
