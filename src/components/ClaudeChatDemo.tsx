import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Check, Film } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/product';

const HOW_STEPS = [
  {
    num: '01',
    title: 'Instale em 5 minutos',
    desc: 'Arraste o seueditor.zip para o seu agente de IA e cole um comando em português. A primeira aula mostra cada clique.',
  },
  {
    num: '02',
    title: 'Mande o vídeo e peça',
    desc: 'Solte o bruto do celular na conversa e escreva o que quer, do jeito que você fala.',
  },
  {
    num: '03',
    title: 'Receba pronto pra postar',
    desc: 'Corte, legenda, animação e capa no arquivo final. Quer mudar alguma coisa? É só pedir o ajuste.',
  },
];

export function ClaudeChatDemo() {
  const [stage, setStage] = useState(4);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStage(4);
      return;
    }

    const schedule: Array<{ stage: number; delay: number }> = [
      { stage: 0, delay: 0 },
      { stage: 1, delay: 1400 },
      { stage: 2, delay: 2150 },
      { stage: 3, delay: 2900 },
      { stage: 4, delay: 3650 },
    ];

    const timers: number[] = [];

    const runCycle = () => {
      setCycle((c) => c + 1);
      schedule.forEach(({ stage: nextStage, delay }) => {
        timers.push(window.setTimeout(() => setStage(nextStage), delay));
      });
      timers.push(window.setTimeout(runCycle, 9400));
    };

    runCycle();
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  const isReady = stage >= 4;

  return (
    <section
      id="como-funciona"
      className="bg-film text-paper py-20 sm:py-28"
    >
      <div className="wrap">
        <div className="max-w-[720px]">
          <h2 className="font-display text-[46px] sm:text-[64px] lg:text-[80px] text-paper">
            Três passos.{' '}
            <span className="text-pencil-light">Nenhuma linha do tempo.</span>
          </h2>
          <p className="mt-4 text-lg text-paper/70 max-w-[52ch]">
            Sem abrir Premiere nem decorar comando técnico. É uma conversa em português dentro do
            Claude Code, Codex ou Antigravity.
          </p>
        </div>

        {/* Full-Width Claude Code Window */}
        <div className="mt-10 w-full rounded-[8px] border border-paper/12 bg-[#13110e] overflow-hidden">
          <div className="px-5 sm:px-6 py-3 border-b border-white/10 bg-[#24211c] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>
              <div className="flex items-center gap-2 ml-1">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                  <path
                    d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
                    stroke="#D3281C"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-bold text-sm text-white">Claude</span>
                <span className="px-1.5 py-0.5 rounded bg-white/10 text-[11px] font-semibold text-white/70">
                  Code
                </span>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/90">
              <span
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  isReady ? 'bg-pencil' : 'bg-[#D3281C] animate-pulse'
                }`}
              />
              {isReady ? 'Vídeo pronto' : 'Editando…'}
            </span>
          </div>

          <div className="relative h-[410px] sm:h-[395px] overflow-hidden px-4 sm:px-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-10 z-10 bg-gradient-to-b from-film to-transparent"
            />

            <div className="h-full flex flex-col justify-end pb-4 gap-5">
              <div
                key={`user-${cycle}`}
                className="chat-msg-in ml-auto max-w-[92%] sm:max-w-[58%] rounded-[6px] bg-white/10 border border-white/10 p-4 shrink-0"
              >
                <div className="inline-flex items-center gap-2 rounded-lg bg-ink px-2.5 py-1 text-xs font-bold text-white">
                  <Film className="w-3.5 h-3.5 text-pencil-light" strokeWidth={2.5} />
                  <span>gravacao-celular.mp4</span>
                  <span className="text-white/45 font-medium">0:24 bruto</span>
                </div>
                <p className="mt-2 text-sm sm:text-[15px] font-medium text-white">
                  Edita esse vídeo pra Reels com legenda viral e animações.
                </p>
              </div>

              {stage >= 1 && (
                <div className="space-y-2 shrink-0">
                  {[
                    { label: 'Pausas cortadas', minStage: 1 },
                    { label: 'Legendas', minStage: 2 },
                    { label: 'Animações', minStage: 3 },
                  ]
                    .filter((item) => stage >= item.minStage)
                    .map((item) => (
                      <div
                        key={`${cycle}-${item.label}`}
                        className="chat-msg-in flex items-center gap-2.5 text-sm sm:text-[15px] text-white/90"
                      >
                        <span className="w-5 h-5 rounded-full bg-pencil text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </span>
                        <span>{item.label}</span>
                      </div>
                    ))}
                </div>
              )}

              {isReady && (
                <div
                  key={`video-${cycle}`}
                  className="chat-msg-in flex flex-col sm:flex-row items-start sm:items-end gap-3 sm:gap-5 shrink-0"
                >
                  <div className="flex items-start gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="w-5 h-5 shrink-0 mt-1"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
                        stroke="#D3281C"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                    </svg>

                    <div className="w-[146px] sm:w-[168px] aspect-[9/15] rounded-[6px] border-2 border-white/25 bg-[#24211c] overflow-hidden flex flex-col justify-between p-3 relative shrink-0">
                      {PRODUCT_CONFIG.chatResultVideoUrl ? (
                        <video
                          src={PRODUCT_CONFIG.chatResultVideoUrl}
                          poster={PRODUCT_CONFIG.chatResultPosterUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      ) : (
                        <>
                          <div className="rounded-lg bg-pencil text-white px-2.5 py-1.5">
                            <div className="text-[8px] font-bold uppercase tracking-wider opacity-75">
                              Corte seco
                            </div>
                            <div className="font-display text-base leading-none mt-0.5">
                              0:24 → 0:14
                            </div>
                          </div>

                          <div className="my-auto text-center">
                            <div className="font-display text-base leading-tight text-white">
                              OLHA ONDE
                            </div>
                            <span className="inline-block mt-1 px-2 py-0.5 bg-pencil text-white font-display text-sm leading-none -rotate-1">
                              ISSO CHEGOU.
                            </span>
                          </div>

                          <div className="space-y-1">
                            <div className="h-1 w-full rounded-full bg-white/20 overflow-hidden">
                              <div className="chat-video-bar h-full bg-pencil rounded-full" />
                            </div>
                            <div className="flex items-center justify-between text-[8px] font-bold text-white/60">
                              <span>9:16 · 60 FPS</span>
                              <span>0:14</span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pl-8 sm:pl-0 sm:pb-1 space-y-0.5">
                    <div className="font-bold text-sm sm:text-base text-white">
                      reels-editado.mp4
                    </div>
                    <div className="text-xs text-white/55">
                      Pronto para postar · Seu vídeo está pronto.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="px-5 sm:px-8 pb-5 pt-2">
            <div className="rounded-[6px] border border-white/15 bg-[#24211c] px-4 py-2.5 flex items-center justify-between gap-3">
              <span className="text-sm text-white/40">Responda ao Claude...</span>
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-300 ${
                  stage === 0 ? 'bg-pencil text-white' : 'bg-white/10 text-white/75'
                }`}
              >
                <ArrowUp className="w-4 h-4" strokeWidth={2.5} />
              </span>
            </div>
          </div>
        </div>

        <ol className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 border-t border-paper/15">
          {HOW_STEPS.map((step) => (
            <li
              key={step.num}
              className="py-7 md:py-9 md:px-8 md:first:pl-0 md:last:pr-0 border-b md:border-b-0 md:border-r last:border-r-0 last:border-b-0 border-paper/15"
            >
              <div className="font-timecode text-[13px] text-pencil-light">{step.num}</div>
              <h3 className="mt-2 font-display text-[30px] sm:text-[34px] text-paper">{step.title}</h3>
              <p className="mt-3 text-[16px] text-paper/70 leading-relaxed max-w-[36ch]">{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#oferta" className="btn btn-pencil w-full sm:w-auto">
            Quero o Seu Editor
            <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
          </a>
          <p className="text-[14px] font-medium text-paper/60">
            Não precisa saber programar nem editar.
          </p>
        </div>
      </div>
    </section>
  );
}
