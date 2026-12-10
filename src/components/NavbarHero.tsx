import { useState } from 'react';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Lock, ShieldCheck, Zap } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/product';
import { PencilCircle, PencilX, Sprockets, Wordmark } from './marks';

const HERO_SCENES = [
  {
    id: 'corte',
    badge: 'Corte + ritmo',
    time: '00:00:04:12',
    prompt: '“Corta todas as pausas e acelera o ritmo pra Reels”',
    topTag: '14 silêncios removidos',
    captionLine1: 'VOCÊ GRAVA O VÍDEO',
    captionLine2: 'EM 1 ÚNICO TAKE.',
  },
  {
    id: 'legenda',
    badge: 'Legenda viral',
    time: '00:00:09:03',
    prompt: '“Aplica legenda com destaque na palavra forte”',
    topTag: 'Preset: Editorial Bold',
    captionLine1: 'SEM ABRIR PREMIERE',
    captionLine2: 'NEM LINHA DO TEMPO.',
  },
  {
    id: 'motion',
    badge: 'Motion na fala',
    time: '00:00:14:20',
    prompt: '“Coloca card animado com o resultado que eu citei”',
    topTag: 'Motion + SFX em sync',
    captionLine1: '3 HORAS DE EDIÇÃO',
    captionLine2: 'VIRARAM 4 MINUTOS.',
  },
];

const MARQUEE_ITEMS = [
  'SEM PAUSA NEM ERRO',
  'ANIMAÇÃO NA FALA',
  'FUNDO NOVO',
  'PRINT NA HORA CERTA',
  'ÍCONES NA FALA',
  'LEGENDA QUE PRENDE',
  'CAPA PRONTA',
  'TEMPLATES DE MARCA',
];

/** Faixa de negativo com os recursos, usada como divisória. */
export function FilmStripDivider() {
  return (
    <div className="w-full bg-film text-paper overflow-hidden" aria-label="Recursos do Seu Editor">
      <Sprockets className="block h-3 opacity-90" />
      <div className="marquee-track py-2.5">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center shrink-0" aria-hidden={idx >= MARQUEE_ITEMS.length}>
            <span className="font-timecode text-[11px] text-paper/40 pl-6 pr-3">
              {String((idx % MARQUEE_ITEMS.length) + 1).padStart(2, '0')}A
            </span>
            <span className="font-display text-[22px] sm:text-[26px] pr-6">{item}</span>
            <span className="w-px h-6 bg-film-line" />
          </div>
        ))}
      </div>
      <Sprockets className="block h-3 opacity-90" />
    </div>
  );
}

export function NavbarHero() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const scene = HERO_SCENES[sceneIdx];
  const [showRaw, setShowRaw] = useState(false);
  const hasBeforeAfter = Boolean(PRODUCT_CONFIG.heroVideoUrl && PRODUCT_CONFIG.heroBeforeVideoUrl);
  const heroVideoSrc =
    showRaw && hasBeforeAfter ? PRODUCT_CONFIG.heroBeforeVideoUrl : PRODUCT_CONFIG.heroVideoUrl;

  const prevScene = () => setSceneIdx((i) => (i - 1 + HERO_SCENES.length) % HERO_SCENES.length);
  const nextScene = () => setSceneIdx((i) => (i + 1) % HERO_SCENES.length);

  return (
    <>
      <header className="sticky top-0 z-30 w-full bg-paper/90 backdrop-blur-md border-b border-ink/10">
        <div className="wrap h-16 flex items-center justify-between gap-4">
          <a href="#heroi" className="hover:opacity-80 transition-opacity">
            <Wordmark />
          </a>

          <a
            href="#oferta"
            className="inline-flex items-center gap-1.5 rounded-[5px] bg-ink text-paper px-4 py-2 font-semibold text-sm hover:bg-pencil transition-colors"
          >
            Garantir acesso
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
          </a>
        </div>
      </header>

      <section id="heroi" className="pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-x-clip">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-14 lg:gap-12 items-center">
          <div>
            <h1 className="font-display text-[50px] min-[400px]:text-[58px] sm:text-[72px] xl:text-[88px] text-ink">
              <span className="block">Você grava.</span>
              <span className="block">Pede em português.</span>
              <span className="block mt-3 sm:mt-4">
                O <PencilCircle className="text-pencil">Seu Editor</PencilCircle> edita.
              </span>
            </h1>

            <p className="mt-8 text-lg sm:text-[20px] leading-[1.5] text-ink-soft max-w-[46ch]">
              Mande o vídeo que você gravou no celular e diga o que quer. O{' '}
              <strong className="text-ink font-bold">Seu Editor</strong> corta as pausas e coloca
              legenda, animação e capa. Sem abrir linha do tempo e sem assinar outro editor.
            </p>

            <p className="mt-5 text-[14px] font-medium text-ink-soft">
              Roda no Claude Code · Codex · Antigravity
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href="#oferta" className="btn btn-pencil btn-big">
                Quero o Seu Editor
                <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
              </a>

              <a
                href="#estilos"
                className="inline-flex items-center gap-1.5 font-semibold text-[16px] text-ink underline decoration-ink/30 decoration-2 hover:decoration-pencil transition-colors"
              >
                Ver o antes e depois
                <ArrowDown className="w-4 h-4" strokeWidth={2.5} />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-medium text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-pencil" strokeWidth={2.25} />
                <span>
                  <strong className="text-ink font-bold tabular">{PRODUCT_CONFIG.priceCash}</strong>{' '}
                  uma única vez
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-pencil" strokeWidth={2.25} />
                Acesso imediato
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-pencil" strokeWidth={2.25} />
                Garantia de {PRODUCT_CONFIG.guaranteeDays} dias
              </span>
            </div>
          </div>

          {/* Quadro 9:16 numa tira de negativo vertical */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[330px]">
              <span className="tape absolute -top-4 left-6 z-20">bruto → pronto</span>

              <div className="relative flex bg-film rounded-[6px] shadow-[0_30px_60px_-30px_rgb(22_19_15/0.6)]">
                <Sprockets vertical className="block w-3 shrink-0 my-2 opacity-90" />
                <div className="flex-1 py-3">
                  <div className="relative w-full aspect-[9/16] rounded-[3px] bg-[#0f0d0b] overflow-hidden">
                    {PRODUCT_CONFIG.heroVideoUrl ? (
                      <video
                        key={heroVideoSrc}
                        src={heroVideoSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="relative w-full h-full p-4 flex flex-col justify-between text-paper">
                        <div>
                          <div className="flex gap-1.5 mb-3">
                            {HERO_SCENES.map((item, idx) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setSceneIdx(idx)}
                                aria-label={`Ver demonstração ${idx + 1}`}
                                className="flex-1 py-2 -my-2 cursor-pointer"
                              >
                                <span className="block h-[3px] w-full bg-paper/20 overflow-hidden">
                                  <span
                                    className="block h-full transition-all duration-300"
                                    style={{
                                      width: idx <= sceneIdx ? '100%' : '0%',
                                      backgroundColor: idx === sceneIdx ? '#D3281C' : 'rgba(241,240,235,0.6)',
                                    }}
                                  />
                                </span>
                              </button>
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-paper/85">{scene.badge}</span>
                            <span className="font-timecode text-paper/50">{scene.time}</span>
                          </div>
                        </div>

                        <div className="bg-paper text-ink rounded-[3px] p-3 rotate-[-0.6deg]">
                          <div className="font-marker text-[13px] text-pencil">seu pedido:</div>
                          <p className="mt-0.5 text-[13.5px] font-medium leading-snug">{scene.prompt}</p>
                        </div>

                        <div className="text-center">
                          <div className="font-display text-[28px] text-paper">{scene.captionLine1}</div>
                          <div className="inline-block mt-1.5 px-2.5 py-1 bg-pencil text-white font-display text-[26px]">
                            {scene.captionLine2}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          {/* Quadros do bruto: os de pausa saem riscados */}
                          <div>
                            <div className="flex items-center justify-between text-[10px] text-paper/55 mb-1.5">
                              <span>{scene.topTag}</span>
                              <span className="font-timecode">9:16 · 60fps</span>
                            </div>
                            <div className="grid grid-cols-8 gap-[3px]">
                              {[1, 0, 1, 1, 0, 1, 0, 1].map((keep, i) => (
                                <span
                                  key={`${scene.id}-${i}`}
                                  className={`relative aspect-[3/4] rounded-[2px] ${
                                    keep ? 'bg-paper/25' : 'bg-paper/8'
                                  }`}
                                >
                                  {!keep && (
                                    <PencilX
                                      className="absolute inset-0 w-full h-full"
                                      delay={0.15 + i * 0.06}
                                    />
                                  )}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-paper/12">
                            <span className="text-[11px] text-paper/55">
                              Cena {sceneIdx + 1} de {HERO_SCENES.length}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={prevScene}
                                aria-label="Cena anterior"
                                className="w-7 h-7 rounded-[4px] bg-paper/12 text-paper flex items-center justify-center cursor-pointer hover:bg-paper/25 transition-colors"
                              >
                                <ChevronLeft className="w-4 h-4" strokeWidth={2.5} />
                              </button>
                              <button
                                type="button"
                                onClick={nextScene}
                                aria-label="Próxima cena"
                                className="w-7 h-7 rounded-[4px] bg-pencil text-white flex items-center justify-center cursor-pointer hover:bg-pencil-deep transition-colors"
                              >
                                <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <Sprockets vertical className="block w-3 shrink-0 my-2 opacity-90" />
              </div>

              {hasBeforeAfter ? (
                <div
                  role="group"
                  aria-label="Comparar o vídeo bruto com o editado"
                  className="mt-3 grid grid-cols-2 p-1 rounded-[6px] bg-ink/[0.06]"
                >
                  <button
                    type="button"
                    aria-pressed={showRaw}
                    onClick={() => setShowRaw(true)}
                    className={`rounded-[4px] py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                      showRaw ? 'bg-ink text-paper' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    Bruto
                  </button>
                  <button
                    type="button"
                    aria-pressed={!showRaw}
                    onClick={() => setShowRaw(false)}
                    className={`rounded-[4px] py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                      !showRaw ? 'bg-pencil text-white' : 'text-ink-soft hover:text-ink'
                    }`}
                  >
                    Editado
                  </button>
                </div>
              ) : (
                <p className="mt-3 text-center text-[13px] font-medium text-ink-soft">
                  Você grava · o Seu Editor edita
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <FilmStripDivider />
    </>
  );
}
