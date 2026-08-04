import React from 'react';
import { ChevronRight, ShieldCheck, Zap, Activity, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { BrainVisualizer } from './BrainVisualizer';

interface HeroProps {
  onOpenDemoModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemoModal }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#FFFFFF] overflow-hidden">
      
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-10 right-1/4 w-[500px] h-[500px] bg-[#00A3B5]/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-40 left-10 w-[350px] h-[350px] bg-[#F4F7F9] rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Clinical Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-[#F4F7F9] border border-[#E2E8F0] px-3.5 py-1.5 rounded-full shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping"></span>
              <span className="text-xs font-semibold text-[#0B1B3D] tracking-wide">
                AI CLINICAL INTELLIGENCE FOR EPILEPSY SURGERY
              </span>
              <span className="text-xs font-bold text-[#00A3B5] bg-[#00A3B5]/10 px-2 py-0.5 rounded-full">
                99.8% PRECISION
              </span>
            </div>

            {/* Main Headline H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0B1B3D] tracking-tight leading-[1.12]">
              Absolute Clarity in <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B1B3D] via-[#00A3B5] to-[#00A3B5]">
                Brain Care.
              </span>
            </h1>

            {/* Subtext Paragraph */}
            <p className="text-lg sm:text-xl text-[#475569] leading-relaxed max-w-2xl font-normal">
              Unifying MRI, PET, SPECT, and EEG into a single, AI-driven diagnostic engine. Empowering epilepsy surgical teams to detect subtle epileptogenic lesions, accelerate pre-surgical evaluations, and operate with 99.8% clinical precision.
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenDemoModal}
                className="bg-[#00A3B5] hover:bg-[#008A9B] text-white font-semibold text-base px-7 py-3.5 rounded-2xl shadow-lg shadow-[#00A3B5]/25 hover:shadow-xl transition-all flex items-center justify-center gap-3 group cursor-pointer"
              >
                Request a Clinical Demo
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#protocol"
                className="bg-[#F4F7F9] hover:bg-[#E2E8F0] text-[#0B1B3D] border border-[#CBD5E1] font-semibold text-base px-6 py-3.5 rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                Explore HARNESS Protocol
              </a>
            </div>

            {/* Security & Validation Bullet Checklist */}
            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#64748B]">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                HIPAA-Ready Architecture
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                256-Bit E2E Encrypted
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                ILAE HARNESS Aligned
              </div>
            </div>

          </div>

          {/* Right Column: Interactive 3D WebGL Brain Visualizer */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <BrainVisualizer />
          </div>

        </div>

        {/* Rapid Scanning Key Metrics Bar */}
        <div className="mt-16 pt-10 border-t border-[#E2E8F0] grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          
          <div className="p-4 rounded-2xl bg-[#F4F7F9]/70 border border-[#E2E8F0]">
            <div className="text-3xl font-extrabold text-[#0B1B3D] tracking-tight">1 Platform</div>
            <div className="text-xs font-semibold text-[#64748B] mt-1">Unified AI Engine</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F4F7F9]/70 border border-[#E2E8F0]">
            <div className="text-3xl font-extrabold text-[#00A3B5] tracking-tight">4 Modalities</div>
            <div className="text-xs font-semibold text-[#64748B] mt-1">MRI, PET, SPECT, EEG</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F4F7F9]/70 border border-[#E2E8F0]">
            <div className="text-3xl font-extrabold text-[#10B981] tracking-tight">99.8%</div>
            <div className="text-xs font-semibold text-[#64748B] mt-1">Clinical Precision</div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F4F7F9]/70 border border-[#E2E8F0]">
            <div className="text-3xl font-extrabold text-[#0B1B3D] tracking-tight">Minutes</div>
            <div className="text-xs font-semibold text-[#64748B] mt-1">Scan to Report</div>
          </div>

          <div className="col-span-2 md:col-span-1 p-4 rounded-2xl bg-[#F4F7F9]/70 border border-[#E2E8F0]">
            <div className="text-3xl font-extrabold text-[#00A3B5] tracking-tight">100%</div>
            <div className="text-xs font-semibold text-[#64748B] mt-1">HIPAA Secure</div>
          </div>

        </div>

      </div>
    </section>
  );
};
