import React from 'react';
import { Layers, EyeOff, Clock, UserX, AlertTriangle, ArrowRight } from 'lucide-react';

export const ClinicalChallenge: React.FC = () => {
  return (
    <section className="py-24 bg-[#F4F7F9] border-y border-[#E2E8F0] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#E2E8F0] px-3.5 py-1 rounded-full text-xs font-semibold text-[#0B1B3D]">
            <AlertTriangle className="w-3.5 h-3.5 text-[#00A3B5]" />
            CLINICAL IMPERATIVE
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1B3D] tracking-tight">
            Epilepsy Surgery Planning Is Complex, Fragmented, and Latent.
          </h2>

          <p className="text-base sm:text-lg text-[#475569] font-normal leading-relaxed">
            Every year, millions of epilepsy patients who could benefit from surgery never receive it — partly because the pre-surgical evaluation process is one of the most complex workflows in modern neurology.
          </p>
        </div>

        {/* Bento Box Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Fragmentation */}
          <div className="bg-[#FFFFFF] p-8 rounded-2xl border border-[#E2E8F0] shadow-bento hover:shadow-bento-hover transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#00A3B5]/10 text-[#00A3B5] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Layers className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider block">
                01. FRAGMENTATION
              </span>
              <h3 className="text-xl font-bold text-[#0B1B3D]">
                Scattered Data, No Unified View
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Pre-surgical evaluations require MRI, PET, SPECT, and EEG — processed on different legacy platforms by different specialists with zero automated co-registration.
              </p>
            </div>
            
            <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
              <span className="text-xs font-bold text-[#0B1B3D]">Impact: Siloed Insights</span>
              <span className="text-xs font-mono text-[#00A3B5] font-semibold">5+ Systems</span>
            </div>
          </div>

          {/* Card 2: Undetected Lesions */}
          <div className="bg-[#FFFFFF] p-8 rounded-2xl border border-[#E2E8F0] shadow-bento hover:shadow-bento-hover transition-all duration-300 flex flex-col justify-between group border-l-4 border-l-[#00A3B5]">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#00A3B5]/10 text-[#00A3B5] flex items-center justify-center group-hover:scale-110 transition-transform">
                <EyeOff className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider block">
                02. ACCURACY GAP
              </span>
              <h3 className="text-xl font-bold text-[#0B1B3D]">
                Subtle Lesions Escaping Eye
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Up to <strong className="text-[#0B1B3D]">50% of focal cortical dysplasias</strong> and subtle epileptogenic lesions are missed on standard visual MRI reviews, leading to denied surgeries.
              </p>
            </div>
            
            <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
              <span className="text-xs font-bold text-[#00A3B5]">50% Missed Visually</span>
              <span className="text-xs font-mono text-[#00A3B5] font-semibold">Critical Risk</span>
            </div>
          </div>

          {/* Card 3: Latency */}
          <div className="bg-[#FFFFFF] p-8 rounded-2xl border border-[#E2E8F0] shadow-bento hover:shadow-bento-hover transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#00A3B5]/10 text-[#00A3B5] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider block">
                03. LATENCY
              </span>
              <h3 className="text-xl font-bold text-[#0B1B3D]">
                Weeks of Waiting for Reports
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Manual volumetric asymmetry mapping and co-registration take days to weeks. Delays extend patient suffering and clog surgical pipelines.
              </p>
            </div>
            
            <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
              <span className="text-xs font-bold text-[#0B1B3D]">Impact: Pipeline Backlog</span>
              <span className="text-xs font-mono text-[#64748B] font-semibold">2–4 Weeks</span>
            </div>
          </div>

          {/* Card 4: Staffing */}
          <div className="bg-[#FFFFFF] p-8 rounded-2xl border border-[#E2E8F0] shadow-bento hover:shadow-bento-hover transition-all duration-300 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#00A3B5]/10 text-[#00A3B5] flex items-center justify-center group-hover:scale-110 transition-transform">
                <UserX className="w-6 h-6" />
              </div>
              <span className="text-xs font-mono font-bold text-[#64748B] uppercase tracking-wider block">
                04. BOTTLENECK
              </span>
              <h3 className="text-xl font-bold text-[#0B1B3D]">
                Scarce Specialized Expertise
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Advanced neuroimaging interpretation depends on a small handful of specialized neuroradiologists, creating external referral delays.
              </p>
            </div>
            
            <div className="mt-6 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
              <span className="text-xs font-bold text-[#0B1B3D]">Democratizing Access</span>
              <span className="text-xs font-mono text-[#00A3B5] font-semibold">Global Need</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
