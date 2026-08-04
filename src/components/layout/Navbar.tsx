import React, { useState, useEffect } from 'react';
import { Brain, Menu, X, Shield, ChevronRight, PhoneCall, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenDemoModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemoModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'glass-nav border-b border-[#E2E8F0] shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#0B1B3D] flex items-center justify-center text-[#00A3B5] group-hover:scale-105 transition-transform shadow-md">
              <Brain className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-[#0B1B3D] flex items-center gap-1.5">
                Neuro<span className="text-[#00A3B5]">CLARITY</span>
                <span className="text-xs bg-[#00A3B5]/10 text-[#00A3B5] font-semibold px-2 py-0.5 rounded-full border border-[#00A3B5]/20">
                  .AI
                </span>
              </span>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#64748B] -mt-1">
                Clinical Intelligence
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#334155]">
            <a href="#product" className="hover:text-[#00A3B5] transition-colors py-1">
              Platform & Features
            </a>
            <a href="#protocol" className="hover:text-[#00A3B5] transition-colors py-1 flex items-center gap-1">
              HARNESS Protocol
              <span className="text-[10px] bg-[#10B981]/10 text-[#10B981] font-bold px-1.5 py-0.2 rounded border border-[#10B981]/20">ILAE</span>
            </a>
            <a href="#simulator" className="hover:text-[#00A3B5] transition-colors py-1 flex items-center gap-1">
              Diagnostic Simulator
              <Sparkles className="w-3.5 h-3.5 text-[#00A3B5]" />
            </a>
            <a href="#security" className="hover:text-[#00A3B5] transition-colors py-1 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-[#10B981]" />
              HIPAA & Security
            </a>
            <a href="#about" className="hover:text-[#00A3B5] transition-colors py-1">
              About Us
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://wa.me/919677688959"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#00A3B5] px-3 py-2 rounded-lg hover:bg-[#F4F7F9] transition-all"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#10B981]" />
              +91 9677 688 959
            </a>

            <button
              onClick={onOpenDemoModal}
              className="bg-[#00A3B5] hover:bg-[#008A9B] text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition-all flex items-center gap-2 group cursor-pointer"
            >
              Request a Demo
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onOpenDemoModal}
              className="bg-[#00A3B5] text-white text-xs font-semibold px-3 py-1.5 rounded-lg"
            >
              Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#0B1B3D] hover:bg-[#F4F7F9] rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E2E8F0] px-4 pt-3 pb-6 space-y-3 shadow-xl">
          <a
            href="#product"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#0B1B3D] hover:bg-[#F4F7F9]"
          >
            Platform & Features
          </a>
          <a
            href="#protocol"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#0B1B3D] hover:bg-[#F4F7F9]"
          >
            HARNESS Protocol
          </a>
          <a
            href="#simulator"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#0B1B3D] hover:bg-[#F4F7F9]"
          >
            Diagnostic Simulator
          </a>
          <a
            href="#security"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#0B1B3D] hover:bg-[#F4F7F9]"
          >
            HIPAA & Security
          </a>
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-[#0B1B3D] hover:bg-[#F4F7F9]"
          >
            About Us
          </a>

          <div className="pt-3 border-t border-[#E2E8F0] space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemoModal();
              }}
              className="w-full bg-[#00A3B5] text-white text-center font-semibold py-3 rounded-xl shadow-sm"
            >
              Request a Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
