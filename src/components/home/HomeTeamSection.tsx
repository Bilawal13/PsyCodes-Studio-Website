import React from 'react';

export const HomeTeamSection: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center py-20 sm:py-24 border-b border-surface-border-subtle text-left" id="team">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-primary font-medium mb-2">Leadership &amp; Talent</div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Meet the engineers and designers.
            </h2>
          </div>
          <p className="text-base text-text-muted max-w-md leading-relaxed">
            A focused collective of specialists united by a commitment to minimalist design, rigorous engineering standards, and clean systems architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Team Member 1 */}
          <div className="p-6 rounded-xl bg-surface-card border border-surface-border hover:border-slate-600 transition-colors flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-lg bg-surface-border flex items-center justify-center text-primary font-mono font-semibold text-lg mb-6 group-hover:bg-primary group-hover:text-slate-900 transition-colors">
                PA
              </div>
              <div className="text-xs font-mono text-primary font-medium mb-1">FOUNDER &amp; ARCHITECT</div>
              <h3 className="font-display text-lg font-medium text-white mb-2">Pranav Arora</h3>
              <p className="text-xs text-text-muted leading-relaxed mb-6">
                Specializes in cloud infrastructure, distributed microservices, and technical direction across high-stakes software initiatives.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-surface-border-subtle text-xs text-text-subtle font-mono">
              <span>SYSTEM ARCHITECTURE</span>
              <div className="flex items-center gap-2 text-text-muted">
                <span className="hover:text-white cursor-pointer transition-colors">GH</span>
                <span>/</span>
                <span className="hover:text-white cursor-pointer transition-colors">IN</span>
              </div>
            </div>
          </div>

          {/* Team Member 2 */}
          <div className="p-6 rounded-xl bg-surface-card border border-surface-border hover:border-slate-600 transition-colors flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-lg bg-surface-border flex items-center justify-center text-primary font-mono font-semibold text-lg mb-6 group-hover:bg-primary group-hover:text-slate-900 transition-colors">
                SL
              </div>
              <div className="text-xs font-mono text-primary font-medium mb-1">HEAD OF DESIGN</div>
              <h3 className="font-display text-lg font-medium text-white mb-2">Soren Lindqvist</h3>
              <p className="text-xs text-text-muted leading-relaxed mb-6">
                Steering product interfaces, ergonomic design systems, and micro-interactions that distill complex business logic into calm utilities.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-surface-border-subtle text-xs text-text-subtle font-mono">
              <span>PRODUCT &amp; UX DESIGN</span>
              <div className="flex items-center gap-2 text-text-muted">
                <span className="hover:text-white cursor-pointer transition-colors">GH</span>
                <span>/</span>
                <span className="hover:text-white cursor-pointer transition-colors">IN</span>
              </div>
            </div>
          </div>

          {/* Team Member 3 */}
          <div className="p-6 rounded-xl bg-surface-card border border-surface-border hover:border-slate-600 transition-colors flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-lg bg-surface-border flex items-center justify-center text-primary font-mono font-semibold text-lg mb-6 group-hover:bg-primary group-hover:text-slate-900 transition-colors">
                EK
              </div>
              <div className="text-xs font-mono text-primary font-medium mb-1">PRINCIPAL AI ENGINEER</div>
              <h3 className="font-display text-lg font-medium text-white mb-2">Elena Rostova</h3>
              <p className="text-xs text-text-muted leading-relaxed mb-6">
                Leads model fine-tuning, RAG pipelines, agentic orchestration, and vector index architectures for high-speed inference.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-surface-border-subtle text-xs text-text-subtle font-mono">
              <span>NEURAL NETWORKS &amp; LLMS</span>
              <div className="flex items-center gap-2 text-text-muted">
                <span className="hover:text-white cursor-pointer transition-colors">GH</span>
                <span>/</span>
                <span className="hover:text-white cursor-pointer transition-colors">IN</span>
              </div>
            </div>
          </div>

          {/* Team Member 4 */}
          <div className="p-6 rounded-xl bg-surface-card border border-surface-border hover:border-slate-600 transition-colors flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-lg bg-surface-border flex items-center justify-center text-primary font-mono font-semibold text-lg mb-6 group-hover:bg-primary group-hover:text-slate-900 transition-colors">
                MK
              </div>
              <div className="text-xs font-mono text-primary font-medium mb-1">LEAD 3D &amp; CREATIVE DEV</div>
              <h3 className="font-display text-lg font-medium text-white mb-2">Marcus Vance</h3>
              <p className="text-xs text-text-muted leading-relaxed mb-6">
                Crafts custom graphics pipelines, HLSL compute shaders, Unity integrations, and WebGL experiences optimized for any screen.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-surface-border-subtle text-xs text-text-subtle font-mono">
              <span>GRAPHICS &amp; COMPUTE</span>
              <div className="flex items-center gap-2 text-text-muted">
                <span className="hover:text-white cursor-pointer transition-colors">GH</span>
                <span>/</span>
                <span className="hover:text-white cursor-pointer transition-colors">IN</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default HomeTeamSection;
