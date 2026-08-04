import React from 'react';
import { ShieldCheck, Lock, Key, Server, CheckCircle2 } from 'lucide-react';

export const SecuritySection: React.FC = () => {
  return (
    <section id="security" className="py-24 bg-[#0B1B3D] text-white relative overflow-hidden">
      
      {/* Background Accent Mesh */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00A3B5]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#10B981]/10 border border-[#10B981]/30 px-3.5 py-1 rounded-full text-xs font-bold text-[#10B981]">
            <ShieldCheck className="w-3.5 h-3.5" />
            ENTERPRISE COMPLIANCE & PRIVACY
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Your Medical Data Security Is Our Absolute Priority.
          </h2>

          <p className="text-base sm:text-lg text-[#CBD5E1] font-normal leading-relaxed">
            NeuroCLARITY is architected from the ground up to meet stringent global B2B healthcare procurement and patient privacy standards.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          
          {/* Pillar 1 */}
          <div className="bg-[#11244D] p-8 rounded-2xl border border-[#1E3A75] hover:border-[#00A3B5] transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#00A3B5]/10 text-[#00A3B5] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Lock className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold text-[#10B981] uppercase block">01. ENCRYPTION</span>
            <h3 className="text-xl font-bold text-white">256-Bit E2E Encryption</h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              All neuroimaging DICOM files and neuro-signals are encrypted at rest (AES-256) and in transit using TLS 1.3 protocols.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-[#11244D] p-8 rounded-2xl border border-[#1E3A75] hover:border-[#10B981] transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 text-[#10B981] flex items-center justify-center group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold text-[#10B981] uppercase block">02. PRIVACY</span>
            <h3 className="text-xl font-bold text-white">HIPAA-Ready Architecture</h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Full Business Associate Agreement (BAA) readiness with zero patient health information (PHI) retention options.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-[#11244D] p-8 rounded-2xl border border-[#1E3A75] hover:border-[#00A3B5] transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#00A3B5]/10 text-[#00A3B5] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Key className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold text-[#10B981] uppercase block">03. ACCESS CONTROL</span>
            <h3 className="text-xl font-bold text-white">Role-Based RBAC & Audit</h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Granular permission levels for neuroradiologists, surgeons, and technologist teams with immutable audit logs.
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="bg-[#11244D] p-8 rounded-2xl border border-[#1E3A75] hover:border-[#00A3B5] transition-all space-y-4 group">
            <div className="w-12 h-12 rounded-xl bg-[#00A3B5]/10 text-[#00A3B5] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Server className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono font-bold text-[#10B981] uppercase block">04. INFRASTRUCTURE</span>
            <h3 className="text-xl font-bold text-white">Certified Cloud Hosting</h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Deploys seamlessly on SOC 2 Type II and ISO 27001 certified cloud or isolated hospital on-premise servers.
            </p>
          </div>

        </div>

        {/* Safety Green Trust Badges Bar */}
        <div className="pt-8 border-t border-[#1E3A75] flex flex-wrap items-center justify-between gap-6 text-center">
          <div className="flex items-center gap-2 text-xs font-mono text-[#10B981]">
            <CheckCircle2 className="w-4 h-4" />
            <span>256-BIT ENCRYPTED</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#10B981]">
            <CheckCircle2 className="w-4 h-4" />
            <span>HIPAA COMPLIANT</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#10B981]">
            <CheckCircle2 className="w-4 h-4" />
            <span>SOC 2 TYPE II CERTIFIED</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#10B981]">
            <CheckCircle2 className="w-4 h-4" />
            <span>ISO 27001 COMPLIANT</span>
          </div>
        </div>

      </div>
    </section>
  );
};
