import React from 'react';
import { Brain, PhoneCall, Mail, MapPin, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenDemoModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDemoModal }) => {
  return (
    <footer className="bg-[#0B1B3D] text-white border-t border-[#1E3A75] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#11244D] flex items-center justify-center text-[#00A3B5]">
                <Brain className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Neuro<span className="text-[#00A3B5]">CLARITY</span>.AI
              </span>
            </div>

            <p className="text-xs text-[#94A3B8] leading-relaxed max-w-sm">
              Delivering AI-powered clinical intelligence from multi-modal neuroimaging and neuro-signals (MRI, PET, SPECT, EEG) with 99.8% precision for confident epilepsy surgery planning.
            </p>

            <div className="pt-2 space-y-2 text-xs text-[#CBD5E1]">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#00A3B5]" />
                <a href="mailto:admin@neuroclarity.ai" className="hover:text-[#00A3B5]">
                  admin@neuroclarity.ai
                </a>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-[#10B981]" />
                <a href="https://wa.me/919677688959" target="_blank" rel="noreferrer" className="hover:text-[#10B981]">
                  +91 9677 688 959 (WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#00A3B5]" />
                <span>Bangalore & Chennai — India</span>
              </div>
            </div>
          </div>

          {/* Column 2: Platform Links */}
          <div className="space-y-3 text-xs">
            <span className="font-mono font-bold text-[#00A3B5] uppercase tracking-wider block">
              PLATFORM
            </span>
            <ul className="space-y-2 text-[#94A3B8]">
              <li><a href="#product" className="hover:text-white transition-colors">Multimodal Synthesis</a></li>
              <li><a href="#product" className="hover:text-white transition-colors">AI Lesion Detection</a></li>
              <li><a href="#simulator" className="hover:text-white transition-colors">Diagnostic Simulator</a></li>
              <li><a href="#simulator" className="hover:text-white transition-colors">Clinician Report PDF</a></li>
            </ul>
          </div>

          {/* Column 3: Clinical Protocol */}
          <div className="space-y-3 text-xs">
            <span className="font-mono font-bold text-[#00A3B5] uppercase tracking-wider block">
              ACQUISITION PROTOCOL
            </span>
            <ul className="space-y-2 text-[#94A3B8]">
              <li><a href="#protocol" className="hover:text-white transition-colors">ILAE HARNESS Guidelines</a></li>
              <li><a href="#protocol" className="hover:text-white transition-colors">3D T1 Isotropic Sequence</a></li>
              <li><a href="#protocol" className="hover:text-white transition-colors">3D FLAIR Hyperintensity</a></li>
              <li><a href="#protocol" className="hover:text-white transition-colors">2D Coronal T2 High-Res</a></li>
            </ul>
          </div>

          {/* Column 4: Compliance & Legal */}
          <div className="space-y-3 text-xs">
            <span className="font-mono font-bold text-[#10B981] uppercase tracking-wider block">
              SECURITY & LEGAL
            </span>
            <ul className="space-y-2 text-[#94A3B8]">
              <li><a href="#security" className="hover:text-white transition-colors">HIPAA Compliance</a></li>
              <li><a href="#security" className="hover:text-white transition-colors">256-Bit Encryption</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-[#1E3A75] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>© 2026 NeuroCLARITY India Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-2 text-[#10B981] font-mono">
            <ShieldCheck className="w-4 h-4" />
            <span>256-BIT ENCRYPTED & HIPAA-READY PLATFORM</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
