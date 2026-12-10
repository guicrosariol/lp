import type { ReactNode } from 'react';
import { PRODUCT_CONFIG } from '../config/product';

/** Círculo feito a lápis dermatográfico em volta do conteúdo. */
export function PencilCircle({
  children,
  delay = 0.4,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`relative inline-block whitespace-nowrap mx-[0.12em] ${className}`}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -left-[9%] -top-[26%] w-[118%] h-[152%] overflow-visible"
      >
        <path
          className="pencil-stroke draw"
          style={{ ['--len' as string]: 1150, ['--delay' as string]: `${delay}s` }}
          strokeWidth="5"
          vectorEffect="non-scaling-stroke"
          d="M228 9 C 118 2, 22 18, 10 58 C 0 96, 110 116, 214 112 C 318 108, 394 92, 391 56 C 388 20, 300 4, 196 8 C 150 10, 118 14, 96 22"
        />
      </svg>
    </span>
  );
}

/** X riscado a lápis: marca de corte do montador. */
export function PencilX({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      <path
        className="pencil-stroke draw"
        style={{ ['--len' as string]: 140, ['--delay' as string]: `${delay}s` }}
        strokeWidth="7"
        d="M14 16 C 40 42, 60 62, 86 88"
      />
      <path
        className="pencil-stroke draw"
        style={{ ['--len' as string]: 140, ['--delay' as string]: `${delay + 0.18}s` }}
        strokeWidth="7"
        d="M84 12 C 62 38, 38 64, 16 86"
      />
    </svg>
  );
}

/** Tique a lápis: "fica". */
export function PencilTick({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <path
        className="pencil-stroke"
        strokeWidth="3"
        d="M3.5 13.5 C 6 15.5, 8 17.5, 9.5 20 C 12.5 13, 16 8, 21 3.5"
      />
    </svg>
  );
}

/** Perfuração de negativo, desenhada como SVG repetido. */
export function Sprockets({
  vertical = false,
  className = '',
  color = '#F1F0EB',
}: {
  vertical?: boolean;
  className?: string;
  color?: string;
}) {
  const id = vertical ? 'spk-v' : 'spk-h';
  return (
    <svg aria-hidden="true" className={className} width="100%" height="100%">
      <defs>
        {vertical ? (
          <pattern id={id} width="12" height="20" patternUnits="userSpaceOnUse">
            <rect x="2.5" y="5" width="7" height="10" rx="1.6" fill={color} />
          </pattern>
        ) : (
          <pattern id={id} width="20" height="12" patternUnits="userSpaceOnUse">
            <rect x="5" y="2.5" width="10" height="7" rx="1.6" fill={color} />
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Barras do símbolo (onda da fala), em coordenadas 0–100. */
export const LOGO_BARS = [
  { x: 10, h: 24 },
  { x: 24, h: 52 },
  { x: 38, h: 36 },
  { x: 52, h: 64 },
  { x: 66, h: 40 },
  { x: 80, h: 20 },
];

/** Símbolo do Seu Editor: a onda da sua fala. */
export function LogoSymbol({ className = '', color = 'currentColor' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {LOGO_BARS.map((b) => (
        <rect key={b.x} x={b.x} y={50 - b.h / 2} width="10" height={b.h} rx="5" fill={color} />
      ))}
    </svg>
  );
}

/** Marca: símbolo + "SEU EDITOR". */
export function Wordmark({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${dark ? 'text-paper' : 'text-ink'}`}
      aria-label={PRODUCT_CONFIG.brandName}
    >
      <LogoSymbol className="w-9 h-9 -ml-1" />
      <span aria-hidden="true" className="font-display text-[25px] leading-none pt-0.5">
        SEU EDITOR
      </span>
    </span>
  );
}
