import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';

export interface ProjectDetailData {
  title: string;
  tag: string;
  stack: string;
  desc: string;
  challenge: string;
  arch: string;
  status: string;
}

export const PROJECT_DETAILS_MAP: Record<string, ProjectDetailData> = {
  fitlyfe: {
    title: 'FitLyfe Calorie Engine',
    tag: 'MOBILE APP · FLUTTER',
    stack: 'Flutter · Dart · SQLite · HealthKit',
    desc: 'A smart calorie and fitness tracking application featuring daily calorie goals, streaks, food library, activity logs, and a gamified rank roadmap.',
    challenge: 'Maintaining instant local search speeds across 10,000+ nutritional food entries on entry-level Android devices without cloud lag or cellular connectivity.',
    arch: 'Clean Architecture with BLoC State Management',
    status: 'Releasing Q2 2026',
  },
  cocoa: {
    title: 'Hot Cocoa Run',
    tag: 'INDIE GAME · UNITY 2D',
    stack: 'Unity 6 · C# · Universal Render Pipeline',
    desc: 'A cozy 2D top-down delivery game where players take the role of an agile fox barista dashing through sub-zero blizzards to deliver hot chocolate.',
    challenge: 'Crafting responsive top-down character inertia and realistic thermodynamic temperature depletion algorithms that balance speed and difficulty.',
    arch: 'Component Entity Controller with Custom Particle Shaders',
    status: 'Playable Alpha Stage',
  },
  'studio-web': {
    title: 'PsyCodes Studio Digital Engine',
    tag: 'WEB PLATFORM · ARCHITECTURE',
    stack: 'TypeScript · Modern Tailwind · Modular Grid',
    desc: 'The official digital home and engineering showcase for PsyCodes Studio, designed around Cyber Minimalism and glassmorphic depth.',
    challenge: 'Eliminating layout shift and delivering high-fidelity responsive dark mode typography with zero third-party framework bloat.',
    arch: 'Lightweight DOM with Atomic Tokens',
    status: 'Live & Operational',
  },
  'ai-agent': {
    title: 'Autonomous Studio Agent & Workflow Engine',
    tag: 'AI SOLUTION · NEURAL ORCHESTRATION',
    stack: 'Python · FastAPI · LangChain · OpenAI API',
    desc: 'Intelligent multi-model agent pipeline designed to parse inbound user briefs, categorize scope complexity, and generate technical task breakdowns.',
    challenge: 'Ensuring structured output adherence and deterministic JSON data payloads from conversational generative LLM models.',
    arch: 'RAG Pipeline with Vector Retrieval',
    status: 'Deployed Internally',
  },
};

export interface ProjectInspectionModalProps {
  projectId: string | null;
  isOpen: boolean;
  onClose: () => void;
  onInquireSimilar?: () => void;
}

export const ProjectInspectionModal: React.FC<ProjectInspectionModalProps> = ({
  projectId,
  isOpen,
  onClose,
  onInquireSimilar,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !projectId) return null;

  const data = PROJECT_DETAILS_MAP[projectId] || {
    title: 'Project Architecture',
    tag: 'DIGITAL PRODUCT',
    stack: 'Modern Tech Stack',
    desc: 'Technical breakdown of the system components and computational design.',
    challenge: 'High-performance real-time data handling with zero cumulative layout shift and minimal battery consumption.',
    arch: 'Modular Clean Architecture',
    status: 'Operational',
  };

  const handleInquire = () => {
    onClose();
    if (onInquireSimilar) {
      onInquireSimilar();
    }
    const orderSection = document.getElementById('order');
    if (orderSection) {
      orderSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-surface-container-lowest/80 backdrop-blur-xl animate-fade-in text-left">
      <div 
        className="relative bg-surface-deep rounded-2xl w-full max-w-2xl p-6 md:p-8 shadow-2xl flex flex-col gap-6 max-h-[90vh] overflow-y-auto border border-border-glass"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded bg-tertiary/20 text-tertiary font-label-badge text-[11px] uppercase font-mono">
              {data.tag}
            </span>
            <span className="font-label-code text-[12px] text-text-muted font-mono">
              {data.stack}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant hover:text-text-primary transition-colors border border-border-glass cursor-pointer"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <h3 className="font-headline-md text-headline-md font-bold text-text-primary">
            {data.title}
          </h3>
          <p className="font-body-md text-body-md text-text-muted mt-2 leading-relaxed">
            {data.desc}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-surface-container-low shadow-inner flex flex-col gap-3 border border-border-glass">
          <h4 className="font-button-text text-[13px] text-text-primary uppercase tracking-wider font-semibold">
            The Engineering Challenge
          </h4>
          <p className="font-body-sm text-body-sm text-text-muted leading-relaxed">
            {data.challenge}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-surface-container-high/50 border border-border-glass">
            <div className="font-label-badge text-[10px] text-tertiary uppercase font-mono">
              CORE ARCHITECTURE
            </div>
            <div className="font-body-sm text-[13px] font-semibold text-text-primary mt-0.5">
              {data.arch}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-surface-container-high/50 border border-border-glass">
            <div className="font-label-badge text-[10px] text-secondary uppercase font-mono">
              DEPLOYMENT STATUS
            </div>
            <div className="font-body-sm text-[13px] font-semibold text-text-primary mt-0.5">
              {data.status}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            onClick={handleInquire}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-button-text text-button-text hover:bg-primary-container/80 transition-colors cursor-pointer"
          >
            <span>Inquire About Similar Architecture</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg bg-surface-container text-on-surface-variant font-button-text text-button-text hover:text-text-primary border border-border-glass cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
