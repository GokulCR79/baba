import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { AxionEmblem } from './AxionEmblem';
import { ParticleCanvas, type SpotlightCoords } from './ParticleCanvas';
import { audioSynth } from '../utils/audioSynth';
import heroPhoto from '../assets/hero-photo.jpg';

const BASE_HERO_URL = heroPhoto;
const HOVER_HERO_URL = heroPhoto;

export type NavSection = 'home' | 'about' | 'services' | 'contact';

interface HeroStageProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenPortal: () => void;
  spotlightRadius: number;
  fullReveal: boolean;
  onToggleFullReveal: () => void;
  particleDensity: 'subtle' | 'standard' | 'dense';
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export function HeroStage({
  activeSection,
  onNavigate,
  soundEnabled,
  onToggleSound,
  onOpenPortal,
  spotlightRadius,
  fullReveal,
  onToggleFullReveal,
  particleDensity,
}: HeroStageProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const maskLayerRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [baseError, setBaseError] = useState(false);
  const [maskError, setMaskError] = useState(false);

  // Refs synced with props so the 60FPS rAF loop never restarts unnecessarily
  const configRef = useRef({ spotlightRadius, fullReveal });
  configRef.current = { spotlightRadius, fullReveal };

  const spotlightCoordsRef = useRef<SpotlightCoords>({
    x: typeof window !== 'undefined' ? window.innerWidth * 0.65 : 900,
    y: typeof window !== 'undefined' ? window.innerHeight * 0.5 : 420,
    radius: spotlightRadius,
    hovered: false,
  });

  useEffect(() => {
    const heroEl = heroRef.current;
    const maskEl = maskLayerRef.current;
    const haloEl = haloRef.current;
    if (!heroEl || !maskEl || !haloEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const getBounds = () => heroEl.getBoundingClientRect();
    const initialBounds = getBounds();

    let targetX = initialBounds.width * 0.65;
    let targetY = initialBounds.height * 0.5;
    let currentX = targetX;
    let currentY = targetY;
    let currentRadius = configRef.current.spotlightRadius;
    let isHovered = false;
    let isPressed = false;
    let rafId = 0;

    const updateMaskDOM = () => {
      const { fullReveal: isFull } = configRef.current;
      const maskStyle = `radial-gradient(circle ${currentRadius.toFixed(1)}px at ${currentX.toFixed(1)}px ${currentY.toFixed(1)}px, black 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0.3) 70%, transparent 100%)`;
      maskEl.style.maskImage = maskStyle;
      maskEl.style.webkitMaskImage = maskStyle;

      const diameter = currentRadius * 2;
      haloEl.style.width = `${diameter.toFixed(1)}px`;
      haloEl.style.height = `${diameter.toFixed(1)}px`;
      haloEl.style.transform = `translate3d(${(currentX - currentRadius).toFixed(1)}px, ${(currentY - currentRadius).toFixed(1)}px, 0)`;
      haloEl.style.opacity = isFull ? '0' : isHovered ? '0.95' : '0.72';

      spotlightCoordsRef.current.x = currentX;
      spotlightCoordsRef.current.y = currentY;
      spotlightCoordsRef.current.radius = currentRadius;
      spotlightCoordsRef.current.hovered = isHovered;
    };

    const animate = () => {
      const bounds = getBounds();
      const { spotlightRadius: baseRadius, fullReveal: isFull } = configRef.current;

      // Adapt spotlight size subtly on narrow viewports
      const responsiveBase = bounds.width < 640 ? Math.min(baseRadius, 115) : baseRadius;
      const fullDiag = Math.hypot(bounds.width, bounds.height) * 1.15;
      const desiredRadius = isFull
        ? fullDiag
        : responsiveBase + (isPressed ? 60 : 0);

      const ease = isHovered ? 0.15 : 0.04;
      const radiusEase = isFull ? 0.08 : 0.12;

      if (!isHovered && !prefersReducedMotion) {
        const time = Date.now() * 0.0012;
        const centerX = bounds.width < 768 ? bounds.width * 0.56 : bounds.width * 0.65;
        targetX = centerX + Math.cos(time) * 50;
        targetY = bounds.height * 0.5 + Math.sin(time * 1.3) * 35;
      }

      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;
      currentRadius += (desiredRadius - currentRadius) * radiusEase;

      updateMaskDOM();
      rafId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = getBounds();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      isHovered = true;
    };

    const handleMouseLeave = () => {
      isHovered = false;
      isPressed = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Only boost spotlight when pressing directly on the hero backdrop (not interactive buttons)
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a, input, nav')) return;
      isPressed = true;
    };

    const handlePointerUp = () => {
      isPressed = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = getBounds();
        targetX = e.touches[0].clientX - rect.left;
        targetY = e.touches[0].clientY - rect.top;
        isHovered = true;
      }
    };

    const handleTouchEnd = () => {
      isHovered = false;
      isPressed = false;
    };

    heroEl.addEventListener('mousemove', handleMouseMove);
    heroEl.addEventListener('mouseleave', handleMouseLeave);
    heroEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    heroEl.addEventListener('touchmove', handleTouchMove, { passive: true });
    heroEl.addEventListener('touchend', handleTouchEnd, { passive: true });

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      heroEl.removeEventListener('mousemove', handleMouseMove);
      heroEl.removeEventListener('mouseleave', handleMouseLeave);
      heroEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      heroEl.removeEventListener('touchmove', handleTouchMove);
      heroEl.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  const handleNavClick = (section: NavSection) => {
    audioSynth.playClick();
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      aria-label="OUR JOURNEY Interactive Hero"
      className="relative flex h-screen min-h-[680px] w-full flex-col justify-between overflow-hidden bg-black select-none"
    >
      {/* Layer 1 & 2: Full-Bleed Dual-Layer Portrait Stage */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-black">
        {/* Styled fallback backdrop if assets fail */}
        {baseError && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(16,185,129,0.22),rgba(2,44,34,0.35)_38%,#000000_74%)]" />
        )}

        {/* Base Monochrome Portrait Image */}
        {!baseError && (
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-full md:right-[4%] md:w-[60%] lg:right-[6%] lg:w-[48%]"
            style={{
              maskImage:
                'linear-gradient(to right, transparent 0%, black 18%, black 86%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 18%, black 86%, transparent 100%)',
            }}
          >
            <img
              src={BASE_HERO_URL}
              alt="Portrait backdrop rendered on deep obsidian background"
              draggable={false}
              onError={() => setBaseError(true)}
              className="pointer-events-none h-full w-full object-cover object-[center_18%] opacity-75 grayscale contrast-125 brightness-[0.45] md:opacity-90"
            />
          </div>
        )}

        {/* Masked Full-Color Illuminated Portrait Layer (100% Pixel-to-Pixel Aligned) */}
        <div
          ref={maskLayerRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
        >
          {!maskError ? (
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-full md:right-[4%] md:w-[60%] lg:right-[6%] lg:w-[48%]"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 18%, black 86%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 18%, black 86%, transparent 100%)',
              }}
            >
              <img
                src={HOVER_HERO_URL}
                alt=""
                draggable={false}
                onError={() => setMaskError(true)}
                className="pointer-events-none h-full w-full object-cover object-[center_18%] saturate-110 contrast-105 brightness-105"
              />
            </div>
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_46%,rgba(0,255,157,0.55),rgba(16,185,129,0.2)_40%,transparent_75%)]" />
          )}
        </div>

        {/* Dynamic Spotlight Follower Halo Circle */}
        <div
          ref={haloRef}
          aria-hidden="true"
          className="spotlight-halo pointer-events-none absolute top-0 left-0 z-[3] rounded-full transition-opacity duration-300"
          style={{ width: 280, height: 280, opacity: 0.72 }}
        >
          <div className="absolute inset-3 rounded-full border border-[#00ff9d]/20" />
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(0,255,157,0.08)_0%,transparent_70%)]" />
        </div>
      </div>

      {/* Layer 3: Subtle Cyber Grid & Measured Left-Side Typography Scrim */}
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 z-[3] opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4] bg-gradient-to-r from-black/85 via-black/45 to-transparent md:from-black/80 md:via-black/30 md:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-36 bg-gradient-to-t from-black via-black/60 to-transparent"
      />

      {/* Layer 4: Floating Glowing Particles Canvas */}
      <ParticleCanvas spotlightRef={spotlightCoordsRef} density={particleDensity} />

      {/* Layer 5A: Top Header Navigation (z-30) */}
      <header className="pointer-events-none relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7 lg:px-12">
        {/* Brand Logo Lockup */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          onMouseEnter={() => audioSynth.playHover()}
          className="pointer-events-auto group flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/40 bg-black/80 text-[#00ff9d] shadow-[0_0_15px_rgba(0,255,157,0.2)] transition-all duration-200 group-hover:border-[#00ff9d] group-hover:shadow-[0_0_22px_rgba(0,255,157,0.4)]">
            <AxionEmblem className="h-5 w-5" />
          </span>
          <span className="font-syne whitespace-nowrap text-lg font-extrabold tracking-wider text-white sm:text-xl xl:text-2xl">
            OUR JOURNEY
          </span>
        </a>

        {/* Desktop Glass Navigation Capsule */}
        <nav
          aria-label="Primary Navigation"
          className="nav-capsule pointer-events-auto hidden items-center gap-1 rounded-full px-3 py-1.5 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                onMouseEnter={() => audioSynth.playHover()}
                className={`relative whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d] ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-300 hover:text-[#00ff9d]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-4 bottom-0.5 left-4 h-[2px] rounded-full bg-[#00ff9d] shadow-[0_0_8px_#00ff9d]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Sound Toggle + Explore Portal (Desktop) + Hamburger (Mobile) */}
        <div className="pointer-events-auto flex shrink-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onToggleSound}
            onMouseEnter={() => audioSynth.playHover()}
            aria-label={soundEnabled ? 'Mute sound synthesizer' : 'Enable sound synthesizer'}
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'Audio Active — Click to Mute' : 'Enable Cyber-Ancient Audio'}
            className={`glass-btn flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d] ${
              soundEnabled
                ? 'border-[#00ff9d]/70 text-[#00ff9d] shadow-[0_0_18px_rgba(0,255,157,0.3)]'
                : 'text-slate-200 hover:text-[#00ff9d]'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              audioSynth.playPortalChord();
              onOpenPortal();
            }}
            onMouseEnter={() => audioSynth.playHover()}
            className="hidden shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-brand-500 px-5 py-2.5 text-sm font-bold text-black shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all duration-200 hover:bg-brand-400 hover:shadow-[0_0_28px_rgba(0,255,157,0.55)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d] focus-visible:ring-offset-2 focus-visible:ring-offset-black lg:inline-flex"
          >
            Explore Portal
          </button>

          <button
            type="button"
            onClick={() => {
              audioSynth.playClick();
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="glass-btn flex h-10 w-10 items-center justify-center rounded-full text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Expanded Menu Drawer (z-40) */}
      <div
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-x-4 top-20 z-40 transition-all duration-200 lg:hidden ${
          mobileMenuOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-3 opacity-0'
        }`}
      >
        <div className="mobile-menu-drawer rounded-2xl p-5">
          <div className="grid grid-cols-2 gap-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border-[#00ff9d]/50 bg-emerald-950/60 text-[#00ff9d]'
                      : 'border-white/10 bg-black/50 text-slate-200 hover:border-emerald-500/30 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-emerald-500/15 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                audioSynth.playPortalChord();
                onOpenPortal();
              }}
              className="flex w-full items-center justify-center rounded-full bg-brand-500 px-5 py-3 text-sm font-bold text-black shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-colors hover:bg-brand-400"
            >
              Explore Portal
            </button>
            <button
              type="button"
              onClick={() => {
                audioSynth.playToggle(!fullReveal);
                onToggleFullReveal();
                setMobileMenuOpen(false);
              }}
              className="flex w-full items-center justify-center rounded-full border border-emerald-500/30 bg-black/60 px-5 py-2.5 font-mono text-xs font-medium text-[#00ff9d]"
            >
              {fullReveal ? 'Switch to Spotlight Mask' : 'Reveal Full Cyber Layer'}
            </button>
          </div>
        </div>
      </div>

      {/* Layer 5B: Main Hero Copy Block (z-20) */}
      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl space-y-6 py-8">
          {/* Badge Pill */}
          <div className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full border border-emerald-500/40 bg-black/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent shadow-[0_0_24px_rgba(0,255,157,0.12)]">
            <span
              aria-hidden="true"
              className="h-2 w-2 animate-pulse rounded-full bg-[#00ff9d] shadow-[0_0_8px_#00ff9d]"
            />
            <span>OUR JOURNEY</span>
          </div>

          {/* Giant Display Title */}
          <h1 className="font-syne text-4xl font-extrabold leading-[0.95] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] sm:text-6xl xl:text-7xl">
            OUR JOURNEY
          </h1>

          {/* Sub-headline */}
          <p className="max-w-xl text-lg font-light tracking-wide text-slate-200 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-2xl">
            Two ordinary people, one extraordinary story
          </p>

          {/* Dual Action Buttons */}
          <div className="pointer-events-auto flex flex-wrap items-center gap-3.5 pt-2 sm:gap-4">
            {/* Discover Button */}
            <button
              type="button"
              onClick={() => handleNavClick('about')}
              onMouseEnter={() => audioSynth.playHover()}
              className="glass-btn group inline-flex cursor-pointer items-center gap-4 whitespace-nowrap rounded-full py-2 pr-2 pl-6 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d]"
            >
              <span>Discover</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-all duration-200 group-hover:translate-x-1 group-hover:bg-brand-accent">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>

            {/* Connect Button */}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              onMouseEnter={() => audioSynth.playHover()}
              className="glass-btn group inline-flex cursor-pointer items-center gap-3.5 whitespace-nowrap rounded-full py-2 pr-6 pl-2.5 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/50 bg-emerald-950 text-brand-accent transition-all duration-200 group-hover:border-[#00ff9d] group-hover:shadow-[0_0_14px_rgba(0,255,157,0.4)]">
                <AxionEmblem className="h-4 w-4" />
              </span>
              <span>Connect</span>
            </button>
          </div>
        </div>
      </div>

      {/* Layer 5C: Footer Bar (z-20) */}
      <footer className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 pb-6 sm:px-8 sm:pb-8 lg:px-12">
        {/* Bottom Left: Social Links */}
        <div className="pointer-events-auto flex items-center gap-2.5 sm:gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            onMouseEnter={() => audioSynth.playHover()}
            aria-label="Connect with OUR JOURNEY on Facebook"
            className="glass-btn flex h-9 w-9 items-center justify-center rounded-full text-slate-300 hover:text-[#00ff9d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
              <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
            </svg>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            onMouseEnter={() => audioSynth.playHover()}
            aria-label="Connect with OUR JOURNEY on Instagram"
            className="glass-btn flex h-9 w-9 items-center justify-center rounded-full text-slate-300 hover:text-[#00ff9d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            onMouseEnter={() => audioSynth.playHover()}
            aria-label="Connect with OUR JOURNEY on X"
            className="glass-btn flex h-9 w-9 items-center justify-center rounded-full text-slate-300 hover:text-[#00ff9d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>

        {/* Bottom Center: Animated Mouse Wheel Scroll Indicator */}
        <button
          type="button"
          onClick={() => handleNavClick('about')}
          onMouseEnter={() => audioSynth.playHover()}
          aria-label="Scroll down to discover OUR JOURNEY"
          className="pointer-events-auto group flex cursor-pointer flex-col items-center gap-1.5 rounded-full p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d]"
        >
          <span className="flex h-[36px] w-[22px] justify-center rounded-full border border-white/30 bg-black/50 pt-1.5 backdrop-blur-sm transition-colors group-hover:border-[#00ff9d]/70">
            <span className="animate-scroll-wheel h-2 w-1 rounded-full bg-[#00ff9d] shadow-[0_0_8px_#00ff9d]" />
          </span>
        </button>

        {/* Bottom Right: Interactive Mask Status Pill */}
        <button
          type="button"
          onClick={() => {
            audioSynth.playToggle(!fullReveal);
            onToggleFullReveal();
          }}
          onMouseEnter={() => audioSynth.playHover()}
          title="Click to toggle between Spotlight Lens and Full Cyber Reveal"
          className="pointer-events-auto glass-btn flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-[11px] font-medium tracking-wider text-slate-200 hover:text-[#00ff9d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d]"
        >
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${
              fullReveal
                ? 'bg-[#00ff9d] shadow-[0_0_10px_#00ff9d]'
                : 'animate-pulse bg-emerald-400 shadow-[0_0_8px_#00ff9d]'
            }`}
          />
          <span>{fullReveal ? 'FULL REVEAL' : 'MASK ACTIVE'}</span>
        </button>
      </footer>
    </section>
  );
}
