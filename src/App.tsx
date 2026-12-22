import { useState } from 'react';
import { ChannelsSection } from './components/ChannelsSection';
import { CurriculumSection } from './components/CurriculumSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DetailModal } from './components/PolicyModal';
import { RiskWorksheetSection } from './components/RiskWorksheetSection';
import { StandardsSection } from './components/StandardsSection';
import { StudyInquirySection } from './components/StudyInquirySection';
import {
  CurriculumModule,
  POLICY_DOCUMENTS,
  PolicyKey,
} from './data/communityData';

export default function App() {
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [activeModule, setActiveModule] = useState<CurriculumModule | null>(null);

  function handleOpenPolicy(key: PolicyKey) {
    setActiveModule(null);
    setActivePolicy(key);
  }

  function handleSelectModule(mod: CurriculumModule) {
    setActivePolicy(null);
    setActiveModule(mod);
  }

  function handleCloseModal() {
    setActivePolicy(null);
    setActiveModule(null);
  }

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900">
      <Header />
      <main>
        <HeroSection onOpenPolicy={handleOpenPolicy} />
        <CurriculumSection onSelectModule={handleSelectModule} />
        <RiskWorksheetSection />
        <ChannelsSection />
        <StandardsSection />
        <StudyInquirySection onOpenPolicy={handleOpenPolicy} />
      </main>
      <Footer onOpenPolicy={handleOpenPolicy} />

      <DetailModal
        policy={activePolicy ? POLICY_DOCUMENTS[activePolicy] : null}
        moduleItem={activeModule}
        onClose={handleCloseModal}
      />
    </div>
  );
}
