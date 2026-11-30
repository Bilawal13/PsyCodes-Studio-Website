import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export interface PortfolioItem {
  id: string;
  category: 'mobile' | 'games' | 'web' | 'ai';
  categoryLabel: string;
  categoryColor: string;
  title: string;
  status: string;
  statusColor: string;
  description: string;
  image: string;
  tech: string[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'fitlyfe',
    category: 'mobile',
    categoryLabel: 'Mobile App · Flutter',
    categoryColor: 'text-tertiary',
    title: 'FitLyfe Calorie Engine',
    status: 'Active Beta',
    statusColor: 'text-tertiary',
    description: 'Nutritional streak monitoring and calorie budgeting app built with high-velocity Dart code, local-first storage, and clean dashboard telemetries.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkwU0RE3LUT7_tPA4YEBrr_XCkRfhJbm3vJPRApy47AeiPm5zY6YgctTLmgEuQwR26-6RTZB6DOy1VbypSDmF9fvWfM4CpTMnD3pru1e2SCDvXbO4nBgPOihbpZdClzW_BXgI_wGYyu0RRtWlM7NGw2XH8i_kzLpd8Jqiph_yaVsNd2VKaOZyv6Dqqu8yqVW2NKHOpQalGe-sCd3HJs7-I4NubI-8z8GWHKOXLgok',
    tech: ['Flutter', 'Dart', 'HealthKit'],
  },
  {
    id: 'cocoa',
    category: 'games',
    categoryLabel: 'Game · Unity 2D',
    categoryColor: 'text-secondary',
    title: 'Hot Cocoa Run',
    status: 'In Production',
    statusColor: 'text-secondary',
    description: 'Fast-paced environmental puzzle & delivery gameplay. Features customized thermal simulation scripts, game controller haptics, and cozy stylized shaders.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRjeuddGXkJXw0R-vWcpHzw_KrbkN2M0_tt2O2hLgnFA2wSZGlrEsG8UjK61HKfV1U4VED8aXZRwOWOD7PdDe2axZbCqm9gT-tO_M7nWEgQwnfHAAXElvrSiXMUtJydWGUlQIOkDW6lpUU6G9BQzXlpJqtH2nxr9LvJQHUhhbZztkgBTTyH5CXxzAsYZZbJtjNwPLFQ_N7X54xpdEjDNfq2dykDw6Duy3wOzF9iJs',
    tech: ['Unity 6', 'C# Script', 'Pixel URP'],
  },
  {
    id: 'studio-web',
    category: 'web',
    categoryLabel: 'Web Platform · Next-Gen',
    categoryColor: 'text-primary',
    title: 'PsyCodes Studio Digital Engine',
    status: 'Live System',
    statusColor: 'text-primary',
    description: 'The high-performance web agency platform boasting fluid animations, zero cumulative layout shift, customized theme tokens, and dynamic interactive modals.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6bFUrbWIRF7ghgZhG4II3vnwjuXAk0cJ8tn710VcFtBHt4CWAqqYhzJ9kN6mTkfKmLPAhDs_nHfTvUXp9o3FKGdzvoXC8EWC_bwMJcFj33Eoek5SrSuk1keQs_wTzMrngSjiwqUfXAUig4yq8houBhVnhBWYvwVcmOcG0i0KrQV1HzQMt2Ds6-hCznD0PUI_DOdDxM_iElz28DOFKrPHW4mpiSoRaAwE45Cy8JxQ',
    tech: ['HTML5/JS', 'Tailwind', 'Tokens'],
  },
  {
    id: 'ai-agent',
    category: 'ai',
    categoryLabel: 'AI Solution · Neural Agent',
    categoryColor: 'text-tertiary',
    title: 'Autonomous Agent Pipeline',
    status: 'Production Ready',
    statusColor: 'text-tertiary',
    description: 'Bespoke LLM-powered context pipeline capable of routing inbound client requests, classifying technical tickets, and executing structured API commands.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnOQUzbRsCCOVOYUqrdyZhcuzSq5IbR0K8NrBbSZYlaB7PyL8YedYQLvObpuLlCxgw7xVaQhTusrH2ETuIOX8kYYVTkArHVwd6J4as9yxhhs64QUYiYOtpDJL4DC_b_V4kT1gwvqaDT7hZliDJW273Zfa31tgBiYH9FeRa8sQ18QvNGkbPwyQNKU4dakqyowB3lIYMOAXfhVycRK4Toe0Bcym647pbOfD8LNEWYUw',
    tech: ['Python', 'OpenAI', 'Vector DB'],
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'games', label: 'Games' },
  { id: 'ai', label: 'AI Solutions' },
  { id: 'web', label: 'Web Platforms' },
];

export interface HomePortfolioSectionProps {
  onSelectProject: (projectId: string) => void;
}

/**
 * HomePortfolioSection - Section D: OUR WORK (FILTERABLE PORTFOLIO & DETAIL MODAL)
 * Accurately built from the Stitch redesign specifications.
 */
export const HomePortfolioSection: React.FC<HomePortfolioSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredItems = activeCategory === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section className="w-full px-gutter lg:px-margin py-24 bg-surface-container-lowest/60 relative border border-border-glass" id="work">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="flex flex-col gap-2">
            <span className="font-label-code text-label-code text-tertiary uppercase tracking-widest font-mono">
              OUR WORK
            </span>
            <h2 className="font-headline-lg text-headline-lg font-bold text-text-primary tracking-tight">
              From Concepts To Real-World Products
            </h2>
          </div>
          <p className="font-body-md text-body-md text-text-muted max-w-md">
            Explore curated studio deliveries across cross-platform mobile apps, bespoke game builds, intelligent automation, and modern web architectures.
          </p>
        </div>

        {/* Filter Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none" id="portfolio-filter-bar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`portfolio-filter-btn px-4 py-2 rounded-lg font-button-text text-button-text shadow-sm transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-primary-container text-on-primary-container'
                  : 'bg-surface-container-high text-on-surface-variant hover:text-text-primary border border-border-glass'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left" id="portfolio-cards-container">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="portfolio-card group bg-surface-deep/80 hover:bg-surface-container-high/60 rounded-2xl p-6 shadow-md transition-all duration-300 flex flex-col justify-between border border-border-glass"
              data-category={item.category}
            >
              <div className="flex flex-col gap-4">
                <div className="relative rounded-xl overflow-hidden aspect-[16/9] bg-surface-container-lowest border border-border-glass">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className={`absolute top-3 left-3 px-2.5 py-1 rounded bg-surface-deep/90 ${item.categoryColor} font-label-badge text-[11px] backdrop-blur-md border border-border-glass font-mono`}>
                    {item.categoryLabel}
                  </span>
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-headline-sm text-headline-sm font-semibold text-text-primary">
                      {item.title}
                    </h3>
                    <span className={`font-label-badge ${item.statusColor} text-[11px] uppercase font-mono`}>
                      ● {item.status}
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-text-muted mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 flex items-center justify-between border-t border-border-glass/40">
                <div className="flex items-center gap-2 flex-wrap">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="font-label-code text-[11px] px-2 py-0.5 rounded bg-surface-container-low text-text-muted border border-border-glass/50 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => onSelectProject(item.id)}
                  className={`inline-flex items-center gap-1 ${item.categoryColor} font-button-text text-button-text hover:underline cursor-pointer`}
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
