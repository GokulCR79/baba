/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { HeroStage, type NavSection } from './components/HeroStage';
import { PortalDrawer } from './components/PortalDrawer';
import { ContentSections } from './components/ContentSections';
import { audioSynth } from './utils/audioSynth';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [spotlightRadius, setSpotlightRadius] = useState(145);
  const [fullReveal, setFullReveal] = useState(false);
  const [particleDensity, setParticleDensity] = useState<'subtle' | 'standard' | 'dense'>(
    'standard',
  );

  // Keep active navigation capsule indicator synchronized with scroll position
  useEffect(() => {
    const sections: NavSection[] = ['home', 'about', 'services', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.35;
      let current: NavSection = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close portal drawer with Escape key
  useEffect(() => {
    if (!portalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPortalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [portalOpen]);

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    audioSynth.setEnabled(next);
    setSoundEnabled(next);
  };

  return (
    <main className="min-h-screen w-full bg-black text-white">
      <HeroStage
        activeSection={activeSection}
        onNavigate={handleNavigate}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenPortal={() => setPortalOpen(true)}
        spotlightRadius={spotlightRadius}
        fullReveal={fullReveal}
        onToggleFullReveal={() => setFullReveal((prev) => !prev)}
        particleDensity={particleDensity}
      />

      <ContentSections
        onNavigate={handleNavigate}
        onOpenPortal={() => setPortalOpen(true)}
      />

      <PortalDrawer
        open={portalOpen}
        onClose={() => setPortalOpen(false)}
        spotlightRadius={spotlightRadius}
        onChangeRadius={setSpotlightRadius}
        fullReveal={fullReveal}
        onToggleFullReveal={() => setFullReveal((prev) => !prev)}
        particleDensity={particleDensity}
        onChangeDensity={setParticleDensity}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onNavigate={handleNavigate}
      />
    </main>
  );
}
