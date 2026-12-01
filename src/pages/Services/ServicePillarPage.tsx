import React, { useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Globe,
  ShoppingBag,
  Smartphone,
  Layers,
  Gamepad2,
  Code2,
  Workflow,
  MessageSquare,
  Sparkles,
  Bot,
  Camera,
  Megaphone,
  Wand2,
  Film,
  Palette,
  PenTool,
  Layout,
  Box,
  Server,
  GitBranch,
  Container,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { ServiceOfferingIcon } from '../../data/servicesData';
import { ServiceOfferingVisual } from '../../components/services/ServiceOfferingVisuals';
import { ScrollReveal } from '../../components/common/ScrollReveal';
import { SEO } from '../../components/common/SEO';
import { usePublishedServices } from '../../hooks/useServices';
import { resolveServicePillar } from '../../services/servicesCatalog';

const renderOfferingIcon = (icon: ServiceOfferingIcon, className = 'w-4 h-4') => {
  switch (icon) {
    case 'globe':
      return <Globe className={className} />;
    case 'shopping-bag':
      return <ShoppingBag className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'gamepad':
      return <Gamepad2 className={className} />;
    case 'code':
      return <Code2 className={className} />;
    case 'workflow':
      return <Workflow className={className} />;
    case 'message-square':
      return <MessageSquare className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'bot':
      return <Bot className={className} />;
    case 'camera':
      return <Camera className={className} />;
    case 'megaphone':
      return <Megaphone className={className} />;
    case 'wand':
      return <Wand2 className={className} />;
    case 'film':
      return <Film className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'pen-tool':
      return <PenTool className={className} />;
    case 'layout':
      return <Layout className={className} />;
    case 'box':
      return <Box className={className} />;
    case 'server':
      return <Server className={className} />;
    case 'git-branch':
      return <GitBranch className={className} />;
    case 'container':
      return <Container className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'trending-up':
      return <TrendingUp className={className} />;
    default:
      return <Layers className={className} />;
  }
};

/**
 * ServicePillarPage - Reusable editorial Service Detail Page template for all 5 PsyCodes Studio categories:
 * /services/development | /services/ai-automation | /services/content-media |
 * /services/design-branding | /services/devops-cloud
 */
export const ServicePillarPage: React.FC = () => {
  const { pillarId } = useParams<{ pillarId: string }>();
  const shouldReduceMotion = useReducedMotion();
  const {
    data: catalogData,
    isLoading,
    isError,
    error,
  } = usePublishedServices();

  const {
    pillar,
    allPillars: visiblePillars,
    relatedPillars: relatedServices,
  } = useMemo(
    () =>
      resolveServicePillar(pillarId, catalogData?.services ?? [], {
        initialized: catalogData?.initialized ?? false,
      }),
    [pillarId, catalogData]
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080C18] text-white flex items-center justify-center px-6">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-[#00DDEB] border-t-transparent animate-spin" />
          <span className="font-mono text-xs text-slate-400">Loading service capability...</span>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#080C18] text-white flex items-center justify-center px-6">
        <div className="max-w-md text-center rounded-2xl bg-[#101426] border border-red-500/30 p-8">
          <p className="font-mono text-xs uppercase tracking-wider text-red-400 mb-2">
            Service Details Unavailable
          </p>
          <p className="text-sm text-slate-300 mb-6">
            {error instanceof Error ? error.message : 'Unable to load service details right now.'}
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 font-mono text-xs text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Services</span>
          </Link>
        </div>
      </div>
    );
  }

  if (!pillar) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div className="relative flex flex-col w-full min-h-screen bg-[#080C18] text-white overflow-x-clip selection:bg-[#00DDEB]/25 selection:text-[#00DDEB]">
      <SEO
        title={`${pillar.title} | PsyCodes Studio`}
        description={pillar.overview}
      />

      {/* Pillar-Tinted Ambient Top Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[640px] sm:w-[820px] h-[380px] rounded-full blur-[150px] opacity-45 -z-10"
        style={{ background: pillar.accent.glow }}
      />

      <div className="max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-8 pb-24 sm:pb-28">
        {/* ================= FULL-VIEWPORT HERO STAGE ================= */}
        <div className="min-h-screen flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10">
          {/* Top Breadcrumb & 5-Category Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono">
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors group"
              >
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                <span>Services</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className={pillar.accent.text}>
                {pillar.number} · {pillar.title}
              </span>
            </nav>

            {/* Compact Category Switcher */}
            <nav
              aria-label="Service Categories"
              className="flex flex-wrap items-center gap-1 bg-[#101426]/90 border border-white/[0.08] rounded-full p-1 w-fit"
            >
              {visiblePillars.map((item) => {
                const isActive = item.id === pillar.id;
                return (
                  <Link
                    key={item.id}
                    to={`/services/${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono transition-colors duration-200 flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#00DDEB] text-[#080C18] font-bold shadow-[0_0_16px_rgba(0,221,235,0.25)]'
                        : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <span>{item.number}</span>
                    <span className="hidden xl:inline text-[11px]">
                      {item.shortName}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* ================= 1. SERVICE HERO ================= */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center my-auto py-8 sm:py-10">
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* SERVICE DETAILS Label + Pillar Index */}
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-400">
                SERVICE DETAILS
              </span>
              <span className="h-px w-8 bg-white/15" />
              <span className={`text-xs font-mono font-bold ${pillar.accent.text}`}>
                {pillar.number} / 05
              </span>
            </div>

            {/* Category Title */}
            <motion.h1
              key={pillar.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, filter: 'blur(8px)' }
              }
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.035em] leading-[1.05] bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent"
            >
              {pillar.title}
            </motion.h1>

            {/* Compelling Hero Headline */}
            <p
              className={`font-display text-xl sm:text-2xl font-semibold tracking-tight bg-gradient-to-r ${pillar.accent.gradientText} bg-clip-text text-transparent`}
            >
              {pillar.heroHeadline}
            </p>

            {/* Concise Description */}
            <p className="font-sans text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl font-normal">
              {pillar.intro}
            </p>

            {/* Service Tags (clickable to jump to Contact pre-filled) */}
            <div className="flex flex-wrap gap-2 pt-2">
              {pillar.serviceTags.map((tag) => (
                <Link
                  key={tag}
                  to={`/contact?subject=${encodeURIComponent(`${pillar.title} — ${tag}`)}`}
                  state={{ subject: `${pillar.title} — ${tag}` }}
                  className="text-xs font-mono px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-200 hover:border-[#00DDEB]/50 hover:bg-white/[0.08] hover:text-white transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Bespoke 3D Category Visual */}
          <div className="lg:col-span-5">
            <motion.div
              key={`hero-visual-${pillar.id}`}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative rounded-[24px] aspect-video bg-[#080C18] border ${pillar.accent.border} overflow-hidden shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]`}
            >
              <img
                src={pillar.heroImage}
                alt={pillar.heroImageAlt}
                decoding="async"
                className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out motion-reduce:transition-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C18]/75 via-transparent to-[#080C18]/10"
              />
            </motion.div>
          </div>
        </section>
        </div>

        {/* ================= 2. SERVICE OVERVIEW ================= */}
        <ScrollReveal>
          <section className="py-14 sm:py-16 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500">
                Overview
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white leading-tight">
                {pillar.positioning}
              </h2>
            </div>

            <div className="lg:col-span-8">
              <p className="font-sans text-lg sm:text-xl text-slate-300 leading-relaxed font-normal max-w-3xl">
                {pillar.overview}
              </p>
            </div>
          </section>
        </ScrollReveal>

        {/* ================= 3. WHAT WE OFFER ================= */}
        <section className="py-16 sm:py-20 border-t border-white/[0.08]">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 block mb-2">
                  Capabilities
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
                  What We Offer
                </h2>
              </div>
              <p className="text-xs sm:text-sm font-mono text-slate-400">
                Select any offering to start an inquiry
              </p>
            </div>
          </ScrollReveal>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 ${
              pillar.offerings.length >= 5 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
            } gap-5 sm:gap-6`}
          >
            {pillar.offerings.map((offering, idx) => {
              const offeringSubject = `${pillar.title} — ${offering.title}`;
              return (
                <ScrollReveal key={offering.id} delay={idx * 0.04} amount={0.08}>
                  <Link
                    to={`/contact?subject=${encodeURIComponent(offeringSubject)}`}
                    state={{ subject: offeringSubject }}
                    className={`group h-full rounded-2xl bg-[#101426]/65 border border-white/[0.07] ${pillar.accent.hoverBorder} p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-4`}
                  >
                    <div className="flex flex-col gap-4">
                      {/* Unique Offering Visual Header */}
                      <ServiceOfferingVisual offeringId={offering.id} />

                      <div>
                        <div className="flex items-center justify-between mb-2.5">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-7 h-7 rounded-lg ${pillar.accent.softBg} border ${pillar.accent.border} ${pillar.accent.text} flex items-center justify-center`}
                            >
                              {renderOfferingIcon(offering.icon, 'w-3.5 h-3.5')}
                            </span>
                            <span className="font-mono text-[11px] text-slate-500">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                        </div>

                        <h3 className="font-display text-lg font-bold text-white tracking-tight mb-1.5 group-hover:text-[#00DDEB] transition-colors">
                          {offering.title}
                        </h3>

                        <p className="font-sans text-sm text-slate-400 leading-relaxed">
                          {offering.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-slate-500 group-hover:text-slate-200 transition-colors">
                      <span>Inquire about this</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#00DDEB] group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* ================= 4. WHY CHOOSE THIS SERVICE? ================= */}
        <ScrollReveal>
          <section className="py-16 sm:py-20 border-t border-white/[0.08]">
            <div className="mb-10 sm:mb-12 max-w-xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 block mb-2">
                Key Value
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
                Why Choose This Service?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
              {pillar.benefits.map((benefit, idx) => (
                <div
                  key={benefit}
                  className="relative pl-5 border-l border-white/10 flex flex-col gap-3"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-[-1px] top-0 w-[2px] h-8 ${pillar.accent.dot}`}
                  />
                  <span className={`font-mono text-xs font-bold ${pillar.accent.text}`}>
                    0{idx + 1}
                  </span>
                  <p className="font-display text-lg sm:text-xl font-semibold text-white tracking-tight leading-snug">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* ================= 5. RELATED SERVICES ================= */}
        <section className="py-16 sm:py-20 border-t border-white/[0.08]">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 block mb-2">
                  Explore More
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
                  Related Services
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors group w-fit"
              >
                <span>View all services</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#00DDEB] group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedServices.map((other, idx) => (
              <ScrollReveal key={other.id} delay={idx * 0.04} amount={0.08}>
                <Link
                  to={`/services/${other.id}`}
                  className={`group h-full rounded-2xl bg-[#101426]/60 border border-white/[0.07] ${other.accent.hoverBorder} p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-4`}
                >
                  <div className="flex flex-col gap-3.5">
                    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#080C18] border border-white/[0.06]">
                      <img
                        src={other.heroImage}
                        alt={other.heroImageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out motion-reduce:transition-none"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080C18]/70 via-transparent to-transparent"
                      />
                    </div>

                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-white tracking-tight mb-1.5 group-hover:text-[#00DDEB] transition-colors">
                        {other.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {other.positioning}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-slate-400 group-hover:text-white transition-colors">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#00DDEB] group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ================= 6. CLOSING CTA ================= */}
        <ScrollReveal>
          <section className="pt-8">
            <div className="relative rounded-[28px] bg-gradient-to-br from-[#101426] via-[#0E1633] to-[#080C18] border border-[#4263EB]/30 p-8 sm:p-12 lg:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.8)]">
              {/* Top subtle hairline accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-12 h-px bg-gradient-to-r from-transparent via-[#00DDEB]/50 to-transparent"
              />
              {/* Ambient corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#00DDEB]/12 blur-[100px]"
              />

              <div className="relative z-10 max-w-xl">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
                  Have something in mind?
                </h2>
                <p className="font-sans text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  Tell us what you&apos;re building. We&apos;ll help you turn the idea into something real.
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-3.5 shrink-0">
                <Link
                  to={`/contact?subject=${encodeURIComponent(pillar.title)}`}
                  state={{ subject: pillar.title }}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] font-mono text-xs uppercase tracking-wider font-bold transition-all shadow-[0_0_28px_rgba(0,221,235,0.28)] group"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default ServicePillarPage;
