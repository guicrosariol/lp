import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
      Pause,
  Power,
  Scissors,
      Volume2,
  VolumeX,
  X,
} from 'lucide-react';

const HIGHLIGHTS = [
  {
    short: 'Sem pausas',
    label: 'Pausas e erros cortados automaticamente',
    offLabel: 'Silêncios longos e gagueiras mantidos',
  },
  {
    short: 'Legendas',
    label: 'Legenda viral sincronizada no ritmo da fala',
    offLabel: 'Legenda genérica sem destaque visual',
  },
  {
    short: 'Motion + SFX',
    label: 'Animações, cards e capa com a cara da sua marca',
    offLabel: 'Vídeo cru sem ritmo nem identidade visual',
  },
];

const KINETIC_WORDS = ['A PALAVRA', 'FORTE', 'SALTA NA TELA.'];

const RAW_WAVE = [28, 34, 8, 6, 6, 8, 22, 30, 10, 6, 6, 26, 18, 6, 8, 24];
const EDITED_WAVE = [58, 92, 74, 98, 66, 88, 95, 72, 90, 64, 96, 80, 92, 70, 86, 62];

export function SkillsMechanism() {
  const [enabled, setEnabled] = useState(true);
  const [beatIdx, setBeatIdx] = useState(2);

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBeatIdx(2);
      return;
    }

    const id = window.setInterval(() => {
      setBeatIdx((prev) => (prev + 1) % KINETIC_WORDS.length);
    }, 1150);

    return () => window.clearInterval(id);
  }, [enabled]);

  return (
    <section
      id="comparativo"
      className="h-[calc(100svh-67px)] min-h-[600px] lg:h-auto lg:min-h-0 flex flex-col justify-center py-4 sm:py-6 lg:py-24"
    >
      <div className="wrap w-full flex-1 flex flex-col justify-between gap-3 sm:gap-4 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:grid-rows-[auto_auto] lg:gap-x-14 lg:gap-y-7 lg:items-center">
        {/* Top (Mobile) / Left-Top (Desktop): Heading + Tactile Segmented Switch */}
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <h2 className="font-display text-[40px] sm:text-[56px] lg:text-[76px] text-ink">
            Ligue o Seu Editor.{' '}
            <span className="inline-block pencil-underline">Veja a diferença.</span>
          </h2>
          <p className="mt-1.5 sm:mt-3 text-[13.5px] sm:text-base lg:text-lg leading-snug text-ink-soft max-w-[48ch]">
            Alterne o mesmo vídeo gravado no celular — bruto vs. editado pelo Seu Editor.
          </p>

          {/* Tactile Segmented Control */}
          <div className="mt-3 sm:mt-5 lg:mt-7">
            <div
              role="group"
              aria-label="Alternar comparação com e sem Seu Editor"
              className="grid grid-cols-2 p-1 rounded-[6px] bg-ink/[0.06] w-full sm:max-w-[390px]"
            >
              <button
                type="button"
                aria-pressed={!enabled}
                onClick={() => setEnabled(false)}
                className={`flex items-center justify-center gap-2 rounded-[4px] py-2.5 sm:py-3 px-3 text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                  !enabled
                    ? 'bg-ink text-paper'
                    : 'bg-transparent text-ink-soft hover:text-ink'
                }`}
              >
                <VolumeX className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                <span>SEM EDIÇÃO</span>
              </button>

              <button
                type="button"
                aria-pressed={enabled}
                onClick={() => setEnabled(true)}
                className={`flex items-center justify-center gap-2 rounded-[4px] py-2.5 sm:py-3 px-3 text-xs sm:text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                  enabled
                    ? 'bg-pencil text-white'
                    : 'bg-transparent text-ink-soft hover:text-ink'
                }`}
              >
                <Power className="w-4 h-4 shrink-0" strokeWidth={2.75} />
                <span>SEU EDITOR ON</span>
              </button>
            </div>
          </div>
        </div>

        {/* Middle (Mobile — fills viewport!) / Right Column (Desktop — 9:16 Phone) */}
        <div className="flex-1 flex flex-col justify-center lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:items-end">
          <div
            onClick={() => setEnabled((v) => !v)}
            role="button"
            tabIndex={0}
            aria-label={
              enabled
                ? 'Prévia com Seu Editor ligado. Clique para ver sem edição.'
                : 'Prévia sem edição. Clique para ligar o Seu Editor.'
            }
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setEnabled((v) => !v);
              }
            }}
            className={`relative w-full flex-1 min-h-[295px] sm:min-h-[360px] lg:flex-none lg:max-w-[332px] lg:aspect-[9/16] rounded-[6px] overflow-hidden shadow-[0_28px_56px_-30px_rgb(22_19_15/0.6)] p-3.5 sm:p-4 lg:p-5 flex flex-col justify-between transition-all duration-300 cursor-pointer select-none ${
              enabled
                ? 'bg-film text-white'
                : 'bg-[#2a2620] text-white'
            }`}
          >
            {/* Ambient Studio Backdrop */}
            {enabled ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(211,40,28,0.16),transparent_60%)]"
              />
            ) : (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.05),transparent_65%)]"
              />
            )}

            {/* Subtle Viewfinder Corners when RAW */}
            {!enabled && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-3 opacity-25">
                <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2 border-white" />
                <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2 border-white" />
                <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-2 border-l-2 border-white" />
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-2 border-r-2 border-white" />
              </div>
            )}

            {/* Top HUD */}
            <div className="relative z-10 flex items-center justify-between gap-2 text-[11px] font-bold">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-colors ${
                  enabled
                    ? 'bg-pencil text-white border-transparent'
                    : 'bg-white/10 text-white/70 border-white/10'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    enabled ? 'bg-ink animate-pulse' : 'bg-pencil'
                  }`}
                />
                {enabled ? 'COM SEU EDITOR' : 'VÍDEO BRUTO'}
              </span>

              <span
                className={`tabular inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-bold ${
                  enabled
                    ? 'bg-white/10 text-pencil-light'
                    : 'bg-black/35 text-white/55'
                }`}
              >
                {enabled ? '0:14 · -42% tempo' : '0:24 · 4 pausas'}
              </span>
            </div>

            {/* Subtle Reels Side Metrics Rail */}
            {/* Center Stage: Live Video Content */}
            <div className="relative z-10 my-auto min-h-[210px] py-3 px-1 flex flex-col items-center justify-center text-center gap-3 sm:gap-4">
              {enabled ? (
                <>
                  {/* Floating Motion Proof Card */}
                  <div className="relative w-full max-w-[235px] rounded-[3px] bg-paper text-ink px-3.5 py-2.5 -rotate-1 transition-transform">
                    <div className="flex items-center justify-between text-[9.5px] font-bold uppercase tracking-wider opacity-80">
                      <span className="inline-flex items-center gap-1">
                        Motion na fala
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-ink text-pencil-light text-[8.5px]">
                        SFX · POP
                      </span>
                    </div>
                    <div className="tabular font-display text-[26px] sm:text-[30px] leading-none mt-1">
                      4 PAUSAS FORA
                    </div>
                  </div>

                  {/* Kinetic Word-by-Word Captions */}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {KINETIC_WORDS.slice(0, 2).map((word, idx) => {
                        const active = beatIdx === idx;
                        return (
                          <span
                            key={word}
                            className={`font-display text-[22px] sm:text-[26px] leading-none px-1.5 py-0.5 rounded transition-all duration-200 ${
                              active
                                ? 'bg-pencil text-white -rotate-2 scale-105'
                                : 'text-white'
                            }`}
                          >
                            {word}
                          </span>
                        );
                      })}
                    </div>
                    <div>
                      <span
                        className={`inline-block font-display text-[22px] sm:text-[26px] leading-none px-2.5 py-1 rounded transition-all duration-200 ${
                          beatIdx === 2
                            ? 'bg-pencil text-white -rotate-2 scale-105'
                            : 'bg-white/10 text-white'
                        }`}
                      >
                        {KINETIC_WORDS[2]}
                      </span>
                    </div>
                  </div>

                  {/* Active Punchy Waveform */}
                  <div className="flex items-end justify-center gap-1 h-6 w-full max-w-[200px]">
                    {EDITED_WAVE.map((h, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-full bg-white/70 animate-wave"
                        style={{ height: `${h}%`, animationDelay: `${i * 65}ms` }}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <>
                  {/* Raw Dead-Air Warning */}
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-pencil/60 bg-pencil/10 px-3 py-1.5 text-[11px] font-mono text-pencil-light">
                    <Pause className="w-3 h-3" strokeWidth={2.5} />
                    <span>4,2s de silêncio mantido</span>
                  </div>

                  {/* Flat Default Caption */}
                  <div className="w-full max-w-[240px] rounded-lg bg-black/55 border border-white/10 px-3 py-2.5 text-[12px] sm:text-[13px] text-white/60 leading-snug">
                    “ééé... então pessoal, hoje eu vou mostrar aqui pra vocês como funciona...”
                  </div>

                  {/* Flat Dead-Air Waveform */}
                  <div className="flex items-end justify-center gap-1 h-5 w-full max-w-[200px] opacity-45">
                    {RAW_WAVE.map((h, i) => (
                      <span
                        key={i}
                        className={`flex-1 rounded-full ${
                          h <= 10 ? 'bg-pencil/60' : 'bg-white/50'
                        }`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Bottom Live Mini-Timeline */}
            <div className="relative z-10 pt-2.5 border-t border-white/12 space-y-2">
              <div className="relative rounded-lg bg-black/45 border border-white/10 p-1.5 overflow-hidden">
                {/* Animated Playhead */}
                <span
                  aria-hidden="true"
                  className={`animate-playhead pointer-events-none absolute top-0 bottom-0 w-[2px] z-20 ${
                    enabled ? 'bg-white' : 'bg-white/40'
                  }`}
                />

                {enabled ? (
                  <div className="space-y-1">
                    {/* Video Track — tight cuts */}
                    <div className="flex items-center gap-1 h-2.5">
                      <span className="flex-[1.3] h-full rounded-[3px] bg-white/80" />
                      <span className="flex-[0.9] h-full rounded-[3px] bg-white/80" />
                      <span className="flex-[1.4] h-full rounded-[3px] bg-white/80" />
                      <span className="flex-[1.1] h-full rounded-[3px] bg-white/80" />
                      <span className="flex-[0.8] h-full rounded-[3px] bg-white/80" />
                    </div>
                    {/* Captions + Motion Track */}
                    <div className="flex items-center gap-1 h-1.5">
                      <span className="flex-[1.1] h-full rounded-full bg-white/45" />
                      <span className="w-3 h-full rounded-full bg-pencil" />
                      <span className="flex-[1.3] h-full rounded-full bg-paper/45" />
                      <span className="w-4 h-full rounded-full bg-pencil" />
                      <span className="flex-1 h-full rounded-full bg-paper/45" />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {/* Raw Track with Dead Air Gaps */}
                    <div className="flex items-center gap-0.5 h-2.5">
                      <span className="flex-[0.9] h-full rounded-[2px] bg-white/30" />
                      <span className="flex-[1.1] h-full rounded-[2px] bg-pencil/25 border border-dashed border-pencil/50" />
                      <span className="flex-[0.7] h-full rounded-[2px] bg-white/30" />
                      <span className="flex-[1.3] h-full rounded-[2px] bg-pencil/25 border border-dashed border-pencil/50" />
                      <span className="flex-[0.8] h-full rounded-[2px] bg-white/30" />
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5" />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-[10px] font-bold">
                <span className="inline-flex items-center gap-1 text-white/65">
                  {enabled ? (
                    <>
                      <Scissors className="w-3 h-3 text-pencil-light" strokeWidth={2.5} />
                      <span>Corte seco · Legenda · SFX</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3 h-3 text-white/40" strokeWidth={2.5} />
                      <span>Bruto · 14s de silêncio</span>
                    </>
                  )}
                </span>
                <span className={enabled ? 'text-pencil-light' : 'text-white/45'}>
                  {enabled ? 'Pronto pra postar' : 'Sem edição'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom (Mobile) / Left-Bottom (Desktop): Compact Diff Pills + CTA */}
        <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
          {/* Mobile Compact Live Chips */}
          <div className="flex items-center justify-between gap-1.5 lg:hidden">
            {HIGHLIGHTS.map((item) => (
              <span
                key={item.short}
                className={`flex-1 inline-flex items-center justify-center gap-1 rounded-[4px] border px-1.5 py-2 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  enabled
                    ? 'bg-pencil/10 border-pencil/30 text-ink'
                    : 'bg-white/60 border-ink/20 text-ink/55 line-through'
                }`}
              >
                {enabled ? (
                  <Check className="w-3 h-3 shrink-0" strokeWidth={3} />
                ) : (
                  <X className="w-3 h-3 shrink-0" strokeWidth={2.5} />
                )}
                <span>{item.short}</span>
              </span>
            ))}
          </div>

          {/* Desktop Detailed Checklist */}
          <ul className="hidden lg:block space-y-3">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-3 text-[16px] font-semibold text-ink"
              >
                <span
                  className={`w-6 h-6 rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition-colors ${
                    enabled
                      ? 'bg-pencil/10 text-pencil border-transparent'
                      : 'bg-ink/10 text-ink/55 border-transparent'
                  }`}
                >
                  {enabled ? (
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  ) : (
                    <X className="w-3.5 h-3.5" strokeWidth={2.5} />
                  )}
                </span>
                <span className={enabled ? 'text-ink' : 'text-ink/55'}>
                  {enabled ? item.label : item.offLabel}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-3 lg:mt-8">
            <a
              href="#oferta"
              className="btn btn-pencil w-full sm:w-auto text-[15px] lg:text-[16px] py-3 lg:py-3.5 px-6"
            >
              Quero o Seu Editor
              <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
