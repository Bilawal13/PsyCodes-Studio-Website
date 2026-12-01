import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import {
  Send,
  Mail,
  Phone,
  ArrowRight,
  Check,
  Copy,
  Linkedin,
  Github,
  CheckCircle2,
} from 'lucide-react';
import { inquiryService, SubmitResult } from '../../services/inquiryService';
import { newsletterService } from '../../services/newsletterService';
import { SEO } from '../../components/common/SEO';
import {
  TurnstileWidget,
  isTurnstileRequired,
  isTurnstileConfigured,
} from '../../components/common/TurnstileWidget';

const LOGO_IMG = '/assets/logo/psycodes_new_logo_hd.png';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  spotlightColor?: string;
  spotlightRadius?: number;
  hoverLift?: boolean;
}

/**
 * SpotlightCard - Cursor-tracking radial glow + border illumination
 * aligned with the Services, LAB, ARCADE, and STUDIO motion language.
 */
const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  id,
  spotlightColor = 'rgba(0, 221, 235, 0.10)',
  spotlightRadius = 380,
  hoverLift = true,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-400);
    mouseY.set(-400);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(${spotlightRadius}px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  return (
    <motion.div
      id={id}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      whileHover={hoverLift && !shouldReduceMotion ? { y: -4 } : undefined}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Interactive Mouse-Follow Glow Layer */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{ background: spotlightBg }}
      />
      {children}
    </motion.div>
  );
};

export const ContactPage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const bannerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const incomingSubject =
    searchParams.get('subject') ||
    (location.state as { subject?: string } | null)?.subject ||
    '';

  // Smooth window-frame scroll parallax (stillness depth effect as the frame scrolls)
  const { scrollYProgress: bannerScrollProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const bannerImageY = useTransform(bannerScrollProgress, [0, 1], ['-14%', '14%']);

  // Form State
  const [fullName, setFullName] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [subject, setSubject] = useState(incomingSubject);
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetNonce, setTurnstileResetNonce] = useState(0);
  const [isRetryingEmail, setIsRetryingEmail] = useState(false);

  // Sync subject and smoothly scroll to the contact form when arriving from a service or combination link
  useEffect(() => {
    if (!incomingSubject) return;
    setSubject(incomingSubject);
    const timer = window.setTimeout(() => {
      const el = document.getElementById('contact-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
    return () => window.clearTimeout(timer);
  }, [incomingSubject]);

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<SubmitResult | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message?: string;
  }>({ type: 'idle' });

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !fullName.trim() || !emailAddress.trim() || !subject.trim()) return;

    if (isTurnstileRequired()) {
      if (!isTurnstileConfigured()) {
        setSubmitError(
          'Anti-spam verification is not configured on this deployment. Please email psycodestech@gmail.com directly.'
        );
        return;
      }
      if (!turnstileToken.trim()) {
        setSubmitError('Please complete the anti-spam verification challenge before submitting.');
        return;
      }
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const result = await inquiryService.submit({
        name: fullName.trim(),
        email: emailAddress.trim(),
        project_type: subject.trim(),
        budget: budget.trim() || 'Flexible',
        timeline: 'Standard',
        preferred_contact: 'Email',
        description: message.trim() || `Subject: ${subject.trim()}`,
        nda_requested: false,
        honeypot,
        turnstileToken,
      });

      setSubmitResult(result);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your inquiry right now. Please email psycodestech@gmail.com directly.'
      );
    } finally {
      setIsSubmitting(false);
      // Turnstile tokens are single-use: always refresh after a submission attempt
      setTurnstileToken('');
      setTurnstileResetNonce((n) => n + 1);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setNewsletterStatus({ type: 'loading' });
    try {
      const res = await newsletterService.subscribe(newsletterEmail.trim(), 'contact_page');
      setNewsletterStatus({ type: 'success', message: res.message });
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterStatus({
        type: 'error',
        message: err instanceof Error ? err.message : 'Subscription failed. Please try again.',
      });
    }
  };

  const scrollToForm = () => {
    const el = document.getElementById('contact-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#080C18] text-white selection:bg-[#00DDEB]/25 selection:text-[#00DDEB] pb-24 overflow-x-clip">
      <SEO
        title="Contact | PsyCodes Studio"
        description="Start a project or discuss web, mobile, AI automation, game development, or cloud infrastructure with PsyCodes Studio."
        url="https://www.psycodestudio.tech/contact"
      />
      {/* Subtle Architectural Dot Matrix matching Studio, LAB & ARCADE */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 opacity-[0.16]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148, 163, 184, 0.35) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 65% at 50% 35%, black 20%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 75% 65% at 50% 35%, black 20%, transparent 100%)',
        }}
      />

      {/* Atmospheric Blue & Violet Studio Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] sm:w-[920px] h-[420px] rounded-full bg-gradient-to-tr from-[#4263EB]/20 via-[#7957D5]/18 to-[#00DDEB]/14 blur-[140px] -z-10"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= 1. HERO TOP SECTION (FULL-VIEWPORT) ================= */}
        <section className="min-h-screen flex flex-col justify-center pt-24 sm:pt-28 pb-8 sm:pb-10 mb-8 sm:mb-12">
          <motion.h1
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 24, filter: 'blur(12px)' }
            }
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.035em] leading-[1.05] mb-6 sm:mb-8"
          >
            <span className="bg-gradient-to-b from-white via-white to-white/75 bg-clip-text text-transparent">
              Let&apos;s{' '}
            </span>
            <span className="bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA] bg-clip-text text-transparent">
              discuss.
            </span>
          </motion.h1>

          {/* High-Impact Editorial 3D Studio Banner with Window-Frame Scroll Parallax */}
          <motion.div
            ref={bannerRef}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full h-[340px] sm:h-[440px] md:h-[520px] rounded-[28px] sm:rounded-[36px] overflow-hidden border border-white/10 hover:border-[#00DDEB]/35 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)] bg-[#101426] transition-colors duration-300"
          >
            <motion.img
              src="/assets/images/mockups/psycodes_macbook_violet_dark.jpg"
              alt="PsyCodes Studio Editorial 3D Visual"
              style={shouldReduceMotion ? undefined : { y: bannerImageY }}
              className="absolute inset-x-0 -top-[16%] w-full h-[132%] object-cover object-center will-change-transform select-none pointer-events-none"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080C18]/75 via-transparent to-transparent pointer-events-none" />

            {/* Corner Badge */}
            <div className="pointer-events-none absolute bottom-6 left-6 sm:bottom-8 sm:left-8 flex items-center gap-2 px-4 py-2 rounded-full bg-[#080C18]/80 backdrop-blur-md border border-white/10 text-xs font-mono text-white/90">
              <span className="w-2 h-2 rounded-full bg-[#00DDEB] animate-pulse shadow-[0_0_8px_#00DDEB]" />
              <span>Studio Practice &amp; Digital Engineering Hub</span>
            </div>
          </motion.div>
        </section>

        {/* ================= 2. THREE CONTACT CARDS ================= */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 sm:mb-16">
          {/* Card 1: Address */}
          <SpotlightCard
            spotlightColor="rgba(66, 99, 235, 0.14)"
            spotlightRadius={300}
            className="group rounded-[24px] bg-[#101426]/75 backdrop-blur-md border border-white/[0.08] hover:border-[#4263EB]/50 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8),0_0_30px_rgba(66,99,235,0.12)] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300"
          >
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 group-hover:bg-[#4263EB]/20 group-hover:border-[#4263EB]/45 group-hover:text-[#6D8BFF] group-hover:shadow-[0_0_20px_rgba(66,99,235,0.28)] flex items-center justify-center text-white mb-6 transition-all duration-300">
                <Send className="w-5 h-5 -rotate-12 translate-x-0.5" />
              </div>
              <h3 className="font-display font-bold text-sm tracking-widest uppercase text-white group-hover:text-[#6D8BFF] transition-colors">
                ADDRESS STUDIO
              </h3>
              <div className="h-px w-full bg-white/10 group-hover:bg-[#4263EB]/30 my-4 transition-colors" />
              <div className="space-y-2 text-sm text-slate-300 font-sans leading-relaxed">
                <p className="flex items-center gap-2">
                  <span className="text-white/40">-</span> Karachi, Pakistan
                </p>
              </div>
            </div>
            <div className="relative z-10 pt-6 text-xs font-mono text-slate-500">
              Global Remote &amp; On-Site Delivery
            </div>
          </SpotlightCard>

          {/* Card 2: Email */}
          <SpotlightCard
            spotlightColor="rgba(0, 221, 235, 0.12)"
            spotlightRadius={300}
            className="group rounded-[24px] bg-[#101426]/75 backdrop-blur-md border border-white/[0.08] hover:border-[#00DDEB]/50 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8),0_0_30px_rgba(0,221,235,0.12)] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300"
          >
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 group-hover:bg-[#00DDEB]/15 group-hover:border-[#00DDEB]/45 group-hover:text-[#00DDEB] group-hover:shadow-[0_0_20px_rgba(0,221,235,0.28)] flex items-center justify-center text-white mb-6 transition-all duration-300">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-sm tracking-widest uppercase text-white group-hover:text-[#00DDEB] transition-colors">
                EMAIL SUPPORT 24/7
              </h3>
              <div className="h-px w-full bg-white/10 group-hover:bg-[#00DDEB]/30 my-4 transition-colors" />
              <div className="space-y-3 text-sm font-sans leading-relaxed">
                <div className="flex items-center justify-between group/row">
                  <a
                    href="mailto:psycodestech@gmail.com"
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    psycodestech@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('psycodestech@gmail.com', 'email')}
                    aria-label="Copy Email"
                    className="opacity-60 group-hover:opacity-100 p-1 text-slate-400 hover:text-white transition-opacity cursor-pointer"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copiedItem === 'email' ? (
                        <motion.span
                          key="copied-email"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                        >
                          <Check className="w-3.5 h-3.5 text-[#00DDEB]" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy-email"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </div>
            <div className="relative z-10 pt-6 text-xs font-mono text-slate-500">
              Average response time: &lt; 24 hours
            </div>
          </SpotlightCard>

          {/* Card 3: Phone */}
          <SpotlightCard
            spotlightColor="rgba(121, 87, 213, 0.14)"
            spotlightRadius={300}
            className="group rounded-[24px] bg-[#101426]/75 backdrop-blur-md border border-white/[0.08] hover:border-[#7957D5]/55 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8),0_0_30px_rgba(121,87,213,0.14)] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300"
          >
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 group-hover:bg-[#7957D5]/20 group-hover:border-[#7957D5]/45 group-hover:text-[#C4B5FD] group-hover:shadow-[0_0_20px_rgba(121,87,213,0.3)] flex items-center justify-center text-white mb-6 transition-all duration-300">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-sm tracking-widest uppercase text-white group-hover:text-[#C4B5FD] transition-colors">
                PHONE
              </h3>
              <div className="h-px w-full bg-white/10 group-hover:bg-[#7957D5]/30 my-4 transition-colors" />
              <div className="space-y-3 text-sm font-sans leading-relaxed">
                <div className="flex items-center justify-between group/row">
                  <a
                    href="tel:+923212044729"
                    className="text-slate-300 hover:text-white transition-colors font-mono"
                  >
                    +92 321 2044729
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('+923212044729', 'phone')}
                    aria-label="Copy Phone"
                    className="opacity-60 group-hover:opacity-100 p-1 text-slate-400 hover:text-white transition-opacity cursor-pointer"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copiedItem === 'phone' ? (
                        <motion.span
                          key="copied-phone"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                        >
                          <Check className="w-3.5 h-3.5 text-[#00DDEB]" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy-phone"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </div>
            </div>
            <div className="relative z-10 pt-6 text-xs font-mono text-slate-500">
              Direct founder &amp; engineering desk
            </div>
          </SpotlightCard>
        </section>

        {/* ================= 3. CONTACT FORM: "LET'S WORK TOGETHER!" ================= */}
        <SpotlightCard
          id="contact-form"
          spotlightColor="rgba(0, 221, 235, 0.09)"
          spotlightRadius={460}
          hoverLift={false}
          className="rounded-[32px] sm:rounded-[40px] bg-gradient-to-br from-[#101426]/90 via-[#0E152E]/85 to-[#080C18]/95 backdrop-blur-md border border-white/[0.08] hover:border-[#00DDEB]/30 p-8 sm:p-14 md:p-20 mb-16 sm:mb-24 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85)] transition-colors duration-500"
        >
          {/* Subtle Top Accent Light Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-16 h-px bg-gradient-to-r from-transparent via-[#00DDEB]/50 to-transparent"
          />

          {/* Subtle Ambient 3D Obsidian Facet Graphic in Left Background */}
          <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-80 h-80 opacity-[0.12] pointer-events-none select-none">
            <svg viewBox="0 0 200 200" className="w-full h-full fill-none stroke-[#00DDEB]/60 stroke-[1.25]">
              <polygon points="100,10 180,60 180,140 100,190 20,140 20,60" />
              <polygon points="100,30 160,70 160,130 100,170 40,130 40,70" />
              <line x1="100" y1="10" x2="100" y2="30" />
              <line x1="180" y1="60" x2="160" y2="70" />
              <line x1="180" y1="140" x2="160" y2="130" />
              <line x1="100" y1="190" x2="100" y2="170" />
              <line x1="20" y1="140" x2="40" y2="130" />
              <line x1="20" y1="60" x2="40" y2="70" />
            </svg>
          </div>

          {/* Heading */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 relative z-10">
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-[-0.03em] leading-[1.08]">
              Let&apos;s work together!
            </h2>
            <p className="font-mono text-xs sm:text-sm text-slate-400 mt-3">
              [ Marked fields are required to fill ]
            </p>
          </div>

          {/* Form Content / Success Confirmation */}
          <AnimatePresence mode="wait">
            {submitResult ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xl mx-auto py-10 text-center relative z-10"
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.08 }}
                  className="w-16 h-16 rounded-full bg-[#00DDEB]/15 text-[#00DDEB] border border-[#00DDEB]/35 mx-auto flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,221,235,0.28)]"
                >
                  <CheckCircle2 className="w-8 h-8" />
                </motion.div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                  Transmission Received
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  Thank you for reaching out, <span className="text-white font-medium">{fullName}</span>. Your project inquiry has been queued directly in our engineering intake pipeline. We will follow up via <span className="text-[#00DDEB] font-medium">{emailAddress}</span> within 24 hours.
                </p>

                {/* Receipt Tag */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-400 mb-4">
                  <span>Receipt UID:</span>
                  <span className="text-[#00DDEB] font-bold">{submitResult.receipt?.uid || submitResult.id}</span>
                </div>

                {submitResult.emailWarning && (
                  <div className="mb-6 max-w-md mx-auto space-y-2.5">
                    <p className="text-xs font-mono text-amber-300/90 bg-amber-500/10 border border-amber-400/25 rounded-xl px-4 py-2.5">
                      {submitResult.emailWarning}
                    </p>
                    {submitResult.persisted &&
                      (!submitResult.emailDispatched || !submitResult.clientReceiptSent) && (
                        <button
                          type="button"
                          disabled={isRetryingEmail}
                          onClick={async () => {
                            setIsRetryingEmail(true);
                            try {
                              const retryRes = await inquiryService.retryEmailDispatch(
                                submitResult.id,
                                turnstileToken
                              );
                              setSubmitResult((prev) =>
                                prev
                                  ? {
                                      ...prev,
                                      emailDispatched: retryRes.studioSent,
                                      clientReceiptSent: retryRes.clientSent,
                                      alreadyDispatched: retryRes.alreadyDispatched,
                                      emailWarning:
                                        retryRes.studioSent && retryRes.clientSent
                                          ? undefined
                                          : retryRes.error || prev.emailWarning,
                                    }
                                  : prev
                              );
                            } finally {
                              setIsRetryingEmail(false);
                            }
                          }}
                          className="px-4 py-1.5 rounded-full bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/35 text-amber-200 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {isRetryingEmail ? 'Retrying Email...' : 'Retry Email Delivery'}
                        </button>
                      )}
                  </div>
                )}

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitResult(null);
                      setFullName('');
                      setEmailAddress('');
                      setSubject('');
                      setBudget('');
                      setMessage('');
                    }}
                    className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono font-medium text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleFormSubmit}
                className="max-w-3xl mx-auto relative z-10 space-y-8 sm:space-y-10"
              >
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                {submitError && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/35 text-xs font-mono text-red-300"
                  >
                    {submitError}
                  </div>
                )}

                {/* Row 1: Full Name & Email Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                      Full Name <span className="text-[#00DDEB]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-transparent border-b border-white/15 focus:border-[#00DDEB] focus:outline-none py-3 text-sm text-white placeholder:text-slate-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                      Email Address <span className="text-[#00DDEB]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      placeholder="Enter email address"
                      className="w-full bg-transparent border-b border-white/15 focus:border-[#00DDEB] focus:outline-none py-3 text-sm text-white placeholder:text-slate-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: Subject & Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                      Subject <span className="text-[#00DDEB]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Enter subject"
                      className="w-full bg-transparent border-b border-white/15 focus:border-[#00DDEB] focus:outline-none py-3 text-sm text-white placeholder:text-slate-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                      Your Budget <span className="text-slate-500 font-sans normal-case font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="A range of budget for project"
                      className="w-full bg-transparent border-b border-white/15 focus:border-[#00DDEB] focus:outline-none py-3 text-sm text-white placeholder:text-slate-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Row 3: Message */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-300">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message here..."
                    className="w-full bg-transparent border-b border-white/15 focus:border-[#00DDEB] focus:outline-none py-3 text-sm text-white placeholder:text-slate-500 resize-none transition-colors"
                  />
                </div>

                {/* Cloudflare Turnstile anti-spam verification */}
                <TurnstileWidget
                  onVerify={setTurnstileToken}
                  resetNonce={turnstileResetNonce}
                />

                {/* Submit CTA: Brand Cyan Pill Button with Arrow Circle */}
                <div className="pt-6 flex justify-center">
                  <motion.button
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-3.5 px-8 py-3.5 rounded-full bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] font-mono font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_0_28px_rgba(0,221,235,0.32)] hover:shadow-[0_0_42px_rgba(0,221,235,0.5)] group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>{isSubmitting ? 'TRANSMITTING...' : 'SEND A MESSAGE'}</span>
                    <span className="w-7 h-7 rounded-full bg-[#080C18] text-[#00DDEB] flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </SpotlightCard>

        {/* ================= 4. PRE-FOOTER / EXPLORE SOCIALS CARDS ================= */}
        <section>
          {/* Top subtle identifier bar */}
          <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-4 px-2">
            <span>. PsyCodes Studio</span>
            <span>PsyCodes Lab .</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Card: "Let's Start your project" */}
            <SpotlightCard
              spotlightColor="rgba(0, 221, 235, 0.10)"
              spotlightRadius={380}
              className="rounded-[32px] p-8 sm:p-10 md:p-12 bg-[#101426]/75 backdrop-blur-md border border-white/[0.08] hover:border-[#00DDEB]/35 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8),0_0_35px_rgba(0,221,235,0.08)] flex flex-col justify-between min-h-[380px] group transition-all duration-300"
            >
              {/* Background ambient logo watermark */}
              <div className="absolute -right-10 -bottom-10 w-64 h-64 opacity-5 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
                <img src={LOGO_IMG} alt="Watermark" className="w-full h-full object-contain" />
              </div>

              {/* Top Row: Heading & "GET IN TOUCH ->" Button */}
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="text-slate-400 font-display text-2xl sm:text-3xl font-medium block">
                    Let&apos;s
                  </span>
                  <h3 className="text-white font-display text-3xl sm:text-4xl font-bold tracking-tight">
                    Start your project
                  </h3>
                </div>

                <motion.button
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  onClick={scrollToForm}
                  className="shrink-0 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#4263EB] hover:bg-[#5271F0] text-white font-mono font-bold text-xs uppercase tracking-wider transition-colors shadow-[0_0_24px_rgba(66,99,235,0.3)] group/btn cursor-pointer"
                >
                  <span>GET IN TOUCH</span>
                  <span className="w-5 h-5 rounded-full bg-[#080C18] text-[#00DDEB] flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </motion.button>
              </div>

              {/* Bottom Row: Studio Tagline & Navigation Pills */}
              <div className="relative z-10 pt-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 border-t border-white/[0.08]">
                <div className="space-y-3 max-w-xs">
                  <div className="flex items-center gap-2">
                    <img src={LOGO_IMG} alt="PsyCodes" className="w-6 h-6 rounded object-contain" />
                    <span className="font-display font-semibold text-sm text-white">PsyCodes Studio</span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-500 tracking-wider uppercase leading-relaxed">
                    WE HOPE TO EMPOWER THE USER AND SIMPLIFY. © COPYRIGHT 2026 BY PSYCODES STUDIO. ALL RIGHTS RESERVED.
                  </p>
                </div>

                {/* Filter / Route Pills */}
                <div className="flex flex-wrap gap-2">
                  <Link
                    to="/services"
                    className="px-4 py-1.5 rounded-full border border-white/10 hover:border-[#00DDEB]/45 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                  >
                    services
                  </Link>
                  <Link
                    to="/lab"
                    className="px-4 py-1.5 rounded-full border border-white/10 hover:border-[#00DDEB]/45 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                  >
                    lab
                  </Link>
                  <Link
                    to="/about"
                    className="px-4 py-1.5 rounded-full border border-white/10 hover:border-[#00DDEB]/45 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                  >
                    about us
                  </Link>
                  <Link
                    to="/arcade"
                    className="px-4 py-1.5 rounded-full border border-white/10 hover:border-[#00DDEB]/45 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                  >
                    arcade
                  </Link>
                  <Link
                    to="/contact"
                    className="px-4 py-1.5 rounded-full border border-white/10 hover:border-[#00DDEB]/45 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                  >
                    contact
                  </Link>
                </div>
              </div>
            </SpotlightCard>

            {/* Right Card: "Explore the Socials of PsyCodes Studio" */}
            <SpotlightCard
              spotlightColor="rgba(121, 87, 213, 0.12)"
              spotlightRadius={380}
              className="rounded-[32px] p-8 sm:p-10 md:p-12 bg-[#101426]/75 backdrop-blur-md border border-white/[0.08] hover:border-[#7957D5]/45 hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8),0_0_35px_rgba(121,87,213,0.1)] flex flex-col justify-between min-h-[380px] transition-all duration-300"
            >
              {/* Top: Socials Header & Icons */}
              <div className="relative z-10">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white max-w-sm leading-tight tracking-tight mb-6">
                  Explore the Socials of PsyCodes Studio
                </h3>

                {/* Social Circle Buttons (Verified PsyCodes Studio Channels) */}
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    { name: 'GitHub', href: 'https://github.com/Bilawal13', Icon: Github },
                    { name: 'LinkedIn', href: 'https://linkedin.com/in/bilawalferoze', Icon: Linkedin },
                    { name: 'Email', href: 'mailto:psycodestech@gmail.com', Icon: Mail },
                  ].map(({ name, href, Icon }) => (
                    <motion.a
                      key={name}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={name}
                      whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.08 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                      className="w-11 h-11 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 hover:border-[#00DDEB]/50 hover:shadow-[0_0_20px_rgba(0,221,235,0.22)] flex items-center justify-center text-white/80 hover:text-[#00DDEB] transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Bottom: Newsletter Box */}
              <div className="relative z-10 pt-8">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                  <Mail className="w-4 h-4 text-[#00DDEB]" />
                  <span>Newsletter</span>
                </div>

                <form onSubmit={handleNewsletterSubmit} className="relative">
                  <input
                    type="email"
                    required
                    disabled={newsletterStatus.type === 'loading'}
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-[#080C18]/70 border border-white/10 rounded-full px-5 py-3.5 pr-14 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00DDEB]/50 transition-colors disabled:opacity-60"
                  />
                  <motion.button
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                    type="submit"
                    disabled={newsletterStatus.type === 'loading'}
                    aria-label="Subscribe"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#00DDEB] hover:bg-[#33E5F0] text-[#080C18] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {newsletterStatus.type === 'success' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Send className="w-3.5 h-3.5 -rotate-12 translate-x-0.5" />
                    )}
                  </motion.button>
                </form>

                {newsletterStatus.message && (
                  <p
                    className={`text-[11px] font-mono mt-2 ${
                      newsletterStatus.type === 'error' ? 'text-red-300' : 'text-[#00DDEB]'
                    }`}
                  >
                    {newsletterStatus.message}
                  </p>
                )}

                <p className="text-[11px] text-slate-500 mt-2.5">
                  By subscribing, you accept our{' '}
                  <Link to="/privacy" className="text-slate-300 hover:text-[#00DDEB] hover:underline">
                    Privacy Policy
                  </Link>
                </p>
              </div>
            </SpotlightCard>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactPage;
