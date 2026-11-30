import React, { useState } from 'react';
import { 
  Flame, 
  Utensils, 
  Award, 
  TrendingUp, 
  Eye, 
  Smartphone,
  Check
} from 'lucide-react';

export interface FitLyfeShowcaseProps {
  onOpenModal: (projectSlug: string) => void;
}

type FitLyfeTab = 'calorie' | 'food' | 'rank';

/**
 * FitLyfeShowcase - Proprietary mobile health & fitness product showcase for the Home page.
 * Strictly recreated from the Stitch Cyber Luxe redesign.
 */
export const FitLyfeShowcase: React.FC<FitLyfeShowcaseProps> = ({ onOpenModal }) => {
  const [activeTab, setActiveTab] = useState<FitLyfeTab>('calorie');

  return (
    <div className="relative bg-surface-deep/80 rounded-3xl p-8 lg:p-12 shadow-2xl overflow-hidden border border-border-glass">
      {/* Accent Glow background */}
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-tertiary/10 blur-[100px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Column: Product Info & Highlights */}
        <div className="lg:col-span-6 flex flex-col gap-5 text-left">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-tertiary/10 text-tertiary font-label-badge text-label-badge uppercase tracking-wider flex items-center gap-1.5 border border-tertiary/20 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
              Launching Soon · Mobile
            </span>
            <span className="font-label-code text-[12px] text-text-muted font-mono">Flutter / Cross-Platform</span>
          </div>

          <h3 className="font-headline-lg text-headline-lg font-bold text-text-primary">
            FitLyfe
          </h3>

          <p className="font-body-lg text-body-lg text-text-muted leading-relaxed">
            A smart, friction-free calorie and fitness tracking application designed to transform wellness routines into effortless daily streaks. Engineered with an offline-first architecture, rich nutritional telemetry, and gamified tier progressions.
          </p>

          {/* Feature Bullet Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-surface-container-high/60 shadow-sm border border-border-glass">
              <Flame className="w-5 h-5 text-tertiary shrink-0 mt-0.5" />
              <div>
                <div className="font-button-text text-button-text text-text-primary">Daily Calorie Engine</div>
                <div className="font-body-sm text-[12px] text-text-muted">Dynamic macro calculation</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-surface-container-high/60 shadow-sm border border-border-glass">
              <Utensils className="w-5 h-5 text-tertiary shrink-0 mt-0.5" />
              <div>
                <div className="font-button-text text-button-text text-text-primary">Curated Food Library</div>
                <div className="font-body-sm text-[12px] text-text-muted">Regional meal presets</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-surface-container-high/60 shadow-sm border border-border-glass">
              <Award className="w-5 h-5 text-tertiary shrink-0 mt-0.5" />
              <div>
                <div className="font-button-text text-button-text text-text-primary">Gamified Rank Roadmap</div>
                <div className="font-body-sm text-[12px] text-text-muted">Badges &amp; streak momentum</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-surface-container-high/60 shadow-sm border border-border-glass">
              <TrendingUp className="w-5 h-5 text-tertiary shrink-0 mt-0.5" />
              <div>
                <div className="font-button-text text-button-text text-text-primary">Metabolic Analytics</div>
                <div className="font-body-sm text-[12px] text-text-muted">Interactive trend charts</div>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-4 pt-4 flex-wrap">
            <button
              onClick={() => onOpenModal('fitlyfe')}
              className="px-space-md py-2.5 rounded-lg bg-primary-container hover:bg-primary-container/80 text-on-primary-container font-button-text text-button-text shadow-md transition-all flex items-center gap-2"
            >
              <span>View Product Breakdown</span>
              <Eye className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-text-muted font-body-sm text-body-sm px-3 py-2 rounded bg-surface-container-high border border-border-glass">
              <Smartphone className="w-4 h-4 text-tertiary" />
              <span>Google Play Alpha Pending</span>
            </div>
          </div>
        </div>

        {/* Right: Interactive Dynamic Mockup with In-Card Telemetry */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-4 shadow-2xl border border-border-glass">
            {/* Tab Header Simulator */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-border-glass/40">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
                <span className="ml-2 font-label-code text-[11px] text-text-muted font-mono">FitLyfe_v1.0.apk</span>
              </div>
              <span className="font-label-badge text-[10px] px-2 py-0.5 rounded bg-tertiary/20 text-tertiary font-mono">
                ACTIVE PROFILE
              </span>
            </div>

            {/* Product Graphic Simulation Preview */}
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-surface-deep border border-border-glass">
              <img
                className="w-full h-full object-cover"
                alt="FitLyfe App UI with dark glass aesthetics and cyan activity trackers"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4VTDfV43Xr8GyNOzSA3PVa7tDsWhOGwRHsNSRkabc9wg0yIVMItWoOFmmOIBBmpiP7wy0Tf0vdXkyCveTTEZ0nTjvxKL2al0voAWhpRFwB6HobM6qXZ_ppFpQdYSqlBA4CJqmbJNcEE_xzffbGobkYktwwdzH_-TwPwn11KmXLzyzsq5DdR2UXurlFAIqxie81NeYUknKzRDpKp1ug4dmR6oK36Jsh5xfivkY1XM"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-deep via-transparent to-transparent pointer-events-none" />

              {/* Dynamic Telemetry Pill according to active tab */}
              <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-surface-deep/90 backdrop-blur-md flex items-center justify-between border border-border-glass">
                {activeTab === 'calorie' && (
                  <>
                    <div>
                      <span className="font-label-badge text-[10px] text-tertiary font-mono">TODAY'S INTAKE</span>
                      <p className="font-headline-sm text-headline-sm font-bold text-text-primary">1,840 / 2,200 kcal</p>
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-high text-tertiary font-label-badge text-[11px] border border-border-glass font-mono">
                      <Flame className="w-3.5 h-3.5 text-tertiary" />
                      <span>14 Day Streak</span>
                    </div>
                  </>
                )}

                {activeTab === 'food' && (
                  <>
                    <div>
                      <span className="font-label-badge text-[10px] text-tertiary font-mono">NUTRITIONAL DATABASE</span>
                      <p className="font-headline-sm text-headline-sm font-bold text-text-primary">10,480 Verified Foods</p>
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-high text-tertiary font-label-badge text-[11px] border border-border-glass font-mono">
                      <Check className="w-3.5 h-3.5 text-tertiary" />
                      <span>Offline SQLite</span>
                    </div>
                  </>
                )}

                {activeTab === 'rank' && (
                  <>
                    <div>
                      <span className="font-label-badge text-[10px] text-secondary font-mono">CONSISTENCY TIER</span>
                      <p className="font-headline-sm text-headline-sm font-bold text-text-primary">Iron Titan (Tier 7)</p>
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded bg-surface-container-high text-secondary font-label-badge text-[11px] border border-border-glass font-mono">
                      <Award className="w-3.5 h-3.5 text-secondary" />
                      <span>Top 5% Streaks</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Mockup Tab Switcher Navigation */}
            <div className="grid grid-cols-3 gap-2 mt-3 pt-1">
              <button
                type="button"
                className={`py-2 px-2 rounded-lg text-[12px] font-medium text-center transition-colors cursor-pointer border ${
                  activeTab === 'calorie'
                    ? 'bg-surface-container-high text-text-primary border-tertiary/40 shadow-sm'
                    : 'bg-surface-container text-text-muted hover:bg-surface-container-high border-border-glass'
                }`}
                onClick={() => setActiveTab('calorie')}
              >
                Daily Calorie
              </button>
              <button
                type="button"
                className={`py-2 px-2 rounded-lg text-[12px] font-medium text-center transition-colors cursor-pointer border ${
                  activeTab === 'food'
                    ? 'bg-surface-container-high text-text-primary border-tertiary/40 shadow-sm'
                    : 'bg-surface-container text-text-muted hover:bg-surface-container-high border-border-glass'
                }`}
                onClick={() => setActiveTab('food')}
              >
                Food Library
              </button>
              <button
                type="button"
                className={`py-2 px-2 rounded-lg text-[12px] font-medium text-center transition-colors cursor-pointer border ${
                  activeTab === 'rank'
                    ? 'bg-surface-container-high text-text-primary border-tertiary/40 shadow-sm'
                    : 'bg-surface-container text-text-muted hover:bg-surface-container-high border-border-glass'
                }`}
                onClick={() => setActiveTab('rank')}
              >
                Rank Roadmap
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
