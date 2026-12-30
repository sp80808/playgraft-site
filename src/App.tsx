/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SocialsRow } from './components/SocialsRow';
import { WorldSection } from './components/WorldSection';
import { GallerySection } from './components/GallerySection';
import { SystemsSection } from './components/SystemsSection';
import { CharactersSection } from './components/CharactersSection';
import { BetaFormSection } from './components/BetaFormSection';
import { CastingSection } from './components/CastingSection';
import { RadioSubmissionsSection } from './components/RadioSubmissionsSection';
import { DevlogSection } from './components/DevlogSection';
import { TimelineSection } from './components/TimelineSection';
import { FaqSection } from './components/FaqSection';
import { PressKitSection } from './components/PressKitSection';
import { Footer } from './components/Footer';
import { CaptureLightbox } from './components/CaptureLightbox';

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleOpenLightbox = useCallback((index: number, triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setLightboxIndex(index);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
    const trigger = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (trigger && typeof trigger.focus === 'function') {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#111214] text-[#EFECE6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#D98A1F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#111214]"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroSection onOpenCaptureLightbox={handleOpenLightbox} />
        <SocialsRow />
        <WorldSection />
        <GallerySection onOpenCaptureLightbox={handleOpenLightbox} />
        <SystemsSection />
        <CharactersSection />
        <BetaFormSection />
        <CastingSection />
        <RadioSubmissionsSection />
        <DevlogSection />
        <TimelineSection />
        <FaqSection />
        <PressKitSection />
      </main>

      <Footer />

      <CaptureLightbox
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={handleCloseLightbox}
      />
    </div>
  );
}
