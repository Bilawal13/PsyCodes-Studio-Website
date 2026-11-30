import React from 'react';
import { LiquidText } from '../common/LiquidText';
import { ViewportVideo } from '../common/ViewportVideo';

/**
 * HomePsychoSection - Section introducing the studio mascot, Psycho.
 *
 * Positioned between the Five-Stage Delivery section and the Final CTA.
 * Features:
 * - Full-screen atmospheric purple background (deep dark purplish core radiating to lighter luminous purple at edges)
 * - Prominent attractive heading at the center: "This is Psy — Your AI Assistant for PsyCodes Studio Services"
 * - Middle-left side: Justified 3D LiquidText "MEET PSY" with flowing purple liquid-glass shader
 * - Center/Right side: Stable transparent mascot video with ambient glowing aura (no mouse movement)
 * - Clean, distraction-free composition with zero unnecessary clutter
 */
export const HomePsychoSection: React.FC = () => {
  return (
    <section
      className="relative w-full min-h-screen py-20 sm:py-28 flex flex-col justify-center items-center overflow-hidden select-none bg-[#090A0C]"
      id="psycho"
    >
      {/* Custom Uploaded Gradient Background */}
      <img
        src="/assets/images/psy_section_bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0"
      />

      {/* Main Section Content Wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center justify-center my-auto">
        {/* 1. Attractive Center Heading */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.03em] text-white leading-[1.08]">
            This is <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00DDEB] via-[#6D8BFF] to-[#A78BFA]">Psy</span> — Your AI Assistant for PsyCodes Studio Services
          </h2>

          <p className="mt-4 font-sans text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed text-center sm:text-justify [text-align-last:center]">
            Ready to help you navigate custom architecture scoping, explore experimental labs, and accelerate your end-to-end development sprints.
          </p>
        </div>

        {/* 2. Middle Stage Grid: Left = Big 3D LiquidText "MEET PSY", Right = Mascot Character Video */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center w-full max-w-6xl mx-auto">
          {/* Middle Left Side: Large 3D LiquidText with stacked "MEET" over "PSY" */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start justify-center">
            <div className="w-full max-w-xl flex flex-col items-center lg:items-start">
              <LiquidText
                text={"MEET\nPSY"}
                align="justify"
                height="480px"
                className="w-full drop-shadow-[0_25px_50px_rgba(0,0,0,0.7)]"
                colors={{
                  primary: '#7957D5', // Royal Purple
                  secondary: '#5425A8', // Deep Violet
                  highlights: '#C7A7FF', // Lavender
                  reflections: '#FFFFFF', // Soft White
                  accent: '#D76BFF', // Subtle Magenta
                }}
              />
            </div>
          </div>

          {/* Middle Right Side: Mascot Character Video (Stable, no mouse movement) */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
            <div className="relative flex items-center justify-center">
              {/* Volumetric Backlight Core */}
              <div className="absolute w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full bg-cyan-400/30 blur-[110px] pointer-events-none -z-10" />
              <div className="absolute w-96 h-96 sm:w-[480px] sm:h-[480px] rounded-full bg-purple-500/35 blur-[140px] pointer-events-none -z-10" />

              {/* Smooth GPU-Composited Floating Video Container */}
              <div className="relative flex items-center justify-center animate-float-slow will-change-transform">
                <ViewportVideo
                  src="/assets/mascot/transparent_mascot.webm"
                  type="video/webm"
                  className="w-80 sm:w-96 md:w-[440px] lg:w-[480px] max-w-full h-auto aspect-video object-contain select-none pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Also export as HomeVisionSection for backward compatibility with existing imports
export const HomeVisionSection = HomePsychoSection;

export default HomePsychoSection;
