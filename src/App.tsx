import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/hero/Hero';
import { ClinicalChallenge } from './components/challenge/ClinicalChallenge';
import { PlatformCapabilities } from './components/solution/PlatformCapabilities';
import { HarnessProtocol } from './components/protocol/HarnessProtocol';
import { DiagnosticSimulator } from './components/simulator/DiagnosticSimulator';
import { SecuritySection } from './components/security/SecuritySection';
import { AboutSection } from './components/about/AboutSection';
import { Footer } from './components/layout/Footer';
import { RequestDemoModal } from './components/contact/RequestDemoModal';

export const App: React.FC = () => {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1B3D]">
      <Navbar onOpenDemoModal={() => setIsDemoModalOpen(true)} />
      
      <main className="flex-1">
        <Hero onOpenDemoModal={() => setIsDemoModalOpen(true)} />
        <ClinicalChallenge />
        <PlatformCapabilities />
        <HarnessProtocol />
        <DiagnosticSimulator />
        <SecuritySection />
        <AboutSection onOpenDemoModal={() => setIsDemoModalOpen(true)} />
      </main>

      <Footer onOpenDemoModal={() => setIsDemoModalOpen(true)} />

      <RequestDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </div>
  );
};

export default App;
