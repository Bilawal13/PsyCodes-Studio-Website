import React from 'react';
import { HomeHero } from '../../components/home/HomeHero';
import { HomeManifestoSection } from '../../components/home/HomeManifestoSection';
import { HomeServicesSection } from '../../components/home/HomeServicesSection';
import { HomeLabSection } from '../../components/home/HomeLabSection';
import { HomeImpactSection } from '../../components/home/HomeImpactSection';
import { HomeWhyUsSection } from '../../components/home/HomeWhyUsSection';
import { HomeProcessSection } from '../../components/home/HomeProcessSection';
import { HomePsychoSection } from '../../components/home/HomePsychoSection';
import { HomeCTASection } from '../../components/home/HomeCTASection';
import { ScrollReveal } from '../../components/common/ScrollReveal';

/**
 * HomePage - Primary landing experience for PsyCodes Studio.
 * Faithfully redesigned to strictly match the Obsidian Engineering minimal redesign specifications.
 */
export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col w-full text-text-main bg-background">
      {/* SECTION 1: REFINED MINIMALIST HERO */}
      <HomeHero />

      {/* SECTION 2: STUDIO MANIFESTO & CLIENT VALUE */}
      <ScrollReveal amount={0.05}>
        <HomeManifestoSection />
      </ScrollReveal>

      {/* SECTION 3: ENGINEERING CAPABILITIES & PRACTICE PILLARS (Sticky Deck - no transform ancestor) */}
      <HomeServicesSection />

      {/* SECTION 4: PSYCODES LAB & R&D SHOWCASE (Sticky Title - cards reveal individually) */}
      <HomeLabSection />

      {/* SECTION 5: CLIENT IMPACT & TRACK RECORD */}
      <ScrollReveal amount={0.05}>
        <HomeImpactSection />
      </ScrollReveal>

      {/* SECTION 6: WHY PSYCODES & TEAM OF BRILLIANCE */}
      <ScrollReveal amount={0.05}>
        <HomeWhyUsSection />
      </ScrollReveal>

      {/* SECTION 7: FIVE-STAGE DELIVERY METHODOLOGY */}
      <ScrollReveal amount={0.05}>
        <HomeProcessSection />
      </ScrollReveal>

      {/* SECTION 7.5: MEET PSYCHO - MASCOT INTRODUCTION & LIQUID GLASS TYPOGRAPHY */}
      <ScrollReveal amount={0.05}>
        <HomePsychoSection />
      </ScrollReveal>

      {/* SECTION 8: FINAL CALL TO ACTION */}
      <ScrollReveal amount={0.05}>
        <HomeCTASection />
      </ScrollReveal>
    </div>
  );
};

export default HomePage;