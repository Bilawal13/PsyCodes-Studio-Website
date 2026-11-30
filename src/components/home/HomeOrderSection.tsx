import React, { useState, useEffect } from 'react';
import { Mail, Copy, Check, MapPin, Clock, ArrowRight } from 'lucide-react';
import { inquiryService } from '../../services/inquiryService';
import { InquiryReceiptCard } from '../contact/InquiryReceiptCard';
import { ReceiptDetails } from '../../utils/receiptGenerator';

export interface HomeOrderSectionProps {
  selectedService?: string;
  onClearSelectedService?: () => void;
}

/**
 * HomeOrderSection - Section H: CALL TO ACTION & DIRECT ORDER FORM
 * Accurately built from the Stitch redesign specifications.
 */
export const HomeOrderSection: React.FC<HomeOrderSectionProps> = ({ 
  selectedService,
  onClearSelectedService 
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectType, setProjectType] = useState('Unity Game Development');
  const [estimatedBudget, setEstimatedBudget] = useState('$3,000 - $8,000');
  const [timeline, setTimeline] = useState('1-2 Months');
  const [projectSummary, setProjectSummary] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<ReceiptDetails | null>(null);
  const [inquirySuccess, setInquirySuccess] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setProjectType(selectedService);
    }
  }, [selectedService]);

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText('psycodestech@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || !projectSummary) return;

    setIsSubmitting(true);
    try {
      const result = await inquiryService.submit({
        name: clientName,
        email: clientEmail,
        project_type: projectType,
        budget: estimatedBudget,
        timeline: timeline,
        preferred_contact: 'Email',
        description: projectSummary,
        nda_requested: false,
      });

      if (result.receipt) {
        setSubmittedReceipt(result.receipt);
      }
      setInquirySuccess(true);
    } catch (err) {
      console.warn('Inquiry service warning, launching direct mail composer:', err);
      // Fallback directly to mailto
      const subject = encodeURIComponent(`PsyCodes Studio Inquiry: ${projectType} from ${clientName}`);
      const body = encodeURIComponent(
        `Name: ${clientName}\n` +
        `Email: ${clientEmail}\n` +
        `Service Track: ${projectType}\n` +
        `Target Budget: ${estimatedBudget}\n` +
        `Target Timeline: ${timeline}\n\n` +
        `Project Summary:\n${projectSummary}\n\n` +
        `-- Sent via PsyCodes Studio Web Terminal`
      );
      window.location.href = `mailto:psycodestech@gmail.com?subject=${subject}&body=${body}`;
      setInquirySuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="w-full px-gutter lg:px-margin py-24 bg-surface-container-lowest/80 relative border border-border-glass text-left" id="order">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Studio Contact Meta Details */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="flex flex-col gap-4">
            <span className="font-label-code text-label-code text-tertiary uppercase tracking-widest font-mono">
              START YOUR PROJECT
            </span>
            <h2 className="font-headline-lg text-headline-lg font-bold text-text-primary tracking-tight">
              Have An Idea?<br />
              <span className="bg-gradient-to-r from-tertiary via-primary to-secondary bg-clip-text text-transparent">
                Let's Make It Real.
              </span>
            </h2>
            <p className="font-body-md text-body-md text-text-muted leading-relaxed">
              Tell us about your project or game concept. We respond within 24 hours with a comprehensive breakdown, timeline estimate, and execution strategy.
            </p>

            <div className="flex flex-col gap-4 mt-6">
              <div className="p-4 rounded-xl bg-surface-deep shadow-sm flex items-center justify-between border border-border-glass">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-tertiary/10 text-tertiary flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-label-badge text-text-muted uppercase font-mono">Direct Email</div>
                    <a
                      className="font-label-code text-[14px] text-text-primary hover:text-tertiary transition-colors font-mono"
                      href="mailto:psycodestech@gmail.com"
                    >
                      psycodestech@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmailToClipboard}
                  className="p-2 rounded bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-text-primary transition-colors border border-border-glass cursor-pointer"
                  title="Copy to clipboard"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-tertiary" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="p-4 rounded-xl bg-surface-deep shadow-sm flex items-center gap-3 border border-border-glass">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-label-badge text-text-muted uppercase font-mono">Headquarters</div>
                  <div className="font-body-md text-[14px] text-text-primary">Karachi, Pakistan · Serving Global Clients</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-surface-deep shadow-sm flex items-center gap-3 border border-border-glass">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-label-badge text-text-muted uppercase font-mono">Response SLA</div>
                  <div className="font-body-md text-[14px] text-text-primary">Within 24 Hours Guaranteed</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 flex items-center gap-4 text-text-muted font-mono text-[13px] border-t border-border-glass/40">
            <a
              className="hover:text-tertiary transition-colors"
              href="https://linkedin.com/in/bilawalferoze"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn: @psycodestudios
            </a>
            <span>•</span>
            <a
              className="hover:text-tertiary transition-colors"
              href="https://x.com/PsyCodesAI"
              target="_blank"
              rel="noreferrer"
            >
              X: @PsyCodesAI
            </a>
          </div>
        </div>

        {/* Interactive Inquiry Form */}
        <div className="lg:col-span-7 bg-surface-deep rounded-3xl p-8 lg:p-10 shadow-2xl border border-border-glass">
          {inquirySuccess ? (
            <div className="flex flex-col gap-6 py-4">
              <div className="p-6 rounded-2xl bg-surface-container-low border border-tertiary/40 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-tertiary font-label-badge text-label-badge font-mono uppercase">
                  <Check className="w-5 h-5" />
                  <span>TRANSMISSION RECEIVED</span>
                </div>
                <h3 className="font-headline-md text-headline-md font-bold text-text-primary">
                  Inquiry Dispatched Successfully
                </h3>
                <p className="font-body-md text-body-md text-text-muted">
                  Thank you, <strong className="text-text-primary">{clientName}</strong>. Your project dossier has reached our primary inbox. Bilawal Feroze will review the requirements and respond within 24 hours.
                </p>
              </div>

              {submittedReceipt && (
                <InquiryReceiptCard
                  receipt={submittedReceipt}
                  onReset={() => {
                    setInquirySuccess(false);
                    setSubmittedReceipt(null);
                    setProjectSummary('');
                  }}
                />
              )}

              <button
                type="button"
                onClick={() => {
                  setInquirySuccess(false);
                  setSubmittedReceipt(null);
                  setProjectSummary('');
                }}
                className="mt-2 py-3 px-6 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-text-primary font-button-text text-sm border border-border-glass transition-all w-fit cursor-pointer"
              >
                ← Submit Another Request
              </button>
            </div>
          ) : (
            <form className="flex flex-col gap-5" id="studio-inquiry-form" onSubmit={handleInquirySubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="font-button-text text-[13px] text-text-primary" htmlFor="client-name">
                    Your Name *
                  </label>
                  <input
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest text-text-primary font-body-sm text-body-sm placeholder:text-text-muted/40 focus:outline-none focus:ring-1 focus:ring-tertiary transition-all border border-border-glass"
                    id="client-name"
                    placeholder="Bilawal Feroze"
                    required
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-button-text text-[13px] text-text-primary" htmlFor="client-email">
                    Email Address *
                  </label>
                  <input
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest text-text-primary font-body-sm text-body-sm placeholder:text-text-muted/40 focus:outline-none focus:ring-1 focus:ring-tertiary transition-all border border-border-glass"
                    id="client-email"
                    placeholder="you@company.com"
                    required
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-button-text text-[13px] text-text-primary" htmlFor="project-type">
                  Project Interest *
                </label>
                <select
                  className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest text-text-primary font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-tertiary transition-all border border-border-glass"
                  id="project-type"
                  required
                  value={projectType}
                  onChange={(e) => {
                    setProjectType(e.target.value);
                    if (onClearSelectedService) onClearSelectedService();
                  }}
                >
                  <option value="Unity Game Development">Game Development (Unity 2D/3D)</option>
                  <option value="Mobile App (Flutter)">Mobile Application (Flutter iOS &amp; Android)</option>
                  <option value="Web Development (React / Next.js)">Web Development (React / Next.js)</option>
                  <option value="AI & Intelligent Automation">AI &amp; Workflow Automation</option>
                  <option value="UI/UX Design Systems">UI/UX Design Systems</option>
                  <option value="SaaS Platforms">SaaS Platforms (Cloud Architecture)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="font-button-text text-[13px] text-text-primary" htmlFor="estimated-budget">
                    Target Budget
                  </label>
                  <select
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest text-text-primary font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-tertiary transition-all border border-border-glass"
                    id="estimated-budget"
                    value={estimatedBudget}
                    onChange={(e) => setEstimatedBudget(e.target.value)}
                  >
                    <option value="$1,000 - $3,000">$1,000 — $3,000 (MVP / Prototype)</option>
                    <option value="$3,000 - $8,000">$3,000 — $8,000 (Full Production)</option>
                    <option value="$8,000 - $20,000">$8,000 — $20,000 (Enterprise / Game Title)</option>
                    <option value="Ongoing Retainer">Ongoing Studio Retainer</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-button-text text-[13px] text-text-primary" htmlFor="timeline">
                    Target Timeline
                  </label>
                  <select
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest text-text-primary font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-tertiary transition-all border border-border-glass"
                    id="timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <option value="Within 2-4 Weeks">Within 2–4 Weeks (Urgent MVP)</option>
                    <option value="1-2 Months">1–2 Months (Standard Sprint)</option>
                    <option value="3+ Months">3+ Months (Comprehensive Architecture)</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-button-text text-[13px] text-text-primary" htmlFor="project-summary">
                  Tell us about your product or idea *
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-lg bg-surface-container-lowest text-text-primary font-body-sm text-body-sm placeholder:text-text-muted/40 focus:outline-none focus:ring-1 focus:ring-tertiary transition-all border border-border-glass"
                  id="project-summary"
                  placeholder="Briefly describe the vision, platform needs, target audience, and any reference designs or games..."
                  required
                  rows={4}
                  value={projectSummary}
                  onChange={(e) => setProjectSummary(e.target.value)}
                />
              </div>

              <button
                className="w-full mt-2 py-3.5 rounded-lg bg-gradient-to-r from-primary-container to-secondary-container hover:from-primary hover:to-secondary text-text-primary font-button-text text-button-text shadow-lg shadow-primary-container/20 hover:shadow-xl hover:shadow-tertiary/30 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                type="submit"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? 'Transmitting Dossier...' : 'Send Project Inquiry →'}</span>
              </button>

              <p className="font-label-code text-[11px] text-text-muted text-center font-mono">
                Your inquiry goes directly to Bilawal Feroze at psycodestech@gmail.com
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
