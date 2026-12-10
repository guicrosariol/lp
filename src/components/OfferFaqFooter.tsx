import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Lock,
  Plus,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { FAQ_ITEMS, OFFER_STACK, PRICE_CASH_NUMBER, PRODUCT_CONFIG } from '../config/product';
import { PencilCircle, PencilTick, Wordmark } from './marks';

const VOLUME_PRESETS = [
  { count: 4, label: '4 vídeos / mês', hint: '1 por semana' },
  { count: 12, label: '12 vídeos / mês', hint: '3 por semana' },
  { count: 30, label: '30 vídeos / mês', hint: '1 por dia' },
] as const;

export function OfferFaqFooter() {
  const [monthlyVideos, setMonthlyVideos] = useState<number>(12);

  const freelancerCost = monthlyVideos * 200;
  const soloHours = monthlyVideos * 3;
  const firstMonthSavings = freelancerCost - PRICE_CASH_NUMBER;
  const formatBRL = (value: number) => `R$ ${value.toLocaleString('pt-BR')}`;

  return (
    <>
      <section id="conta" className="py-20 sm:py-28">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[640px]">
              <h2 className="font-display text-[46px] sm:text-[64px] lg:text-[80px] text-ink">
                Faça a conta antes de decidir.
              </h2>
              <p className="mt-3 text-base sm:text-lg text-ink-soft max-w-[48ch]">
                Escolha quantos vídeos você quer postar por mês e compare os 3 caminhos:
              </p>
            </div>

            {/* Monthly Volume Selector */}
            <div
              role="group"
              aria-label="Quantidade de vídeos por mês"
              className="grid grid-cols-3 gap-1.5 p-1.5 rounded-[6px] bg-ink/[0.06] w-full lg:w-auto shrink-0"
            >
              {VOLUME_PRESETS.map((preset) => {
                const active = monthlyVideos === preset.count;
                return (
                  <button
                    key={preset.count}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMonthlyVideos(preset.count)}
                    className={`rounded-[4px] px-2.5 sm:px-4 py-2 text-center transition-all duration-150 cursor-pointer ${
                      active
                        ? 'bg-ink text-paper'
                        : 'bg-transparent text-ink-soft hover:text-ink'
                    }`}
                  >
                    <div className="font-timecode font-bold text-[15px] sm:text-[17px] leading-none">
                      {preset.count}/mês
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-bold opacity-75 mt-0.5 whitespace-nowrap">
                      {preset.hint}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {/* Option 1: Freelancer */}
            <article className="sheet p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-[30px] text-ink">Editor freelancer</h3>

                <div className="mt-5">
                  <div className="tabular font-display text-[52px] sm:text-[60px] text-ink">
                    {formatBRL(freelancerCost)}
                  </div>
                  <div className="mt-1 font-timecode text-[11px] text-ink-soft">
                    todo mês ({monthlyVideos} vídeos × R$ 200)
                  </div>
                </div>

                <ul className="mt-6 pt-5 border-t border-ink/12 space-y-2.5 text-sm font-medium text-ink-soft">
                  <li className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-pencil shrink-0 mt-0.5" strokeWidth={2.75} />
                    <span>2 a 4 dias esperando cada entrega e ajuste</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-pencil shrink-0 mt-0.5" strokeWidth={2.75} />
                    <span>Caro demais para testar criativos toda semana</span>
                  </li>
                </ul>
              </div>
            </article>

            {/* Option 2: Solo */}
            <article className="sheet p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-[30px] text-ink">Editar sozinho na mão</h3>

                <div className="mt-5">
                  <div className="tabular font-display text-[52px] sm:text-[60px] text-ink">
                    {soloHours} HORAS
                  </div>
                  <div className="mt-1 font-timecode text-[11px] text-ink-soft">
                    por mês ({monthlyVideos} vídeos × ~3h cada)
                  </div>
                </div>

                <ul className="mt-6 pt-5 border-t border-ink/12 space-y-2.5 text-sm font-medium text-ink-soft">
                  <li className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-pencil shrink-0 mt-0.5" strokeWidth={2.75} />
                    <span>Energia drenada cortando silêncio e legenda na mão</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-pencil shrink-0 mt-0.5" strokeWidth={2.75} />
                    <span>Gravações acumulam na pasta e nunca vão ao ar</span>
                  </li>
                </ul>
              </div>
            </article>

            {/* Option 3: Seu Editor */}
            <article className="rounded-[6px] bg-film text-paper shadow-[0_28px_56px_-30px_rgb(22_19_15/0.6)] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Wordmark dark />
                  <span className="tape">melhor escolha</span>
                </div>

                <div className="mt-5">
                  <div className="tabular font-display text-[60px] sm:text-[68px] text-paper">
                    {PRODUCT_CONFIG.priceCash}
                  </div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-wider text-paper/70">
                    uma única vez · vídeos ilimitados
                  </div>
                </div>

                <div className="mt-4 inline-block rounded-[4px] bg-white/8 px-3 py-1.5 text-xs font-semibold text-paper tabular">
                  Economia de {formatBRL(firstMonthSavings)} já no 1º mês
                </div>

                <ul className="mt-5 pt-5 border-t border-white/15 space-y-2.5 text-sm font-semibold text-paper/90">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-pencil-light shrink-0 mt-0.5" strokeWidth={3} />
                    <span>Pronto em minutos — sem abrir linha do tempo</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-pencil-light shrink-0 mt-0.5" strokeWidth={3} />
                    <span>Acesso vitalício ao curso + templates de marca</span>
                  </li>
                </ul>
              </div>

              <a href="#oferta" className="btn btn-pencil w-full mt-7">
                Quero o Seu Editor
                <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section
        id="oferta"
        className="bg-film py-24 sm:py-32"
      >
        <div className="wrap max-w-[820px]">
          <div className="relative sheet p-7 sm:p-11">
            <div className="-mt-12 sm:-mt-16 mb-6">
              <span className="tape text-[17px]">seu editor começa aqui</span>
            </div>

            <h2 className="font-display text-[48px] sm:text-[68px] text-ink">
              {PRODUCT_CONFIG.brandName} COMPLETO
            </h2>
            <p className="mt-3 text-[16px] sm:text-[18px] text-ink-soft max-w-[58ch]">
              Curso prático + pacote completo Seu Editor para Claude Code, Codex e Antigravity +
              templates de marca e bônus. Roda no plano de IA que você já usa, sem créditos por
              vídeo.
            </p>

            <div className="mt-8 pt-7 border-t border-ink/15">
              <div className="font-marker text-[17px] text-pencil mb-2">o que vem no pacote:</div>

              <ul className="divide-y divide-ink/12">
                {OFFER_STACK.map((row) => (
                  <li
                    key={row.item}
                    className="py-3.5 flex items-start justify-between gap-4 text-[15px] sm:text-[16px]"
                  >
                    <span className="flex items-start gap-2.5 font-semibold text-ink">
                      <PencilTick className="w-5 h-5 shrink-0 mt-0.5" />
                      <span>{row.item}</span>
                    </span>
                    <span
                      className={`font-timecode shrink-0 font-bold text-xs sm:text-[13px] px-2 py-0.5 rounded-[3px] ${
                        row.included
                          ? 'bg-ink text-paper'
                          : 'text-ink/50 line-through decoration-pencil decoration-2'
                      }`}
                    >
                      {row.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-8 border-t border-ink/15 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <div className="text-sm font-semibold text-ink-soft">
                  de{' '}
                  <span className="tabular line-through decoration-pencil decoration-2">{PRODUCT_CONFIG.anchorPrice}</span> por
                </div>
                <div className="mt-3 flex items-baseline gap-x-6 gap-y-2 flex-wrap">
                  <PencilCircle delay={0.1} className="tabular font-display text-[76px] sm:text-[96px] leading-none text-ink">
                    {PRODUCT_CONFIG.priceCash}
                  </PencilCircle>
                  <span className="text-sm sm:text-base font-semibold text-ink-soft">
                    à vista (Pix ou cartão)
                  </span>
                </div>
                <div className="mt-3 text-sm font-medium text-ink-soft">
                  {PRODUCT_CONFIG.priceInstallments}
                </div>
              </div>

              <div className="sm:text-right">
                <a
                  href={PRODUCT_CONFIG.checkoutUrl}
                  className="w-full sm:w-auto btn btn-pencil text-[17px] sm:text-[19px] py-4 px-7 whitespace-nowrap"
                >
                  Quero o Seu Editor
                  <ArrowUpRight className="w-5 h-5 shrink-0" strokeWidth={2.75} />
                </a>

                <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-1 text-xs font-semibold text-ink-soft">
                  <span className="inline-flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-pencil" strokeWidth={2.5} />
                    Acesso na hora
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5 text-pencil" strokeWidth={2.5} />
                    Pagamento único
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-9 pt-8 border-t border-dashed border-ink/25 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                <div className="w-[88px] h-[88px] rounded-full ring-2 ring-pencil text-pencil shrink-0 flex flex-col items-center justify-center text-center p-1.5 -rotate-6">
                  <ShieldCheck className="w-5 h-5" strokeWidth={2.25} />
                  <span className="font-display text-[24px] leading-none mt-0.5">
                    {PRODUCT_CONFIG.guaranteeDays} DIAS
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-[24px] sm:text-[28px] text-ink">
                    GARANTIA DE {PRODUCT_CONFIG.guaranteeDays} DIAS
                  </h3>
                  <p className="mt-1 text-[14px] sm:text-[15px] text-ink-soft max-w-[44ch]">
                    Entre, instale e teste o Seu Editor nos seus vídeos. Se não for pra você, peça o
                    reembolso em até {PRODUCT_CONFIG.guaranteeDays} dias e receba tudo de volta.
                  </p>
                </div>
              </div>

              <a
                href={PRODUCT_CONFIG.checkoutUrl}
                className="w-full sm:w-auto btn btn-ghost text-[15px] py-3.5 px-5 whitespace-nowrap shrink-0"
              >
                Testar por {PRODUCT_CONFIG.guaranteeDays} dias
                <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2.75} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="duvidas" className="py-20 sm:py-28">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] gap-10 lg:gap-14 items-start">
            <div className="lg:sticky lg:top-24">
              <h2 className="font-display text-[46px] sm:text-[64px] lg:text-[80px] text-ink">
                Dúvidas? Direto ao ponto.
              </h2>
              <p className="mt-4 text-lg text-ink-soft max-w-[34ch]">
                Sem letras miúdas — tudo o que você precisa saber antes de entrar.
              </p>
            </div>

            <div>
              {FAQ_ITEMS.map((item, idx) => (
                <details key={item.q} className="faq" open={idx === 0}>
                  <summary className="py-5 sm:py-6 flex items-center justify-between gap-4 font-semibold text-[17px] sm:text-[19px] text-ink select-none hover:text-pencil transition-colors">
                    <span>{item.q}</span>
                    <span className="faq-plus w-7 h-7 flex items-center justify-center shrink-0">
                      <Plus className="w-4 h-4" strokeWidth={2.75} />
                    </span>
                  </summary>
                  <div className="pb-6 pr-10 text-[16px] text-ink-soft leading-relaxed max-w-[64ch]">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="fecho" className="bg-pencil py-20 sm:py-24">
        <div className="wrap text-center max-w-[860px]">
          <h2 className="font-display text-[48px] sm:text-[72px] lg:text-[92px] text-white">
            Seu próximo vídeo já está gravado.{' '}
            <span className="block mt-2 text-ink">Falta o Seu Editor.</span>
          </h2>
          <div className="mt-8">
            <a href="#oferta" className="btn btn-big bg-ink text-paper hover:bg-white hover:text-ink">
              Quero o Seu Editor
              <ArrowRight className="w-5 h-5" strokeWidth={2.75} />
            </a>
          </div>
          <p className="mt-5 text-[15px] font-semibold text-white/90">
            {PRODUCT_CONFIG.priceCash} uma única vez · Acesso imediato · Garantia de{' '}
            {PRODUCT_CONFIG.guaranteeDays} dias
          </p>
        </div>
      </section>

      <footer id="rodape" className="bg-film text-paper py-10">
        <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-4">
            <Wordmark dark />
            <span className="text-paper/60">© {new Date().getFullYear()} · Todos os direitos reservados</span>
          </div>
          <div className="text-paper/60 text-center sm:text-right">
            Algumas pré-visualizações desta página são demonstrações interativas ilustrativas.
          </div>
        </div>
      </footer>
    </>
  );
}
