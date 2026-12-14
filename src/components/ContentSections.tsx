import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { AxionEmblem } from './AxionEmblem';
import { audioSynth } from '../utils/audioSynth';
import type { NavSection } from './HeroStage';

interface ContentSectionsProps {
  onNavigate: (section: NavSection) => void;
  onOpenPortal: () => void;
}

interface Capability {
  number: string;
  title: string;
  summary: string;
  detail: string;
  metric: string;
  metricLabel: string;
  span: 'wide' | 'narrow';
}

const CAPABILITIES: Capability[] = [
  {
    number: '01.',
    title: 'Spatial Interface Engineering',
    summary:
      'Hardware-accelerated web architectures, shader-driven visual stages, and 60FPS interactive surfaces crafted for flagship product launches.',
    detail:
      'Every frame is budgeted around GPU compositor layers, sub-millisecond input tracking, and responsive layout fidelity from mobile touch screens to 4K studio monitors.',
    metric: '60 FPS',
    metricLabel: 'Sustained frame pacing on interactive stages',
    span: 'wide',
  },
  {
    number: '02.',
    title: 'Adaptive Intelligence Systems',
    summary:
      'Deterministic reasoning layers and domain-tuned inference pipelines designed for enterprise reliability.',
    detail:
      'Structured evaluation loops, transparent audit trails, and low-latency edge orchestration built to operate under strict governance.',
    metric: '18 ms',
    metricLabel: 'Median edge routing overhead across regions',
    span: 'narrow',
  },
  {
    number: '03.',
    title: 'Acoustic & Sensory Identity',
    summary:
      'Procedural Web Audio soundscapes and micro-interaction acoustics that give digital environments tactile physical weight.',
    detail:
      'Synthesized directly in the browser with zero heavy media payloads, pairing harmonic drones with responsive gesture chimes.',
    metric: '0 KB',
    metricLabel: 'External audio files required for synthesis',
    span: 'narrow',
  },
  {
    number: '04.',
    title: 'Resilient Platform Infrastructure',
    summary:
      'Zero-downtime global deployments, cryptographic verification primitives, and modular design systems built to outlast hype cycles.',
    detail:
      'Engineered with classical structural discipline: clean abstractions, verifiable uptime guarantees, and transparent operational telemetry.',
    metric: '99.98%',
    metricLabel: 'Measured availability over trailing 12 months',
    span: 'wide',
  },
];

const SCOPES = ['Flagship Experience', 'Intelligence Platform', 'Design System', 'Advisory'] as const;

export function ContentSections({ onNavigate, onOpenPortal }: ContentSectionsProps) {
  const [selectedCapability, setSelectedCapability] = useState<string>('01.');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState<(typeof SCOPES)[number]>('Flagship Experience');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setError('Please share a brief overview of your project (at least 10 characters).');
      return;
    }

    setError('');
    setSubmitted(true);
    audioSynth.playPortalChord();
  };

  return (
    <div className="relative bg-black text-white">
      {/* Section 1: About / Philosophy */}
      <section
        id="about"
        className="mx-auto max-w-[1440px] border-t border-emerald-500/15 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-accent uppercase">
              Philosophy
            </p>
            <h2 className="font-syne text-3xl font-bold leading-tight tracking-tight text-white [text-wrap:balance] sm:text-5xl">
              Classical proportion meets cybernetic precision.
            </h2>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              OUR JOURNEY builds digital systems anchored in permanence. Just as classical architecture
              relies on exact geometric harmony, modern software demands disciplined engineering,
              tactile responsiveness, and unmistakable clarity under pressure.
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-emerald-500/15 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-syne text-3xl font-extrabold tabular-nums text-[#00ff9d]">
                  140+
                </p>
                <p className="mt-1.5 text-sm text-slate-400">
                  Interactive systems deployed for research and enterprise teams
                </p>
              </div>
              <div>
                <p className="font-syne text-3xl font-extrabold tabular-nums text-white">
                  &lt;16ms
                </p>
                <p className="mt-1.5 text-sm text-slate-400">
                  Target frame budget across spatial web surfaces
                </p>
              </div>
              <div>
                <p className="font-syne text-3xl font-extrabold tabular-nums text-white">
                  12 yrs
                </p>
                <p className="mt-1.5 text-sm text-slate-400">
                  Combined craft in computational design and systems engineering
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Services / Asymmetric Bento Capabilities */}
      <section
        id="services"
        className="mx-auto max-w-[1440px] border-t border-emerald-500/15 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
      >
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-accent uppercase">
              Capabilities
            </p>
            <h2 className="font-syne text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
              Engineered for high-stakes clarity.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              audioSynth.playPortalChord();
              onOpenPortal();
            }}
            className="glass-btn inline-flex w-fit cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium text-[#00ff9d]"
          >
            <span>Open Optical Portal</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CAPABILITIES.map((cap) => {
            const isSelected = selectedCapability === cap.number;
            return (
              <button
                key={cap.number}
                type="button"
                onClick={() => {
                  audioSynth.playClick();
                  setSelectedCapability(cap.number);
                }}
                onMouseEnter={() => audioSynth.playHover()}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-7 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff9d] ${
                  cap.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
                } ${
                  isSelected
                    ? 'border-[#00ff9d]/50 bg-[#04120c] shadow-[0_0_32px_rgba(0,255,157,0.08)]'
                    : 'border-white/10 bg-[#060908] hover:border-emerald-500/35'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-syne text-xl font-bold text-white sm:text-2xl">
                      <span className="mr-2 font-mono text-sm text-[#00ff9d]">{cap.number}</span>
                      {cap.title}
                    </h3>
                  </div>
                  <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    {cap.summary}
                  </p>
                  {isSelected && (
                    <p className="border-t border-emerald-500/15 pt-4 text-sm leading-relaxed text-slate-400">
                      {cap.detail}
                    </p>
                  )}
                </div>

                <div className="mt-8 flex items-baseline justify-between border-t border-white/10 pt-5">
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#00ff9d]">
                    {cap.metric}
                  </span>
                  <span className="text-right text-xs text-slate-400">{cap.metricLabel}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 3: Contact / Lead Capture */}
      <section
        id="contact"
        className="mx-auto max-w-[1440px] border-t border-emerald-500/15 px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-5 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-accent uppercase">
              Connect
            </p>
            <h2 className="font-syne text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl">
              Commission your next architecture.
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              Share your objectives and timeline. Our engineering partners respond within one
              business day with a concrete technical scope.
            </p>
            <div className="space-y-2 border-t border-emerald-500/15 pt-6 text-sm text-slate-400">
              <p>Direct Studio Desk · studio@axion-systems.io</p>
              <p>Zurich · San Francisco · Tokyo</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-[#00ff9d]/40 bg-[#04120c] p-8 sm:p-10">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#00ff9d]" />
                  <div className="space-y-3">
                    <h3 className="font-syne text-2xl font-bold text-white">
                      Inquiry received, {name.trim()}.
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-300">
                      We logged your <span className="text-white">{scope}</span> brief and will
                      follow up at <span className="text-[#00ff9d]">{email.trim()}</span> shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        audioSynth.playClick();
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="glass-btn mt-2 inline-flex cursor-pointer items-center rounded-full px-5 py-2 text-xs font-semibold text-white"
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 rounded-2xl border border-white/10 bg-[#060908] p-6 sm:p-9"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Elena Rostova"
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-[#00ff9d] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena@company.com"
                      className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-[#00ff9d] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-medium text-slate-300">Project Scope</span>
                  <div className="flex flex-wrap gap-2">
                    {SCOPES.map((item) => {
                      const active = scope === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            audioSynth.playClick();
                            setScope(item);
                          }}
                          className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[#00ff9d] bg-emerald-950/80 text-[#00ff9d]'
                              : 'border-white/15 bg-black text-slate-300 hover:border-emerald-500/40 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                    Project Overview
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the experience or platform you want to build..."
                    className="w-full resize-none rounded-xl border border-white/15 bg-black px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-[#00ff9d] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-400">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-500">Protected by strict mutual NDA upon request.</p>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-black shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-all hover:bg-brand-400 hover:shadow-[0_0_26px_rgba(0,255,157,0.5)]"
                  >
                    Submit Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Quiet Site Footer */}
      <footer className="border-t border-emerald-500/15 bg-black">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/35 bg-black text-[#00ff9d]">
              <AxionEmblem className="h-4 w-4" />
            </span>
            <span className="font-syne text-lg font-extrabold tracking-wider text-white">
              OUR JOURNEY
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer transition-colors hover:text-[#00ff9d]"
            >
              Back to Top
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="cursor-pointer transition-colors hover:text-[#00ff9d]"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="cursor-pointer transition-colors hover:text-[#00ff9d]"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="cursor-pointer transition-colors hover:text-[#00ff9d]"
            >
              Contact
            </button>
          </div>

          <p className="text-xs text-slate-500">© {new Date().getFullYear()} OUR JOURNEY.</p>
        </div>
      </footer>
    </div>
  );
}
