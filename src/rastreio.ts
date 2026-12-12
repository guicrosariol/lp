import { PRODUCT_CONFIG } from './config/product';

/**
 * Rastreio dos anúncios da Meta.
 *
 * A página só avisa a visita (PageView) e o clique para o checkout (CliqueCheckout).
 * InitiateCheckout e Purchase ficam por conta da Cakto, com o mesmo pixel;
 * mandar daqui também contaria em dobro.
 */

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: unknown;
  loaded: boolean;
  disablePushState: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

function carregarPixel(id: string) {
  if (window.fbq) return;
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as Fbq;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  // Sem isto, cada botão que rola até #oferta contaria como outra visita.
  fbq.disablePushState = true;
  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  fbq('init', id);
  fbq('track', 'PageView');
}

/** Leva para o checkout os parâmetros do anúncio (utm_*, fbclid) que chegaram na página. */
function comParametrosDoAnuncio(href: string) {
  const destino = new URL(href);
  new URLSearchParams(window.location.search).forEach((valor, chave) => {
    if (/^utm_/.test(chave) || chave === 'fbclid') destino.searchParams.set(chave, valor);
  });
  return destino.toString();
}

export function iniciarRastreio() {
  if (PRODUCT_CONFIG.metaPixelId) carregarPixel(PRODUCT_CONFIG.metaPixelId);

  document.addEventListener(
    'click',
    (evento) => {
      const link = (evento.target as Element | null)?.closest?.('a');
      if (!link || !link.href.startsWith(PRODUCT_CONFIG.checkoutUrl)) return;
      link.href = comParametrosDoAnuncio(link.href);
      window.fbq?.('trackCustom', 'CliqueCheckout');
    },
    true,
  );
}
