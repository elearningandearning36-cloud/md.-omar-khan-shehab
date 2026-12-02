import { useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { ProfileSection } from './components/ProfileSection';
import { ContactSection } from './components/ContactSection';
import { CvLightboxModal } from './components/CvLightboxModal';
import { Footer } from './components/Footer';
import type { InquiryTopic } from './data/cvData';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [preselectedTopic, setPreselectedTopic] = useState<InquiryTopic | undefined>(
    undefined
  );
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const handleInquireTopic = (topic: InquiryTopic) => {
    setPreselectedTopic(topic);
    scrollToContact();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0D14] text-[#F8FAFC]">
      <Navbar onContactClick={scrollToContact} />

      <main className="flex-1">
        <HeroSection
          onContactClick={scrollToContact}
          onOpenCvModal={() => setCvModalOpen(true)}
        />
        <SkillsSection onInquireTopic={handleInquireTopic} />
        <EducationSection />
        <ProfileSection />
        <ContactSection
          preselectedTopic={preselectedTopic}
          nameInputRef={nameInputRef}
        />
      </main>

      <Footer />

      <CvLightboxModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />
    </div>
  );
}
