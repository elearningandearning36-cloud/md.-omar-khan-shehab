import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  SKILL_GROUPS,
  type InquiryTopic,
  type SkillCategory,
} from '../data/cvData';

interface SkillsSectionProps {
  onInquireTopic: (topic: InquiryTopic) => void;
}

const CATEGORY_TABS: { value: SkillCategory; label: string }[] = [
  { value: 'All', label: 'All Capabilities' },
  { value: 'Design & Media', label: 'Design & Media' },
  { value: 'Web & Digital', label: 'Web & Digital' },
  { value: 'Office & Data', label: 'Office & Data' },
];

export function SkillsSection({ onInquireTopic }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');

  const visibleGroups =
    activeCategory === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === activeCategory);

  return (
    <section id="skills" className="py-20 bg-[#0D1119] border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#E5B84B] mb-2">
              Core Capabilities &amp; Technical Stack
            </p>
            <h2
              className="font-display text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#F8FAFC]"
              style={{ textWrap: 'balance' }}
            >
              Practical execution across design, web, and office operations.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter capabilities by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0A0D14] border border-white/10 rounded-lg self-start md:self-auto print:hidden"
          >
            {CATEGORY_TABS.map((tab) => {
              const selected = activeCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveCategory(tab.value)}
                  aria-pressed={selected}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#E5B84B] text-[#0A0D14] font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleGroups.map((group) => {
            const spanClass =
              activeCategory === 'All' && group.span === 'wide'
                ? 'lg:col-span-2'
                : activeCategory === 'All'
                ? 'lg:col-span-1'
                : 'lg:col-span-3';

            return (
              <article
                key={group.id}
                className={`${spanClass} p-6 lg:p-8 rounded-xl border border-white/10 bg-[#111622] hover:border-white/20 transition-colors flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-white/10">
                    <div>
                      <span className="font-mono text-xs text-[#E5B84B] tabular-nums">
                        {group.index} {group.category}
                      </span>
                      <h3 className="font-display text-xl lg:text-2xl font-semibold text-[#F8FAFC] mt-1">
                        {group.headline}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                      {group.skills.length} Tools
                    </span>
                  </div>

                  <p className="text-sm text-slate-300/90 leading-relaxed mt-4 mb-6">
                    {group.summary}
                  </p>

                  <div className="mb-6 pb-6 border-b border-white/10">
                    <h4 className="text-xs font-medium text-slate-400 mb-3">
                      Key Deliverables
                    </h4>
                    <ul className="space-y-2">
                      {group.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-200"
                        >
                          <Check
                            className="w-4 h-4 text-[#E5B84B] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`grid grid-cols-1 ${
                      group.skills.length >= 4 || activeCategory !== 'All'
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-1'
                    } gap-3`}
                  >
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-4 rounded-lg bg-[#0A0D14] border border-white/10"
                      >
                        <div className="text-sm font-semibold text-[#F8FAFC] mb-1">
                          {skill.name}
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {skill.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4 print:hidden">
                  <span className="text-xs text-slate-400">
                    Available for entry-level &amp; project assignments
                  </span>
                  <button
                    type="button"
                    onClick={() => onInquireTopic(group.inquiryTopic)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5B84B] hover:text-[#F0C860] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Inquire About This Scope
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
