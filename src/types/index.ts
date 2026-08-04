export type ImagingModality = 'mri' | 'pet' | 'spect' | 'eeg';

export type ProtocolSequence = 't1-3d' | 'flair-3d' | 't2-coronal';

export interface ClinicalCase {
  id: string;
  patientAgeGender: string;
  clinicalHistory: string;
  lesionType: string;
  lesionLocation: string;
  standardMriFinding: string;
  neuroClarityAiFinding: string;
  precisionScore: number;
  volumetricAsymmetry: {
    leftVolumeCm3: number;
    rightVolumeCm3: number;
    asymmetryRatio: string;
  };
  mriImageUrl: string;
  aiHeatmapUrl: string;
  eegSpikeFreq: string;
}

export interface DemoFormData {
  fullName: string;
  clinicalRole: string;
  institution: string;
  workEmail: string;
  phone: string;
  modalitiesUsed: string[];
  preferredTime: string;
  comments: string;
}
