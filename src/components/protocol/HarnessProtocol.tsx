import React, { useState } from 'react';
import { FileText, Copy, Check, Download, Layers, Shield, Sparkles, Sliders } from 'lucide-react';
import { ProtocolSequence } from '../../types';

export const HarnessProtocol: React.FC = () => {
  const [activeSequence, setActiveSequence] = useState<ProtocolSequence>('t1-3d');
  const [copied, setCopied] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(true);

  const parameters = {
    't1-3d': {
      title: '3D T1-Weighted Isotropic (HARNESS-1)',
      voxel: '1.0 x 1.0 x 1.0 mm³ Isotropic',
      tr_te: 'TR: 2300ms | TE: 2.98ms | TI: 900ms',
      flipAngle: '9°',
      purpose: 'Anatomical visualization, cortical thickness measurement, grey-white junction assessment, and hippocampal volumetric modeling.',
      ilaeRating: 'Mandatory Class I Recommendation',
      technologistNotes: 'Coverage must include entire brain from vertex to skull base. Do not use slice gaps.',
    },
    'flair-3d': {
      title: '3D FLAIR Isotropic (HARNESS-2)',
      voxel: '1.0 x 1.0 x 1.0 mm³ 3D Isotropic',
      tr_te: 'TR: 5000ms | TE: 388ms | TI: 1800ms',
      flipAngle: '120° (Variable Flip Angle)',
      purpose: 'Premier sequence for detecting subtle focal cortical dysplasias (FCD), cortical hyperintensity, and transmantle sign.',
      ilaeRating: 'Mandatory Class I Recommendation',
      technologistNotes: 'Suppresses CSF signal allowing bright signal intensity of epileptogenic lesions to pop.',
    },
    't2-coronal': {
      title: '2D Coronal T2-Weighted High Resolution (HARNESS-3)',
      voxel: '0.4 x 0.4 mm² In-plane | 2.0 mm Slice',
      tr_te: 'TR: 4200ms | TE: 102ms',
      flipAngle: '150°',
      purpose: 'Evaluation of mesial temporal structures, hippocampal internal architecture, and granule cell layer asymmetry.',
      ilaeRating: 'Recommended Class II Alignment',
      technologistNotes: 'Slices MUST be angled perpendicular to the long axis of the hippocampus on sag localizer.',
    },
  };

  const handleCopyParameters = () => {
    const activeData = parameters[activeSequence];
    const textToCopy = `[NEUROCLARITY MRI PROTOCOL - ${activeData.title}]\nVoxel: ${activeData.voxel}\nTiming: ${activeData.tr_te}\nPurpose: ${activeData.purpose}\nNotes: ${activeData.technologistNotes}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="protocol" className="py-24 bg-[#F4F7F9] border-t border-[#E2E8F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#FFFFFF] border border-[#E2E8F0] px-3.5 py-1 rounded-full text-xs font-bold text-[#0B1B3D]">
            <Shield className="w-3.5 h-3.5 text-[#10B981]" />
            ILAE HARNESS-MRI COMPLIANT GUIDELINES
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1B3D] tracking-tight">
            Harmonized Epilepsy MRI Acquisition Protocol
          </h2>

          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal">
            Standard clinical MRI brain scans miss up to 50% of epileptogenic lesions. NeuroClarity provides automated AI detection optimized specifically for the International League Against Epilepsy (ILAE) HARNESS protocol.
          </p>
        </div>

        {/* Workspace Card */}
        <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-bento p-6 lg:p-10">
          
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 pb-6 border-b border-[#E2E8F0]">
            <button
              onClick={() => setActiveSequence('t1-3d')}
              className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeSequence === 't1-3d'
                  ? 'bg-[#00A3B5] text-white shadow-sm'
                  : 'bg-[#F4F7F9] text-[#475569] hover:bg-[#E2E8F0]'
              }`}
            >
              3D T1 Isotropic
            </button>

            <button
              onClick={() => setActiveSequence('flair-3d')}
              className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeSequence === 'flair-3d'
                  ? 'bg-[#00A3B5] text-white shadow-sm'
                  : 'bg-[#F4F7F9] text-[#475569] hover:bg-[#E2E8F0]'
              }`}
            >
              3D FLAIR Isotropic
            </button>

            <button
              onClick={() => setActiveSequence('t2-coronal')}
              className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeSequence === 't2-coronal'
                  ? 'bg-[#00A3B5] text-white shadow-sm'
                  : 'bg-[#F4F7F9] text-[#475569] hover:bg-[#E2E8F0]'
              }`}
            >
              2D Coronal T2 High-Res
            </button>
          </div>

          {/* Tab Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-center">
            
            {/* Left Specs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-[#0B1B3D]">
                  {parameters[activeSequence].title}
                </h3>
                <span className="text-xs font-mono font-bold bg-[#10B981]/10 text-[#10B981] px-3 py-1 rounded-full border border-[#10B981]/20">
                  {parameters[activeSequence].ilaeRating}
                </span>
              </div>

              <p className="text-sm text-[#475569] leading-relaxed">
                {parameters[activeSequence].purpose}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#F4F7F9] rounded-2xl border border-[#E2E8F0]">
                  <span className="text-xs font-mono text-[#64748B] block font-semibold">VOXEL RESOLUTION</span>
                  <span className="text-sm font-bold text-[#0B1B3D]">{parameters[activeSequence].voxel}</span>
                </div>

                <div className="p-4 bg-[#F4F7F9] rounded-2xl border border-[#E2E8F0]">
                  <span className="text-xs font-mono text-[#64748B] block font-semibold">SEQUENCE TIMINGS</span>
                  <span className="text-sm font-bold text-[#0B1B3D]">{parameters[activeSequence].tr_te}</span>
                </div>
              </div>

              <div className="p-4 bg-[#0B1B3D] text-white rounded-2xl space-y-1">
                <div className="text-xs font-mono text-[#00A3B5] font-bold">TECHNOLOGIST SCANNING NOTE</div>
                <p className="text-xs text-[#CBD5E1]">{parameters[activeSequence].technologistNotes}</p>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <button
                  onClick={handleCopyParameters}
                  className="bg-[#00A3B5] hover:bg-[#008A9B] text-white text-xs font-semibold px-5 py-2.5 rounded-xl shadow-sm flex items-center gap-2 transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Parameters Copied!' : 'Copy Protocol Parameters'}
                </button>

                <a
                  href="#contact"
                  className="text-xs font-semibold text-[#0B1B3D] hover:text-[#00A3B5] flex items-center gap-1"
                >
                  <Download className="w-4 h-4" />
                  Download Full HARNESS Guide
                </a>
              </div>
            </div>

            {/* Right Interactive Sequence Preview Card */}
            <div className="lg:col-span-5 bg-[#0B1B3D] p-6 rounded-2xl border border-[#1E3A75] text-white space-y-4">
              <div className="flex items-center justify-between border-b border-[#1E3A75] pb-3 text-xs font-mono">
                <span className="text-[#00A3B5] font-bold">SEQUENCE SCANNER PREVIEW</span>
                <button
                  onClick={() => setShowHeatmap(!showHeatmap)}
                  className={`px-2 py-1 rounded text-[10px] font-bold transition-all ${
                    showHeatmap ? 'bg-[#10B981] text-white' : 'bg-[#1E3A75] text-[#94A3B8]'
                  }`}
                >
                  AI HEATMAP: {showHeatmap ? 'ON' : 'OFF'}
                </button>
              </div>

              <div className="relative aspect-video rounded-xl bg-[#11244D] border border-[#1E3A75] overflow-hidden flex items-center justify-center">
                
                {/* Simulated Slice Graphic */}
                <div className="w-40 h-40 rounded-full border-2 border-[#00A3B5]/40 flex items-center justify-center relative">
                  <div className="w-28 h-28 border border-dashed border-[#00A3B5]/30 rounded-full" />
                  
                  {/* Heatmap Layer */}
                  {showHeatmap && (
                    <div className="absolute top-6 left-8 w-12 h-12 rounded-full bg-[#10B981]/40 blur-md animate-pulse" />
                  )}
                </div>

                <div className="absolute bottom-2 left-3 text-[10px] font-mono text-[#94A3B8]">
                  SEQUENCE: {activeSequence.toUpperCase()}
                </div>
              </div>

              <div className="text-[11px] text-[#94A3B8] font-mono flex items-center justify-between">
                <span>COMPATIBLE WITH SIEMENS / GE / PHILIPS 3T & 1.5T</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
