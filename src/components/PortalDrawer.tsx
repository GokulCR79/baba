import { SlidersHorizontal, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { AxionEmblem } from './AxionEmblem';
import { audioSynth } from '../utils/audioSynth';
import type { NavSection } from './HeroStage';

interface PortalDrawerProps {
  open: boolean;
  onClose: () => void;
  spotlightRadius: number;
  onChangeRadius: (radius: number) => void;
  fullReveal: boolean;
  onToggleFullReveal: () => void;
  particleDensity: 'subtle' | 'standard' | 'dense';
  onChangeDensity: (density: 'subtle' | 'standard' | 'dense') => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onNavigate: (section: NavSection) => void;
}

const DENSITIES: { id: 'subtle' | 'standard' | 'dense'; label: string }[] = [
  { id: 'subtle', label: 'Subtle' },
  { id: 'standard', label: 'Standard' },
  { id: 'dense', label: 'Dense' },
];

export function PortalDrawer({
  open,
  onClose,
  spotlightRadius,
  onChangeRadius,
  fullReveal,
  onToggleFullReveal,
  particleDensity,
  onChangeDensity,
  soundEnabled,
  onToggleSound,
  onNavigate,
}: PortalDrawerProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="OUR JOURNEY Optical & Audio Portal"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop Scrim */}
      <button
        type="button"
        aria-label="Close portal overlay"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      />

      {/* Right Glass Panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-emerald-500/25 bg-[#040b08]/95 p-6 shadow-[0_0_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:p-8">
        <div className="space-y-8 overflow-y-auto pr-1">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-emerald-500/15 pb-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/40 bg-black text-[#00ff9d]">
                <AxionEmblem className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-syne text-lg font-bold tracking-wide text-white">
                  OUR JOURNEY Portal
                </h2>
                <p className="text-xs text-slate-400">Optical mask &amp; acoustic calibration</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                audioSynth.playClick();
                onClose();
              }}
              aria-label="Close Portal"
              className="glass-btn flex h-9 w-9 items-center justify-center rounded-full text-slate-300 hover:text-[#00ff9d]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Spotlight Radius Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label
                htmlFor="spotlight-radius-range"
                className="flex items-center gap-2 text-sm font-medium text-slate-200"
              >
                <SlidersHorizontal className="h-4 w-4 text-[#00ff9d]" />
                <span>Spotlight Aperture</span>
              </label>
              <span className="font-mono text-xs tabular-nums text-[#00ff9d]">
                {spotlightRadius}px
              </span>
            </div>
            <input
              id="spotlight-radius-range"
              type="range"
              min={90}
              max={260}
              step={5}
              value={spotlightRadius}
              onChange={(e) => onChangeRadius(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-emerald-950 accent-[#00ff9d]"
            />
            <p className="text-xs leading-relaxed text-slate-400">
              Adjusts the multi-stop feathered radial mask revealing the illuminated cyber layer.
              Press and hold anywhere on the hero canvas for a temporary aperture surge.
            </p>
          </div>

          {/* Reveal Mode Toggle */}
          <div className="space-y-3 border-t border-emerald-500/15 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-200">Cyber Layer Visibility</p>
                <p className="text-xs text-slate-400">
                  Switch between cursor spotlight and full illumination
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  audioSynth.playToggle(!fullReveal);
                  onToggleFullReveal();
                }}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                  fullReveal
                    ? 'border-[#00ff9d] bg-[#00ff9d]/15 text-[#00ff9d]'
                    : 'border-white/15 bg-black/60 text-slate-300 hover:border-emerald-500/40'
                }`}
              >
                {fullReveal ? 'Full Reveal' : 'Spotlight Mask'}
              </button>
            </div>
          </div>

          {/* Particle Density Segmented Control */}
          <div className="space-y-3 border-t border-emerald-500/15 pt-6">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <Sparkles className="h-4 w-4 text-[#00ff9d]" />
              <span>Ambient Particle Field</span>
            </div>
            <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-black/60 p-1">
              {DENSITIES.map((d) => {
                const selected = particleDensity === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      audioSynth.playClick();
                      onChangeDensity(d.id);
                    }}
                    className={`cursor-pointer rounded-lg py-2 text-xs font-semibold transition-colors ${
                      selected
                        ? 'bg-emerald-950/90 text-[#00ff9d] shadow-[inset_0_0_0_1px_rgba(0,255,157,0.35)]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {d.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sound Synthesizer Control */}
          <div className="space-y-3 border-t border-emerald-500/15 pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-[#00ff9d]" />
                ) : (
                  <VolumeX className="h-4 w-4 text-slate-400" />
                )}
                <div>
                  <p className="text-sm font-medium text-slate-200">Harmonic Synthesizer</p>
                  <p className="text-xs text-slate-400">Ambient 55Hz drone &amp; tactile tones</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleSound}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-all ${
                  soundEnabled
                    ? 'border-[#00ff9d] bg-[#00ff9d]/15 text-[#00ff9d]'
                    : 'border-white/15 bg-black/60 text-slate-300 hover:border-emerald-500/40'
                }`}
              >
                {soundEnabled ? 'Enabled' : 'Muted'}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Direct Action */}
        <div className="mt-6 border-t border-emerald-500/15 pt-5">
          <button
            type="button"
            onClick={() => {
              audioSynth.playClick();
              onClose();
              onNavigate('contact');
            }}
            className="w-full cursor-pointer rounded-full bg-brand-500 px-5 py-3 text-sm font-bold text-black shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-colors hover:bg-brand-400"
          >
            Start a Project Inquiry
          </button>
        </div>
      </div>
    </div>
  );
}
