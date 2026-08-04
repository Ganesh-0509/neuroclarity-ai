import React, { useState } from 'react';
import { X, CheckCircle2, Send, PhoneCall, Sparkles, Building, Mail, User, Phone, Calendar } from 'lucide-react';
import { DemoFormData } from '../../types';

interface RequestDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RequestDemoModal: React.FC<RequestDemoModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<DemoFormData>({
    fullName: '',
    clinicalRole: 'Neuroradiologist',
    institution: '',
    workEmail: '',
    phone: '',
    modalitiesUsed: ['MRI', 'PET'],
    preferredTime: 'Morning (9 AM - 12 PM)',
    comments: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleModalityToggle = (modality: string) => {
    setFormData((prev) => {
      const exists = prev.modalitiesUsed.includes(modality);
      return {
        ...prev,
        modalitiesUsed: exists
          ? prev.modalitiesUsed.filter((m) => m !== modality)
          : [...prev.modalitiesUsed, modality],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const resetForm = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0B1B3D]/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 border border-[#E2E8F0] shadow-2xl relative my-8 text-[#0B1B3D]">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-[#F4F7F9] text-[#64748B] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00A3B5] bg-[#00A3B5]/10 px-2.5 py-0.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                CLINICAL EVALUATION
              </div>
              <h3 className="text-2xl font-bold text-[#0B1B3D]">Request a NeuroCLARITY Demo</h3>
              <p className="text-xs text-[#64748B]">
                Schedule a 20-minute tailored evaluation with our clinical neuro-imaging AI team.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              
              {/* Full Name & Role */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold block text-[#334155] mb-1">Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#94A3B8] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      placeholder="Dr. Sarah Jenkins"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#CBD5E1] focus:border-[#00A3B5] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold block text-[#334155] mb-1">Clinical Specialty *</label>
                  <select
                    value={formData.clinicalRole}
                    onChange={(e) => setFormData({ ...formData, clinicalRole: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] focus:border-[#00A3B5] focus:outline-none bg-white"
                  >
                    <option value="Neuroradiologist">Neuroradiologist</option>
                    <option value="Epileptologist / Neurologist">Epileptologist / Neurologist</option>
                    <option value="Neurosurgeon">Neurosurgeon</option>
                    <option value="Hospital Administrator">Hospital Administrator</option>
                    <option value="MRI Technologist">MRI Technologist</option>
                    <option value="Researcher">Neuroscience Researcher</option>
                  </select>
                </div>
              </div>

              {/* Institution & Work Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-semibold block text-[#334155] mb-1">Hospital / Institution *</label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-[#94A3B8] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      placeholder="Johns Hopkins / NIMHANS"
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#CBD5E1] focus:border-[#00A3B5] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold block text-[#334155] mb-1">Work Email *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      placeholder="s.jenkins@hospital.org"
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#CBD5E1] focus:border-[#00A3B5] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="font-semibold block text-[#334155] mb-1">Phone / WhatsApp Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#94A3B8] absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 019-2834 or +91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#CBD5E1] focus:border-[#00A3B5] focus:outline-none"
                  />
                </div>
              </div>

              {/* Modalities Checkbox */}
              <div>
                <label className="font-semibold block text-[#334155] mb-1.5">Primary Modalities Evaluated</label>
                <div className="flex flex-wrap gap-2">
                  {['MRI', 'PET', 'SPECT', 'EEG'].map((mod) => {
                    const selected = formData.modalitiesUsed.includes(mod);
                    return (
                      <button
                        type="button"
                        key={mod}
                        onClick={() => handleModalityToggle(mod)}
                        className={`px-3 py-1 rounded-lg text-xs font-medium border cursor-pointer transition-all ${
                          selected
                            ? 'bg-[#00A3B5] text-white border-[#00A3B5]'
                            : 'bg-[#F4F7F9] text-[#475569] border-[#CBD5E1]'
                        }`}
                      >
                        {selected ? '✓ ' : '+ '} {mod}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Time */}
              <div>
                <label className="font-semibold block text-[#334155] mb-1">Preferred Time Window</label>
                <select
                  value={formData.preferredTime}
                  onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-[#CBD5E1] focus:border-[#00A3B5] focus:outline-none bg-white"
                >
                  <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM IST/EST)</option>
                  <option value="Afternoon (1 PM - 5 PM)">Afternoon (1 PM - 5 PM IST/EST)</option>
                  <option value="Evening (5 PM - 8 PM)">Evening (5 PM - 8 PM IST/EST)</option>
                </select>
              </div>

            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#00A3B5] hover:bg-[#008A9B] text-white font-semibold text-sm py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-4"
            >
              {isSubmitting ? (
                <span>Submitting Request...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Confirm & Request Demo
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#10B981]/20 text-[#10B981] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-bold text-[#0B1B3D]">Demo Request Submitted</h3>
            
            <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-[#0B1B3D]">{formData.fullName}</strong>. Our clinical neuroradiology AI specialists will review your submission and reach out to <strong className="text-[#00A3B5]">{formData.workEmail}</strong> within 4 business hours.
            </p>

            <div className="p-4 bg-[#F4F7F9] rounded-2xl border border-[#E2E8F0] text-xs text-[#64748B] space-y-1">
              <p>Direct Clinical Support Line:</p>
              <a href="https://wa.me/919677688959" target="_blank" rel="noreferrer" className="text-[#00A3B5] font-bold flex items-center justify-center gap-1">
                <PhoneCall className="w-3.5 h-3.5 text-[#10B981]" />
                WhatsApp: +91 9677 688 959
              </a>
            </div>

            <button
              onClick={resetForm}
              className="px-6 py-2.5 bg-[#0B1B3D] text-white text-xs font-semibold rounded-xl hover:bg-[#11244D] cursor-pointer"
            >
              Close Window
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
