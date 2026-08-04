import React from 'react';
import { Award, Brain, Target, Users, MapPin, ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onOpenDemoModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenDemoModal }) => {
  return (
    <section id="about" className="py-24 bg-[#F4F7F9] border-t border-[#E2E8F0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#E2E8F0] px-3.5 py-1 rounded-full text-xs font-bold text-[#0B1B3D]">
            <Brain className="w-3.5 h-3.5 text-[#00A3B5]" />
            OUR CLINICAL MISSION
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1B3D] tracking-tight">
            Bridging the Gap Between Complex Brain Signals and Surgical Action.
          </h2>

          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal">
            NeuroCLARITY exists to ensure every epilepsy patient receives a thorough, multi-modal diagnostic evaluation regardless of where they are treated.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-8 rounded-2xl border border-[#E2E8F0] shadow-bento space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#00A3B5]/10 text-[#00A3B5] flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0B1B3D]">Uncompromising Precision</h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Trained on extensive multi-center clinical cohorts, our algorithms achieve 99.8% precision in identifying subtle focal cortical dysplasias.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#E2E8F0] shadow-bento space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0B1B3D]">Clinician Amplification</h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              We do not replace human judgment. NeuroClarity functions as an expert AI assistant that provides structured, verifiable diagnostic insights.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-[#E2E8F0] shadow-bento space-y-4">
            <div className="w-12 h-12 rounded-xl bg-[#00A3B5]/10 text-[#00A3B5] flex items-center justify-center">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0B1B3D]">Global Footprint</h3>
            <p className="text-sm text-[#475569] leading-relaxed">
              Headquartered in Bangalore and Chennai, India, bringing world-class neuro-imaging AI technology to healthcare centers globally.
            </p>
          </div>

        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-[#0B1B3D] rounded-3xl p-8 lg:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Ready to Bring AI-Powered Clarity to Your Center?
            </h3>
            <p className="text-sm text-[#CBD5E1]">
              Schedule a personalized clinical demo with our neuroimaging intelligence team today.
            </p>
          </div>

          <button
            onClick={onOpenDemoModal}
            className="bg-[#00A3B5] hover:bg-[#008A9B] text-white font-semibold text-sm px-8 py-3.5 rounded-2xl shadow-lg transition-all flex items-center gap-2 shrink-0 cursor-pointer"
          >
            Request a Clinical Demo
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
