import { Tabs } from 'antd';
import { useMemo, useState } from 'react';
import { SectionHeader } from '../../../components/common/SectionHeader';
import { skillsData } from '../../../data/skillsData';
import { SkillCategoryCard } from './SkillCategoryCard';

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const tabItems = useMemo(
    () => [
      { key: 'all', label: 'All Stack' },
      ...skillsData.map((group) => ({
        key: group.id,
        label: group.category,
      })),
    ],
    []
  );

  const visibleGroups = useMemo(() => {
    if (activeTab === 'all') return skillsData;
    return skillsData.filter((group) => group.id === activeTab);
  }, [activeTab]);

  return (
    <section id="skills" className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Technical Skills"
            title="Full Stack Engineering Toolkit"
            description="Technologies and tools used across production frontend interfaces, RESTful Node.js services, MongoDB data modeling, and team delivery."
          />

          <div className="mb-8 lg:mb-12">
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              items={tabItems}
              className="portfolio-antd-tabs"
            />
          </div>
        </div>

        <div
          className={`grid gap-6 ${
            visibleGroups.length === 1 ? 'grid-cols-1 max-w-3xl' : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {visibleGroups.map((group, idx) => (
            <SkillCategoryCard key={group.id} categoryGroup={group} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
