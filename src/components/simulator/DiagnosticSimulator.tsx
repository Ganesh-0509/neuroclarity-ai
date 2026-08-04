import React, { useState } from 'react';
import { Sparkles, Brain, FileText, CheckCircle2, AlertCircle, Eye, EyeOff, Layers, Download, X } from 'lucide-react';
import { ClinicalCase } from '../../types';

const sampleCases: ClinicalCase[] = [
  {
    id: 'case-1',
    patientAgeGender: '28-year-old Female',
    clinicalHistory: 'Refractory focal seizures with motor onset for 6 years. Standard 1.5T visual MRI reported as normal (MRI-negative).',
    lesionType: 'Focal Cortical Dysplasia (FCD Type IIa)',
    lesionLocation: 'Left Frontal Gyrus (Superior Frontal Sulcus)',
    standardMriFinding: 'Negative / Unremarkable Visual Review',
    neuroClarityAiFinding: 'Cortical thickening & focal grey-white junction blurring identified with 99.8% precision score.',
    precisionScore: 99.8,
    volumetricAsymmetry: {
      leftVolumeCm3: 14.2,
      rightVolumeCm3: 16.8,
      asymmetryRatio: '-15.4% (Statistically Significant)',
    },
    mriImageUrl: '',
    aiHeatmapUrl: '',
    eegSpikeFreq: 'High-density frontal spike-and-wave discharges (F3-C3 max)',
  },
  {
    id: 'case-2',
    patientAgeGender: '34-year-old Male',
    clinicalHistory: 'Temporal lobe epilepsy with epigastric aura & impaired awareness. Failed 3 anti-seizure medications.',
    lesionType: 'Mesial Temporal Sclerosis (MTS)',
    lesionLocation: 'Right Hippocampal Body & Anterior Pole',
    standardMriFinding: 'Equivocal right temporal hyperintensity',
    neuroClarityAiFinding: 'Significant right hippocampal atrophy (2.1 cm³) and T2 hyperintensity confirmed.',
    precisionScore: 99.4,
    volumetricAsymmetry: {
      leftVolumeCm3: 3.45,
      rightVolumeCm3: 2.10,
      asymmetryRatio: '-39.1% (Severe Right Atrophy)',
    },
    mriImageUrl: '',
    aiHeatmapUrl: '',
    eegSpikeFreq: 'Right anterior temporal sharp waves (T4-F8)',
  },
  {
    id: 'case-3',
    patientAgeGender: '19-year-old Male',
    clinicalHistory: 'Early onset drug-resistant epilepsy since age 8. Multi-modal co-registration required for resection boundary.',
    lesionType: 'Dual-Pathology (Periventricular Nodular Heterotopia + MTS)',
    lesionLocation: 'Right Periventricular & Ipsilateral Hippocampus',
    standardMriFinding: 'Slight heterotopia, hippocampus overlooked',
    neuroClarityAiFinding: 'Dual lesion co-registration across PET hypometabolism and FLAIR signal intensity.',
    precisionScore: 99.6,
    volumetricAsymmetry: {
      leftVolumeCm3: 3.8,
      rightVolumeCm3: 2.6,
      asymmetryRatio: '-31.5% (Dual Pathology)',
    },
    mriImageUrl: '',
    aiHeatmapUrl: '',
    eegSpikeFreq: 'Multifocal temporal-occipital spike trains',
  },
];

export const DiagnosticSimulator: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<ClinicalCase>(sampleCases[0]);
  const [showAiOverlay, setShowAiOverlay] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);
  const [generatingReport, setGeneratingReport] = useState(false);

  const handleGenerateReport = () => {
    setGeneratingReport(true);
    setTimeout(() => {
      setGeneratingReport(false);
      setShowReportModal(true);
    }, 1000);
  };

  return (
    <section id="simulator" className="py-24 bg-[#FFFFFF] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#00A3B5]/10 border border-[#00A3B5]/20 px-3.5 py-1 rounded-full text-xs font-bold text-[#00A3B5]">
            <Sparkles className="w-3.5 h-3.5" />
            CLINICAL SUITE SIMULATOR
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1B3D] tracking-tight">
            Interactive Epilepsy Surgery Planning Suite
          </h2>

          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal">
            Experience how NeuroClarity synthesizes multi-modal data to detect subtle lesions missed on standard visual MRI reviews.
          </p>
        </div>

        {/* Case Switcher Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {sampleCases.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCase(c)}
              className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                selectedCase.id === c.id
                  ? 'bg-[#0B1B3D] text-white border-[#0B1B3D] shadow-lg'
                  : 'bg-[#F4F7F9] text-[#0B1B3D] border-[#E2E8F0] hover:bg-[#E2E8F0]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                  selectedCase.id === c.id ? 'bg-[#00A3B5] text-white' : 'bg-[#E2E8F0] text-[#475569]'
                }`}>
                  CASE #{c.id.toUpperCase()}
                </span>
                <span className="text-xs font-semibold text-[#10B981]">{c.precisionScore}% Score</span>
              </div>
              <div className="font-bold text-base line-clamp-1">{c.lesionType}</div>
              <div className={`text-xs mt-1 ${selectedCase.id === c.id ? 'text-[#CBD5E1]' : 'text-[#64748B]'}`}>
                {c.patientAgeGender} • {c.lesionLocation}
              </div>
            </button>
          ))}
        </div>

        {/* Main Workspace Console */}
        <div className="bg-[#0B1B3D] rounded-3xl border border-[#1E3A75] shadow-2xl p-6 lg:p-8 text-white grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Scan Viewport */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between border-b border-[#1E3A75] pb-3">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-[#00A3B5]" />
                <span className="font-mono text-sm font-bold">DICOM VIEWPORT - HARNESS 3D FLAIR</span>
              </div>

              <button
                onClick={() => setShowAiOverlay(!showAiOverlay)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  showAiOverlay ? 'bg-[#00A3B5] text-white shadow-sm' : 'bg-[#1E3A75] text-[#CBD5E1]'
                }`}
              >
                {showAiOverlay ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                AI OVERLAY: {showAiOverlay ? 'VISIBLE' : 'HIDDEN'}
              </button>
            </div>

            {/* Scan Slice Graphics */}
            <div className="relative aspect-video rounded-2xl bg-[#11244D] border border-[#1E3A75] overflow-hidden flex items-center justify-center p-4">
              
              {/* Brain Cross-section Canvas Graphic */}
              <div className="w-56 h-56 rounded-full border-4 border-[#00A3B5]/30 relative flex items-center justify-center bg-[#0B1B3D]">
                
                {/* Structural Gyri Lines */}
                <div className="w-40 h-40 border border-dashed border-[#00A3B5]/40 rounded-full" />
                <div className="w-24 h-24 border border-dotted border-[#00A3B5]/30 rounded-full" />

                {/* AI Detection Bounding Box & Target Highlight */}
                {showAiOverlay && (
                  <div className="absolute top-8 left-10 border-2 border-[#10B981] bg-[#10B981]/20 p-2 rounded-lg animate-pulse flex flex-col items-center">
                    <span className="text-[9px] font-mono font-bold text-[#10B981] bg-[#0B1B3D] px-1 rounded -mt-5">
                      LESION: {selectedCase.precisionScore}%
                    </span>
                    <div className="w-3 h-3 rounded-full bg-[#10B981] mt-1" />
                  </div>
                )}
              </div>

              {/* Status Overlay Watermark */}
              <div className="absolute top-3 left-4 text-[10px] font-mono text-[#94A3B8]">
                <span>SLICE: 124 / 256</span> • <span>MODALITY: 3D FLAIR</span>
              </div>

              <div className="absolute bottom-3 right-4 text-[10px] font-mono text-[#10B981] bg-[#0B1B3D]/80 px-2 py-1 rounded border border-[#1E3A75]">
                {showAiOverlay ? 'AI FINDING: DETECTED' : 'RAW VISUAL MRI'}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
              <span>PATIENT ID: NC-2026-098</span>
              <span className="text-[#00A3B5]">VOXEL RES: 1.0mm³ ISOTROPIC</span>
            </div>
          </div>

          {/* Right Clinical Readout Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div className="border-b border-[#1E3A75] pb-3">
                <span className="text-xs font-mono text-[#00A3B5] font-bold block">CLINICAL PROFILE</span>
                <h3 className="text-lg font-bold text-white">{selectedCase.patientAgeGender}</h3>
                <p className="text-xs text-[#CBD5E1] mt-1">{selectedCase.clinicalHistory}</p>
              </div>

              <div className="space-y-2">
                <div className="p-3 bg-[#11244D] rounded-xl border border-[#1E3A75]">
                  <span className="text-[10px] font-mono text-[#94A3B8] block">STANDARD VISUAL MRI REVIEW</span>
                  <span className="text-xs font-semibold text-[#EF4444]">{selectedCase.standardMriFinding}</span>
                </div>

                <div className="p-3 bg-[#11244D] rounded-xl border border-[#10B981]/40">
                  <span className="text-[10px] font-mono text-[#10B981] block">NEUROCLARITY AI FINDING</span>
                  <span className="text-xs font-semibold text-white">{selectedCase.neuroClarityAiFinding}</span>
                </div>
              </div>

              {/* Volumetric Readout */}
              <div className="p-4 bg-[#11244D] rounded-xl border border-[#1E3A75] space-y-2">
                <span className="text-[10px] font-mono text-[#00A3B5] font-bold block">VOLUMETRIC ASYMMETRY READOUT</span>
                <div className="flex justify-between text-xs">
                  <span>Left Hemisphere: {selectedCase.volumetricAsymmetry.leftVolumeCm3} cm³</span>
                  <span>Right: {selectedCase.volumetricAsymmetry.rightVolumeCm3} cm³</span>
                </div>
                <div className="text-xs font-mono text-[#10B981] font-bold pt-1 border-t border-[#1E3A75]">
                  Asymmetry: {selectedCase.volumetricAsymmetry.asymmetryRatio}
                </div>
              </div>
            </div>

            {/* Action CTAs */}
            <button
              onClick={handleGenerateReport}
              disabled={generatingReport}
              className="w-full bg-[#00A3B5] hover:bg-[#008A9B] text-white font-semibold text-sm py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {generatingReport ? (
                <>Generating Diagnostic PDF Report...</>
              ) : (
                <>
                  <FileText className="w-4 h-4" />
                  Generate Clinician PDF Report
                </>
              )}
            </button>

          </div>

        </div>

      </div>

      {/* Simulated Interactive Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-[#0B1B3D]/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-[#E2E8F0] shadow-2xl relative space-y-6 text-[#0B1B3D]">
            
            <button
              onClick={() => setShowReportModal(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#F4F7F9] text-[#64748B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#0B1B3D] text-[#00A3B5] flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">NeuroCLARITY Structured Diagnostic Report</h3>
                <p className="text-xs text-[#64748B] font-mono">REPORT ID: NC-RPT-2026-098 • HARNESS COMPLIANT</p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4 p-4 bg-[#F4F7F9] rounded-2xl">
                <div>
                  <span className="font-semibold text-[#64748B] block">PATIENT:</span>
                  <span className="font-bold">{selectedCase.patientAgeGender}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#64748B] block">TARGET LESION:</span>
                  <span className="font-bold text-[#00A3B5]">{selectedCase.lesionType}</span>
                </div>
              </div>

              <div>
                <span className="font-bold text-[#0B1B3D] block mb-1">SUMMARY FINDINGS:</span>
                <p className="text-[#475569] leading-relaxed">
                  {selectedCase.neuroClarityAiFinding} Anatomical localization confirms involvement of {selectedCase.lesionLocation}. Volumetric asymmetry ratio calculated at {selectedCase.volumetricAsymmetry.asymmetryRatio}.
                </p>
              </div>

              <div className="p-3 bg-[#10B981]/10 rounded-xl border border-[#10B981]/30 text-[#10B981] font-semibold flex items-center justify-between">
                <span>CLINICAL CONFIDENCE SCORE</span>
                <span className="font-mono font-bold text-sm">{selectedCase.precisionScore}%</span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#E2E8F0]">
              <button
                onClick={() => setShowReportModal(false)}
                className="px-5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs font-semibold hover:bg-[#F4F7F9]"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  alert('Sample Diagnostic Report Downloaded successfully.');
                  setShowReportModal(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#00A3B5] text-white text-xs font-semibold hover:bg-[#008A9B] flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Complete PDF
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
