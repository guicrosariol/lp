import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PencilCircle } from './marks';
import { STYLE_DEMOS, type StyleDemo } from '../config/product';

const PAIN_CARDS = [
  {
    tag: 'ANÚNCIOS',
    title: 'O CRIATIVO CANSA TODA SEMANA.',
    desc: 'Seu anúncio para de vender e as novas variações nunca saem da lista porque editar leva horas.',
  },
  {
    tag: 'CONTEÚDO',
    title: 'GRAVAÇÃO PARADA NA PASTA.',
    desc: 'Você gravou na segunda cheio de energia. Na sexta-feira o arquivo bruto ainda está intocado no celular.',
  },
  {
    tag: 'NEGÓCIO',
    title: 'NINGUÉM LÊ TEXTÃO NA OFERTA.',
    desc: 'Três parágrafos depois o cliente já fechou a aba. Um vídeo bem editado explica e vende em 30 segundos.',
  },
];

/** Card de um estilo: o vídeo de demonstração (sem áudio) toca só enquanto está visível. */
function StyleCard({ style }: { style: StyleDemo }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(!style.videoUrl);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.6 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [failed]);

  return (
    <li className="snap-start shrink-0 w-[230px] sm:w-[260px]">
      <div
        className="relative aspect-[9/16] rounded-[4px] overflow-hidden ring-1 ring-paper/10"
        style={{ backgroundColor: style.bg, color: style.ink }}
      >
        {failed ? (
          <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
            <span
              className="px-3 py-1.5 font-display text-[22px] leading-none -rotate-1"
              style={{ backgroundColor: style.accent, color: style.onAccent ?? '#16130F' }}
            >
              {style.name.toUpperCase()}
            </span>
          </div>
        ) : (
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            src={style.videoUrl}
            poster={style.posterUrl}
            muted
            loop
            playsInline
            preload="none"
            aria-label={`Vídeo de exemplo do estilo ${style.name}`}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <p className="mt-3 font-display text-[24px] text-paper">{style.name}</p>
      <p className="mt-1 text-[14px] text-paper/60 leading-snug">{style.niche}</p>
    </li>
  );
}

export function PainAndTemplates() {
  const trackRef = useRef<HTMLUListElement>(null);
  const scrollBy = (dir: number) => {
    const track = trackRef.current;
    if (track) track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <>
      <section id="para-quem" className="py-20 sm:py-28">
        <div className="wrap">
          <div className="max-w-[720px]">
            <h2 className="font-display text-[46px] sm:text-[64px] lg:text-[80px] text-ink">
              Você tem a ideia. Falta quem edite.
            </h2>
            <p className="mt-5 text-lg text-ink-soft max-w-[54ch]">
              Quem produz conteúdo ou vende pela internet trava em pelo menos um destes três pontos:
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 border-t border-ink/15">
            {PAIN_CARDS.map((card) => (
              <article key={card.tag} className="py-8 md:py-10 md:px-8 md:first:pl-0 md:last:pr-0 border-b md:border-b-0 md:border-r last:border-r-0 last:border-b-0 border-ink/15">
                <div>
                  <span className="tape mb-4">{card.tag.toLowerCase()}</span>
                  <h3 className="font-display text-[34px] text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[16px] text-ink-soft leading-relaxed max-w-[38ch]">
                    {card.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-4 rounded-[6px] bg-film text-paper p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-[36px] sm:text-[52px]">
                Agora tem{' '}
                <span className="text-pencil-light">quem edite.</span>
              </h3>
              <p className="mt-2 text-sm sm:text-base text-paper/70 max-w-[50ch]">
                Nos três casos a virada é a mesma: você sai da linha do tempo e só dirige. Grava,
                pede e publica.
              </p>
            </div>
            <a href="#oferta" className="btn btn-pencil shrink-0 w-full sm:w-auto">
              Quero o Seu Editor
              <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
            </a>
          </div>
        </div>
      </section>

      <section
        id="templates"
        className="bg-film text-paper py-20 sm:py-28"
      >
        <div className="wrap">
          <div className="max-w-[720px]">
            <h2 className="font-display text-[46px] sm:text-[64px] lg:text-[80px] text-paper">
              Seu vídeo com a cara <PencilCircle delay={0.2} className="text-pencil-light">da sua marca.</PencilCircle>
            </h2>
            <p className="mt-6 text-lg text-paper/70 max-w-[52ch]">
              {STYLE_DEMOS.length} estilos prontos, um para cada nicho. Escolha o seu, troque pelas cores
              da sua marca e todo vídeo sai padronizado.
            </p>
          </div>
        </div>

        <div className="wrap mt-12">
          <ul
            ref={trackRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Estilos do Seu Editor"
          >
            {STYLE_DEMOS.map((style) => (
              <StyleCard key={style.id} style={style} />
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-sm text-paper/60">
              Todos editados a partir da mesma gravação. Só o estilo muda.
            </p>
            <div className="hidden sm:flex gap-2">
              <button type="button" className="w-10 h-10 rounded-full ring-1 ring-paper/25 flex items-center justify-center text-paper hover:bg-paper/10" onClick={() => scrollBy(-1)} aria-label="Estilos anteriores">
                <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
              </button>
              <button type="button" className="w-10 h-10 rounded-full ring-1 ring-paper/25 flex items-center justify-center text-paper hover:bg-paper/10" onClick={() => scrollBy(1)} aria-label="Próximos estilos">
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
