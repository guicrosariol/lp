import { ArrowRight } from 'lucide-react';
import { PencilCircle } from './marks';
import { BRAND_TEMPLATES } from '../config/product';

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

const SECOND_ROW_TEMPLATES = [
  ...BRAND_TEMPLATES.slice(4),
  ...BRAND_TEMPLATES.slice(0, 4),
];

type BrandTemplate = (typeof BRAND_TEMPLATES)[number];

function TemplateCard({ tpl }: { tpl: BrandTemplate }) {
  return (
    <div className="w-[215px] sm:w-[245px] shrink-0 pr-5">
      <div
        className="aspect-[9/14] rounded-[4px] ring-1 ring-paper/10 p-4 sm:p-5 flex flex-col justify-between"
        style={{ backgroundColor: tpl.bg, color: tpl.ink }}
      >
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
          <span
            className="px-2 py-0.5 rounded-[3px]"
            style={{ backgroundColor: tpl.accent, color: tpl.onAccent ?? '#16130F' }}
          >
            {tpl.badge}
          </span>
          <span className="opacity-60">9:16</span>
        </div>

        <div className="my-auto text-center">
          <div
            className="inline-block px-3 py-1.5 font-display text-[19px] sm:text-[21px] leading-none -rotate-1"
            style={{ backgroundColor: tpl.accent, color: tpl.onAccent ?? '#16130F' }}
          >
            {tpl.caption}
          </div>
        </div>

        <div className="pt-3 border-t border-current/15 flex items-center justify-between text-[11px] font-semibold opacity-75">
          <span>Template pronto</span>
          <span>Editável</span>
        </div>
      </div>
    </div>
  );
}

export function PainAndTemplates() {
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
        className="bg-film text-paper py-20 sm:py-28 overflow-hidden"
      >
        <div className="wrap">
          <div className="max-w-[720px]">
            <h2 className="font-display text-[46px] sm:text-[64px] lg:text-[80px] text-paper">
              Seu vídeo com a cara <PencilCircle delay={0.2} className="text-pencil-light">da sua marca.</PencilCircle>
            </h2>
            <p className="mt-6 text-lg text-paper/70 max-w-[52ch]">
              +10 templates prontos de múltiplos nichos. Troque pelas cores da sua identidade e
              todo vídeo sai padronizado.
            </p>
          </div>
        </div>

        <div
          className="mt-12 w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent_0%,black_5%,black_95%,transparent_100%)] sm:[mask-image:linear-gradient(to_right,transparent_0%,black_8%,black_92%,transparent_100%)]"
        >
          <div className="space-y-5">
            {/* Row 1: Scrolling Left */}
            <div className="templates-track">
              {[...BRAND_TEMPLATES, ...BRAND_TEMPLATES].map((tpl, idx) => (
                <TemplateCard key={`row1-${tpl.name}-${idx}`} tpl={tpl} />
              ))}
            </div>

            {/* Row 2: Scrolling Right */}
            <div className="templates-track-reverse">
              {[...SECOND_ROW_TEMPLATES, ...SECOND_ROW_TEMPLATES].map((tpl, idx) => (
                <TemplateCard key={`row2-${tpl.name}-${idx}`} tpl={tpl} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
