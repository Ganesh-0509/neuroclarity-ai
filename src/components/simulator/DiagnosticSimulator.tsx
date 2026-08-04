import React, { useState } from 'react';
import { Sparkles, Brain, FileText, CheckCircle2, AlertCircle, Eye, EyeOff, Layers, Download, X, BarChart3 } from 'lucide-react';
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
    }, 800);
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
            Experience how NeuroClarity synthesizes multi-modal data to detect subtle lesions missed on standard visual MRI reviews. Click any case below to evaluate real-time diagnostic outputs.
          </p>
        </div>

        {/* Case Switcher Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {sampleCases.map((c) => {
            const isSelected = selectedCase.id === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setSelectedCase(c)}
                className={`p-6 rounded-3xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B1B3D] text-white border-[#0B1B3D] shadow-xl ring-2 ring-[#00A3B5]'
                    : 'bg-[#F4F7F9] text-[#0B1B3D] border-[#E2E8F0] hover:bg-[#E2E8F0]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md ${
                    isSelected ? 'bg-[#00A3B5] text-white' : 'bg-[#E2E8F0] text-[#475569]'
                  }`}>
                    CASE #{c.id.replace('case-', '0')}
                  </span>
                  <span className="text-xs font-bold text-[#10B981]">{c.precisionScore}% Score</span>
                </div>
                <div className="font-bold text-base line-clamp-1">{c.lesionType}</div>
                <div className={`text-xs mt-1.5 ${isSelected ? 'text-[#CBD5E1]' : 'text-[#64748B]'}`}>
                  {c.patientAgeGender} • {c.lesionLocation}
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Workspace Console */}
        <div className="bg-[#0B1B3D] rounded-3xl border border-[#1E3A75] shadow-2xl p-6 lg:p-10 text-white grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left DICOM Viewport Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between border-b border-[#1E3A75] pb-3">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-[#00A3B5]" />
                <span className="font-mono text-sm font-bold">DICOM VIEWPORT - HARNESS 3D FLAIR</span>
              </div>

              <button
                onClick={() => setShowAiOverlay(!showAiOverlay)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                  showAiOverlay ? 'bg-[#00A3B5] text-white shadow-sm' : 'bg-[#1E3A75] text-[#CBD5E1]'
                }`}
              >
                {showAiOverlay ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                AI OVERLAY: {showAiOverlay ? 'VISIBLE' : 'HIDDEN'}
              </button>
            </div>

            {/* Dynamic Scan Viewport Display */}
            <div className="relative aspect-[4/3] w-full rounded-2xl bg-[#11244D] border border-[#1E3A75] overflow-hidden flex flex-col items-center justify-center p-6 text-center">
              
              {/* Dynamic Anatomical Brain Graphics */}
              <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full border-4 border-[#00A3B5]/30 relative flex items-center justify-center bg-[#0B1B3D]">
                <div className="w-36 h-36 sm:w-44 sm:h-44 border border-dashed border-[#00A3B5]/40 rounded-full" />
                <div className="w-20 h-20 sm:w-28 sm:h-28 border border-dotted border-[#00A3B5]/30 rounded-full" />

                {/* Case 1 Target Marker */}
                {selectedCase.id === 'case-1' && showAiOverlay && (
                  <div className="absolute top-8 left-10 border-2 border-[#10B981] bg-[#10B981]/25 p-3 rounded-xl animate-pulse flex flex-col items-center shadow-lg">
                    <span className="text-[9px] font-mono font-bold text-[#10B981] bg-[#0B1B3D] px-1.5 py-0.5 rounded shadow-sm -mt-6">
                      Left Frontal FCD IIa [99.8%]
                    </span>
                    <div className="w-3.5 h-3.5 rounded-full bg-[#10B981] mt-1" />
                  </div>
                )}

                {/* Case 2 Target Marker */}
                {selectedCase.id === 'case-2' && showAiOverlay && (
                  <div className="absolute bottom-10 right-10 border-2 border-[#F59E0B] bg-[#F59E0B]/25 p-3 rounded-xl animate-pulse flex flex-col items-center shadow-lg">
                    <span className="text-[9px] font-mono font-bold text-[#F59E0B] bg-[#0B1B3D] px-1.5 py-0.5 rounded shadow-sm -mt-6">
                      Right Hippocampal MTS [99.4%]
                    </span>
                    <div className="w-3.5 h-3.5 rounded-full bg-[#F59E0B] mt-1" />
                  </div>
                )}

                {/* Case 3 Dual Target Markers */}
                {selectedCase.id === 'case-3' && showAiOverlay && (
                  <>
                    <div className="absolute top-12 right-12 border-2 border-[#EF4444] bg-[#EF4444]/25 p-2 rounded-xl animate-pulse flex flex-col items-center shadow-lg">
                      <span className="text-[9px] font-mono font-bold text-[#EF4444] bg-[#0B1B3D] px-1 py-0.5 rounded -mt-5">
                        Heterotopia [99.6%]
                      </span>
                    </div>

                    <div className="absolute bottom-12 right-10 border-2 border-[#10B981] bg-[#10B981]/25 p-2 rounded-xl animate-pulse flex flex-col items-center shadow-lg">
                      <span className="text-[9px] font-mono font-bold text-[#10B981] bg-[#0B1B3D] px-1 py-0.5 rounded -mt-5">
                        MTS Lesion [99.2%]
                      </span>
                    </div>
                  </>
                )}

              </div>

              {/* Status Overlay Watermarks */}
              <div className="absolute top-3 left-4 text-[10px] font-mono text-[#94A3B8]">
                <span>SLICE: {selectedCase.id === 'case-1' ? '124' : selectedCase.id === 'case-2' ? '098' : '156'} / 256</span> • <span>3D FLAIR</span>
              </div>

              <div className="absolute bottom-3 right-4 text-[10px] font-mono text-[#10B981] bg-[#0B1B3D]/90 px-2.5 py-1 rounded border border-[#1E3A75]">
                {showAiOverlay ? `AI STATUS: ${selectedCase.lesionType}` : 'RAW VISUAL MRI (NO OVERLAY)'}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
              <span>PATIENT ID: NC-{selectedCase.id.toUpperCase()}-2026</span>
              <span className="text-[#00A3B5]">VOXEL RES: 1.0mm³ ISOTROPIC</span>
            </div>
          </div>

          {/* Right Clinical Readout & Volumetric Charts */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div className="border-b border-[#1E3A75] pb-3">
                <span className="text-xs font-mono text-[#00A3B5] font-bold block">EVALUATION SUMMARY</span>
                <h3 className="text-xl font-bold text-white mt-0.5">{selectedCase.patientAgeGender}</h3>
                <p className="text-xs text-[#CBD5E1] mt-1 leading-relaxed">{selectedCase.clinicalHistory}</p>
              </div>

              <div className="space-y-2.5">
                <div className="p-3.5 bg-[#11244D] rounded-xl border border-[#1E3A75]">
                  <span className="text-[10px] font-mono text-[#94A3B8] block">STANDARD VISUAL MRI REVIEW</span>
                  <span className="text-xs font-semibold text-[#EF4444]">{selectedCase.standardMriFinding}</span>
                </div>

                <div className="p-3.5 bg-[#11244D] rounded-xl border border-[#10B981]/40">
                  <span className="text-[10px] font-mono text-[#10B981] block">NEUROCLARITY AI FINDING</span>
                  <span className="text-xs font-semibold text-white">{selectedCase.neuroClarityAiFinding}</span>
                </div>
              </div>

              {/* Dynamic Volumetric Asymmetry Chart */}
              <div className="p-4 bg-[#11244D] rounded-2xl border border-[#1E3A75] space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#00A3B5] font-bold flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5" />
                    VOLUMETRIC ASYMMETRY
                  </span>
                  <span className="text-[#10B981] font-bold">{selectedCase.volumetricAsymmetry.asymmetryRatio}</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <div className="flex justify-between text-[11px] text-[#CBD5E1] mb-1">
                      <span>Left Volume</span>
                      <span>{selectedCase.volumetricAsymmetry.leftVolumeCm3} cm³</span>
                    </div>
                    <div className="w-full bg-[#0B1B3D] h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#00A3B5] h-full rounded-full transition-all duration-500"
                        style={{ width: `${(selectedCase.volumetricAsymmetry.leftVolumeCm3 / 20) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-[#CBD5E1] mb-1">
                      <span>Right Volume</span>
                      <span>{selectedCase.volumetricAsymmetry.rightVolumeCm3} cm³</span>
                    </div>
                    <div className="w-full bg-[#0B1B3D] h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#F59E0B] h-full rounded-full transition-all duration-500"
                        style={{ width: `${(selectedCase.volumetricAsymmetry.rightVolumeCm3 / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Action CTAs */}
            <button
              onClick={handleGenerateReport}
              disabled={generatingReport}
              className="w-full bg-[#00A3B5] hover:bg-[#008A9B] text-white font-semibold text-sm py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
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

      {/* Structured Diagnostic PDF Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-[#0B1B3D]/85 backdrop-blur-md flex items-center justify-center p-4">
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

              <div className="p-3.5 bg-[#10B981]/10 rounded-2xl border border-[#10B981]/30 text-[#10B981] font-semibold flex items-center justify-between">
                <span>CLINICAL CONFIDENCE SCORE</span>
                <span className="font-mono font-bold text-sm">{selectedCase.precisionScore}%</span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-[#E2E8F0]">
              <button
                onClick={() => setShowReportModal(false)}
                className="px-5 py-2.5 rounded-xl border border-[#CBD5E1] text-xs font-semibold hover:bg-[#F4F7F9] cursor-pointer"
              >
                Close Preview
              </button>
              <button
                onClick={() => {
                  alert('Sample Diagnostic Report Downloaded successfully.');
                  setShowReportModal(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#00A3B5] text-white text-xs font-semibold hover:bg-[#008A9B] flex items-center gap-2 cursor-pointer"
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
