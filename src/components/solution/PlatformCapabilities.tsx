import React, { useState } from 'react';
import { Layers, ShieldCheck, Zap, Sliders, CheckCircle2, Sparkles, Activity, FileText } from 'lucide-react';

export const PlatformCapabilities: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [activeTab, setActiveTab] = useState<'detection' | 'unification' | 'velocity' | 'access'>('detection');

  return (
    <section id="product" className="py-24 bg-[#FFFFFF] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#00A3B5]/10 border border-[#00A3B5]/20 px-3.5 py-1 rounded-full text-xs font-bold text-[#00A3B5]">
            <Sparkles className="w-3.5 h-3.5" />
            THE NEUROCLARITY SOLUTION
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1B3D] tracking-tight">
            AI-Powered Insights That Help Surgery Teams Act Faster & With Greater Confidence.
          </h2>

          <p className="text-base sm:text-lg text-[#475569] font-normal leading-relaxed">
            NeuroCLARITY does not replace clinicians — we amplify their capabilities with structured, clinician-ready intelligence derived from complex neuro-signal and volumetric datasets.
          </p>
        </div>

        {/* Feature Interactive Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveTab('detection')}
            className={`px-5 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'detection'
                ? 'bg-[#0B1B3D] text-white shadow-md'
                : 'bg-[#F4F7F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0B1B3D]'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-[#10B981]" />
            99.8% AI Lesion Detection
          </button>

          <button
            onClick={() => setActiveTab('unification')}
            className={`px-5 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'unification'
                ? 'bg-[#0B1B3D] text-white shadow-md'
                : 'bg-[#F4F7F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0B1B3D]'
            }`}
          >
            <Layers className="w-4 h-4 text-[#00A3B5]" />
            Multimodal Co-Registration
          </button>

          <button
            onClick={() => setActiveTab('velocity')}
            className={`px-5 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'velocity'
                ? 'bg-[#0B1B3D] text-white shadow-md'
                : 'bg-[#F4F7F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0B1B3D]'
            }`}
          >
            <Zap className="w-4 h-4 text-[#00A3B5]" />
            Turnaround Velocity (Minutes)
          </button>

          <button
            onClick={() => setActiveTab('access')}
            className={`px-5 py-3 rounded-2xl text-sm font-semibold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'access'
                ? 'bg-[#0B1B3D] text-white shadow-md'
                : 'bg-[#F4F7F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0B1B3D]'
            }`}
          >
            <Activity className="w-4 h-4 text-[#10B981]" />
            Democratized Surgical Care
          </button>
        </div>

        {/* Tab 1: AI Lesion Detection (Pixel-Perfect Before/After Slider) */}
        {activeTab === 'detection' && (
          <div className="bg-[#F4F7F9] rounded-3xl p-6 lg:p-12 border border-[#E2E8F0] shadow-bento grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded-md border border-[#10B981]/20">
                PRECISION ALGORITHMS
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1B3D]">
                Catch What Escapes the Human Eye
              </h3>

              <p className="text-[#475569] text-base leading-relaxed">
                Our deep learning models detect subtle focal cortical dysplasias (FCD), transmantle signs, and mesial temporal sclerosis that remain invisible during standard visual inspection.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#334155]">99.8% clinical precision in identifying epileptogenic zone boundaries</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#334155]">Automated voxel-wise cortical thickness & grey-white junction blurring analysis</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-[#334155]">Instant heat-map overlays for multidisciplinary surgical conference review</span>
                </div>
              </div>
            </div>

            {/* Pixel-Perfect ClipPath Before/After Slider */}
            <div className="lg:col-span-7">
              <div className="bg-[#0B1B3D] p-5 rounded-3xl border border-[#1E3A75] shadow-2xl space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
                  <span>DRAG SLIDER TO COMPARE</span>
                  <span className="text-[#10B981] font-bold">NEUROCLARITY AI OVERLAY</span>
                </div>

                {/* Slider Wrapper */}
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden select-none bg-[#0B1B3D] border border-[#1E3A75]">
                  
                  {/* Under Layer: Raw Visual MRI Scan */}
                  <div className="absolute inset-0 bg-[#0B1B3D] flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full border-4 border-[#475569]/30 relative flex items-center justify-center bg-[#0B1B3D]">
                      <div className="w-36 h-36 sm:w-44 sm:h-44 border border-dashed border-[#475569]/30 rounded-full" />
                      <div className="w-20 h-20 sm:w-28 sm:h-28 border border-dotted border-[#475569]/20 rounded-full" />
                    </div>
                    <div className="absolute bottom-3 left-4 text-xs font-mono text-[#64748B] bg-[#0B1B3D]/80 px-2 py-1 rounded">
                      Standard Raw Visual MRI (Lesion Invisible)
                    </div>
                  </div>

                  {/* Over Layer: NeuroClarity AI Scan (Clipped using CSS clip-path) */}
                  <div
                    className="absolute inset-0 bg-[#0B1B3D] flex flex-col items-center justify-center p-6 text-center transition-none"
                    style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  >
                    <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full border-4 border-[#00A3B5]/40 relative flex items-center justify-center bg-[#0B1B3D]">
                      <div className="w-36 h-36 sm:w-44 sm:h-44 border border-dashed border-[#00A3B5]/30 rounded-full" />
                      <div className="w-20 h-20 sm:w-28 sm:h-28 border border-dotted border-[#00A3B5]/20 rounded-full" />

                      {/* Highlighted Bounding Box Target */}
                      <div className="absolute top-8 left-10 sm:top-10 sm:left-14 border-2 border-[#10B981] bg-[#10B981]/25 p-3 rounded-xl animate-pulse flex flex-col items-center">
                        <span className="text-[10px] font-mono font-bold text-[#10B981] bg-[#0B1B3D] px-1.5 py-0.5 rounded shadow-sm -mt-7">
                          FCD IIa [99.8%]
                        </span>
                        <div className="w-3.5 h-3.5 rounded-full bg-[#10B981] mt-1" />
                      </div>
                    </div>

                    <div className="absolute bottom-3 right-4 text-xs font-mono text-[#10B981] bg-[#0B1B3D]/90 px-2 py-1 rounded border border-[#10B981]/30">
                      NeuroClarity AI Detected [FCD IIa]
                    </div>
                  </div>

                  {/* Range Input Driver */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPosition}
                    onChange={(e) => setSliderPosition(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                  />

                  {/* Vertical Divider Line & Handle */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-[#00A3B5] z-20 pointer-events-none shadow-lg"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#00A3B5] text-white flex items-center justify-center shadow-xl border-2 border-white">
                      <Sliders className="w-4 h-4" />
                    </div>
                  </div>

                </div>

                <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8] px-1">
                  <span>◄ Raw MRI</span>
                  <span>NeuroClarity AI ►</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: Multimodal Co-Registration */}
        {activeTab === 'unification' && (
          <div className="bg-[#F4F7F9] rounded-3xl p-6 lg:p-12 border border-[#E2E8F0] shadow-bento grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#00A3B5] bg-[#00A3B5]/10 px-3 py-1 rounded-md border border-[#00A3B5]/20">
                DATA UNIFICATION
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1B3D]">
                One Platform for All Neuroimaging & Signals
              </h3>

              <p className="text-[#475569] text-base leading-relaxed">
                Seamlessly upload 3D T1/FLAIR MRI, PET hypometabolism maps, SPECT hyperperfusion data, and high-density EEG spike coordinates into a single unified space.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 bg-white rounded-2xl border border-[#E2E8F0]">
                  <div className="text-xs font-bold text-[#0B1B3D]">MRI Structural</div>
                  <div className="text-[11px] text-[#64748B]">3D T1 / FLAIR Isotropic</div>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-[#E2E8F0]">
                  <div className="text-xs font-bold text-[#0B1B3D]">PET Metabolic</div>
                  <div className="text-[11px] text-[#64748B]">FDG Hypometabolism</div>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-[#E2E8F0]">
                  <div className="text-xs font-bold text-[#0B1B3D]">SPECT Perfusion</div>
                  <div className="text-[11px] text-[#64748B]">SISCOM Co-registration</div>
                </div>
                <div className="p-3.5 bg-white rounded-2xl border border-[#E2E8F0]">
                  <div className="text-xs font-bold text-[#0B1B3D]">EEG Electrical</div>
                  <div className="text-[11px] text-[#64748B]">ESI Spike Source Mapping</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#0B1B3D] p-6 rounded-3xl border border-[#1E3A75] text-white">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#1E3A75]">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#00A3B5]" />
                  <span className="font-mono text-sm font-semibold">SYNTHESIS ENGINE v4.2</span>
                </div>
                <span className="text-xs bg-[#10B981]/20 text-[#10B981] px-2.5 py-1 rounded font-mono font-bold">
                  CO-REGISTRATION: ACTIVE
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3.5 bg-[#11244D] rounded-xl border border-[#1E3A75] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00A3B5]"></span>
                    <span>3D_T1_Isotropic.nii.gz</span>
                  </div>
                  <span className="text-[#10B981]">Aligned (0.1mm error)</span>
                </div>

                <div className="p-3.5 bg-[#11244D] rounded-xl border border-[#1E3A75] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
                    <span>18F_FDG_PET_Scan.dcm</span>
                  </div>
                  <span className="text-[#10B981]">Resampled to T1 Space</span>
                </div>

                <div className="p-3.5 bg-[#11244D] rounded-xl border border-[#1E3A75] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
                    <span>HD_EEG_Spike_Density.csv</span>
                  </div>
                  <span className="text-[#10B981]">Dipole Source Mapped</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#1E3A75] flex items-center justify-between text-xs text-[#94A3B8]">
                <span>AUTOMATED PIPELINE</span>
                <span className="text-white font-semibold">ZERO MANUAL STITCHING</span>
              </div>
            </div>

          </div>
        )}

        {/* Tab 3: Turnaround Velocity */}
        {activeTab === 'velocity' && (
          <div className="bg-[#F4F7F9] rounded-3xl p-6 lg:p-12 border border-[#E2E8F0] shadow-bento grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#00A3B5] bg-[#00A3B5]/10 px-3 py-1 rounded-md border border-[#00A3B5]/20">
                SPEED & EFFICIENCY
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1B3D]">
                From Scan to Report in Minutes, Not Weeks
              </h3>

              <p className="text-[#475569] text-base leading-relaxed">
                Automated volumetric segmentation, hippocampal asymmetry calculations, and clinical report generation compress turnaround times radically.
              </p>

              <div className="p-5 bg-white rounded-2xl border border-[#E2E8F0] space-y-2">
                <div className="text-xs font-mono font-bold text-[#64748B]">OPERATIONAL IMPACT</div>
                <div className="text-2xl font-extrabold text-[#0B1B3D]">95% Reduction in Latency</div>
                <p className="text-xs text-[#475569]">Accelerates surgical decision-making for drug-resistant epilepsy cases.</p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#0B1B3D] p-6 sm:p-8 rounded-3xl border border-[#1E3A75] space-y-6">
              
              {/* Standard Legacy Timeline */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-[#94A3B8]">
                  <span>STANDARD MANUAL WORKFLOW</span>
                  <span className="text-[#EF4444] font-bold">14 – 21 DAYS</span>
                </div>
                <div className="w-full bg-[#11244D] h-4 rounded-full overflow-hidden p-0.5 border border-[#1E3A75]">
                  <div className="bg-[#EF4444]/60 h-full rounded-full w-full animate-pulse" />
                </div>
                <div className="text-[11px] text-[#64748B]">Manual co-registration, delayed neuroradiologist review, external referrals.</div>
              </div>

              {/* NeuroClarity AI Timeline */}
              <div className="space-y-2 pt-3 border-t border-[#1E3A75]">
                <div className="flex justify-between text-xs font-mono text-white font-bold">
                  <span className="flex items-center gap-1.5 text-[#00A3B5]">
                    <Zap className="w-4 h-4" />
                    NEUROCLARITY AI PIPELINE
                  </span>
                  <span className="text-[#10B981]">15 MINUTES</span>
                </div>
                <div className="w-full bg-[#11244D] h-4 rounded-full overflow-hidden p-0.5 border border-[#1E3A75]">
                  <div className="bg-[#10B981] h-full rounded-full w-[12%]" />
                </div>
                <div className="text-[11px] text-[#10B981]">Automated ingestion, AI volumetric analysis, instant clinician-ready PDF report.</div>
              </div>

            </div>

          </div>
        )}

        {/* Tab 4: Democratized Surgical Care */}
        {activeTab === 'access' && (
          <div className="bg-[#F4F7F9] rounded-3xl p-6 lg:p-12 border border-[#E2E8F0] shadow-bento grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded-md border border-[#10B981]/20">
                GLOBAL ACCESSIBILITY
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1B3D]">
                World-Class Analysis; Accessible Anywhere
              </h3>

              <p className="text-[#475569] text-base leading-relaxed">
                Not every regional hospital has an in-house specialized epilepsy neuroradiologist. NeuroClarity brings tertiary-level clinical intelligence to any healthcare center worldwide.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm font-semibold text-[#0B1B3D]">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                  Cloud-Hosted or On-Premise DICOM Gateway
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-[#0B1B3D]">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                  Zero specialized hardware installation required
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-[#0B1B3D]">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                  Multi-center collaborative case review tools
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#0B1B3D] p-8 sm:p-12 rounded-3xl border border-[#1E3A75] text-white text-center space-y-5">
              <div className="w-16 h-16 rounded-2xl bg-[#00A3B5]/20 text-[#00A3B5] mx-auto flex items-center justify-center">
                <Activity className="w-8 h-8" />
              </div>
              <blockquote className="text-lg sm:text-xl font-medium italic text-[#E2E8F0] max-w-lg mx-auto">
                "For every epilepsy patient, the difference between a missed lesion and a detected one can be the difference between a life of seizures and a life of freedom."
              </blockquote>
              <div className="text-xs font-mono text-[#00A3B5] font-semibold uppercase tracking-wider">
                — NeuroClarity Mission Statement
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
