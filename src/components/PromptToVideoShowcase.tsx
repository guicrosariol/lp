import { useState } from 'react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { PRODUCT_CONFIG, VIDEO_SHOWCASE_STYLES } from '../config/product';
import type { VideoShowcaseStyle } from '../config/product';

/** Um quadro 9:16 com etiqueta "Antes" ou "Depois". */
function Clip({
  src,
  after = false,
  fallback,
  muted = true,
  onToggleMute,
}: {
  src: string;
  after?: boolean;
  fallback: string;
  muted?: boolean;
  onToggleMute?: () => void;
}) {
  return (
    <div
      className={`relative aspect-[9/16] rounded-[6px] overflow-hidden text-white shadow-[0_28px_56px_-30px_rgb(22_19_15/0.6)] ${
        after ? 'bg-film' : 'bg-[#2a2620]'
      }`}
    >
      {src ? (
        <video
          key={src}
          src={src}
          autoPlay
          loop
          muted={muted}
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full p-4 flex items-center justify-center text-center text-[13px] font-medium text-white/65 leading-snug">
          {fallback}
        </div>
      )}

      <span
        className={`absolute top-2.5 left-2.5 rounded-[3px] px-2 py-1 text-[11px] sm:text-xs font-bold leading-none ${
          after ? 'bg-pencil text-white' : 'bg-paper/90 text-ink'
        }`}
      >
        {after ? 'Depois' : 'Antes'}
      </span>

      {src && onToggleMute && (
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Ativar som' : 'Silenciar vídeo'}
          className="absolute top-2 right-2 w-8 h-8 rounded-[4px] bg-paper/90 text-ink flex items-center justify-center cursor-pointer"
        >
          {muted ? (
            <VolumeX className="w-4 h-4" strokeWidth={2.5} />
          ) : (
            <Volume2 className="w-4 h-4" strokeWidth={2.5} />
          )}
        </button>
      )}
    </div>
  );
}

/** Explicação do estilo: o que ele faz e o pedido que gera o resultado. */
function StyleDetail({ style }: { style: VideoShowcaseStyle }) {
  return (
    <>
      <p className="text-[16px] text-ink-soft leading-relaxed max-w-[44ch]">{style.subtitle}</p>
      <div className="mt-4 sheet p-4 max-w-[460px]">
        <div className="font-marker text-[15px] text-pencil">seu pedido:</div>
        <p className="mt-1 text-[15px] font-semibold text-ink leading-snug">{style.prompt}</p>
      </div>
    </>
  );
}

export function PromptToVideoShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [muted, setMuted] = useState(true);

  const style = VIDEO_SHOWCASE_STYLES[activeIdx];

  return (
    <section id="estilos" className="py-20 sm:py-28">
      <div className="wrap">
        <div className="max-w-[760px]">
          <h2 className="font-display text-[40px] sm:text-[64px] lg:text-[80px] text-ink">
            Um pedido em português.{' '}
            <span className="inline-block pencil-underline">Um vídeo pronto.</span>
          </h2>
          <p className="mt-4 text-lg text-ink-soft max-w-[52ch]">
            Você não precisa saber editar. O Seu Editor sabe. Escolha um estilo e veja o bruto ao
            lado do editado.
          </p>
        </div>

        {/* Celular e tablet: estilos em chips */}
        <div className="lg:hidden mt-7 -mx-5 px-5 sm:-mx-7 sm:px-7 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-center gap-2 w-max">
            {VIDEO_SHOWCASE_STYLES.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-[4px] border px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-transparent text-ink-soft border-ink/15 hover:border-ink/50'
                  }`}
                >
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 lg:mt-14 grid grid-cols-1 lg:grid-cols-[1fr_520px] gap-6 lg:gap-16 items-start">
          {/* Desktop: lista de estilos; o ativo abre a explicação */}
          <ul className="hidden lg:block border-t border-ink/15">
            {VIDEO_SHOWCASE_STYLES.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <li key={item.id} className="border-b border-ink/15">
                  <button
                    type="button"
                    aria-expanded={active}
                    onClick={() => setActiveIdx(idx)}
                    className={`group w-full flex items-baseline gap-4 py-4 text-left cursor-pointer transition-colors ${
                      active ? 'text-ink' : 'text-ink/45 hover:text-ink'
                    }`}
                  >
                    <span
                      className={`font-timecode text-[13px] ${active ? 'text-pencil' : ''}`}
                    >
                      {item.num}
                    </span>
                    <span className="font-display text-[30px]">{item.title}</span>
                  </button>
                  {active && (
                    <div className="chat-msg-in pl-[38px] pb-6">
                      <StyleDetail style={item} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="lg:order-none">
            {/* Bruto e editado lado a lado, sem precisar alternar */}
            <div className="grid grid-cols-2 gap-3 sm:gap-5 max-w-[520px] mx-auto lg:mx-0">
              <Clip src={style.beforeVideoUrl} fallback={style.beforeCaption} />
              <Clip
                after
                src={style.afterVideoUrl}
                fallback={style.afterCaption}
                muted={muted}
                onToggleMute={() => setMuted((m) => !m)}
              />
            </div>

            <div className="lg:hidden mt-6 max-w-[520px] mx-auto">
              <h3 className="font-display text-[30px] text-ink mb-2">{style.title}</h3>
              <StyleDetail style={style} />
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#oferta" className="btn btn-pencil btn-big w-full sm:w-auto">
            Quero o Seu Editor
            <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
          </a>
          <p className="text-[14px] font-medium text-ink-soft">
            Os {VIDEO_SHOWCASE_STYLES.length} estilos vêm no pacote · {PRODUCT_CONFIG.priceCash} uma
            única vez
          </p>
        </div>
      </div>
    </section>
  );
}
