/**
 * Configuração central do produto Seu Editor.
 * Substitua os campos marcados com [EDITAR] pelos dados reais de lançamento
 * (preço, link de checkout e URLs de vídeos MP4).
 */

export const PRODUCT_CONFIG = {
  brandName: 'SEU EDITOR',
  tagline: 'Curso + Pacote Seu Editor + Templates de Edição de Vídeo com IA',
  topBarText: 'OFERTA DE LANÇAMENTO · ACESSO IMEDIATO AO SEU EDITOR + CURSO + TEMPLATES',
  checkoutUrl: 'https://pay.cakto.com.br/8npkt85_1441138',
  anchorPrice: 'R$ 437', // [EDITAR] Preço âncora real
  priceCash: 'R$ 57,80',
  priceInstallments: 'ou 12x de R$ 5,97 no cartão',
  guaranteeDays: 7,
  // [EDITAR] Vídeos de exemplo: troque pelas URLs dos MP4s definitivos.
  // heroVideoUrl é o vídeo editado do herói;
  // heroBeforeVideoUrl é o bruto do mesmo vídeo (deixe '' para esconder o botão Bruto/Editado).
  heroVideoUrl: '/videos/depois/02-animacao-fala.mp4',
  heroBeforeVideoUrl: '/videos/antes/02-animacao-fala.mp4',
  // Vídeo que o Claude devolve na conversa de demonstração: o estilo Montador (o desta página).
  chatResultVideoUrl: '/videos/estilos/montador.mp4',
  chatResultPosterUrl: '/videos/estilos/montador.jpg',
};

/** Preço à vista como número, para as contas da página. */
export const PRICE_CASH_NUMBER =
  parseFloat(PRODUCT_CONFIG.priceCash.replace(/[^\d,]/g, '').replace(',', '.')) || 0;

export interface VideoShowcaseStyle {
  id: string;
  num: string;
  shortLabel: string;
  title: string;
  category: string;
  headline: string;
  subtitle: string;
  prompt: string;
  benefits: string[];
  beforeTag: string;
  beforeCaption: string;
  afterTag: string;
  afterHighlight: string;
  afterCaption: string;
  // [EDITAR] Cole aqui as URLs dos seus MP4s reais de antes e depois
  beforeVideoUrl: string;
  afterVideoUrl: string;
}

export const VIDEO_SHOWCASE_STYLES: VideoShowcaseStyle[] = [
  {
    id: 'corte',
    num: '01',
    shortLabel: 'Sem pausa',
    title: 'Sem pausa nem erro',
    category: 'Corte',
    headline: 'GRAVE DO SEU JEITO. O SEU EDITOR CORTA O RESTO.',
    subtitle: 'Silêncio, gagueira e frase repetida saem sozinhos sem você encostar na linha do tempo.',
    prompt: '“Corta todas as pausas, erros e respirações longas pra deixar no ritmo de Reels.”',
    benefits: [
      'Remove silêncios e regravações automaticamente',
      'Mantém a fala natural e com ritmo dinâmico',
      'Economiza até 2 horas de corte manual por vídeo',
    ],
    beforeTag: '0:38 · 9 pausas',
    beforeCaption: '“ééé... calma, deixa eu falar de novo... hoje eu quero mostrar...”',
    afterTag: '0:19 · Corte seco',
    afterHighlight: '9 PAUSAS REMOVIDAS',
    afterCaption: 'HOJE EU QUERO TE MOSTRAR ISSO.',
    beforeVideoUrl: '/videos/antes/01-sem-pausa.mp4',
    afterVideoUrl: '/videos/depois/01-sem-pausa.mp4',
  },
  {
    id: 'animacao',
    num: '02',
    shortLabel: 'Animação',
    title: 'Animação na fala',
    category: 'Motion',
    headline: 'O QUE VOCÊ FALA APARECE NA TELA.',
    subtitle: 'Números, listas e comparações entram animados no segundo exato em que você cita cada ponto.',
    prompt: '“Coloca cards animados com os 3 números e resultados que eu citei na fala.”',
    benefits: [
      'Transforma dados e listas em cards visuais na hora',
      'Segura a atenção nos primeiros segundos do vídeo',
      'Sincronizado com efeitos sonoros na batida certa',
    ],
    beforeTag: 'Só rosto falando',
    beforeCaption: '“...nosso faturamento subiu 3 vezes nos últimos 30 dias...”',
    afterTag: 'Motion + SFX',
    afterHighlight: '3× FATURAMENTO EM 30 DIAS',
    afterCaption: 'RESULTADO SALTA NA TELA.',
    beforeVideoUrl: '/videos/antes/02-animacao-fala.mp4',
    afterVideoUrl: '/videos/depois/02-animacao-fala.mp4',
  },
  {
    id: 'fundo',
    num: '03',
    shortLabel: 'Fundo novo',
    title: 'Fundo novo',
    category: 'Composição',
    headline: 'GRAVOU NO QUARTO? NINGUÉM VAI SABER.',
    subtitle: 'O Seu Editor recorta você do cenário original e coloca um fundo limpo com a cara da sua marca.',
    prompt: '“Recorta meu fundo e coloca um cenário escuro limpo com a identidade da minha marca.”',
    benefits: [
      'Recorte limpo sem precisar de tela verde (chroma key)',
      'Visual de estúdio gravando de qualquer lugar',
      'Padroniza todos os vídeos do seu perfil ou empresa',
    ],
    beforeTag: 'Cenário comum',
    beforeCaption: 'Fundo bagunçado, iluminação sem contraste e sem identidade.',
    afterTag: 'Estúdio IA',
    afterHighlight: 'FUNDO RECORTADO',
    afterCaption: 'VISUAL DE ESTÚDIO EM 1 COMANDO.',
    beforeVideoUrl: '/videos/antes/03-fundo-novo.mp4',
    afterVideoUrl: '/videos/depois/03-fundo-novo.mp4',
  },
  {
    id: 'print',
    num: '04',
    shortLabel: 'Print na tela',
    title: 'Print na hora certa',
    category: 'Composição',
    headline: 'FALOU DO SITE OU PROVA? ELE APARECE.',
    subtitle: 'Prints, páginas, depoimentos ou fotos entram com zoom suave no momento exato da sua fala.',
    prompt: '“Quando eu falar do resultado do cliente, sobe o print na metade de cima da tela.”',
    benefits: [
      'Provas e prints entram sincronizados com o assunto',
      'Enquadramento inteligente sem tampar o seu rosto',
      'Aumenta a credibilidade em anúncios e conteúdos',
    ],
    beforeTag: 'Sem prova visual',
    beforeCaption: '“...como você pode ver no print que o cliente mandou ontem...”',
    afterTag: 'Print + Zoom',
    afterHighlight: '+142 VENDAS NO PIX',
    afterCaption: 'PROVA NA HORA EXATA DA FALA.',
    beforeVideoUrl: '/videos/antes/04-print-hora-certa.mp4',
    afterVideoUrl: '/videos/depois/04-print-hora-certa.mp4',
  },
  {
    id: 'icones',
    num: '05',
    shortLabel: 'Ícones',
    title: 'Ícones na fala',
    category: 'Motion',
    headline: 'A PALAVRA VIRA ÍCONE NO RITMO DA VOZ.',
    subtitle: 'Ícones, setas e selos aparecem no tempo da sua fala para guiar o olho de quem está assistindo.',
    prompt: '“Adiciona ícones animados e selos nos momentos-chave que eu destaco.”',
    benefits: [
      'Deixa explicações complexas fáceis de entender',
      'Visual dinâmico sem poluir a tela',
      'Ritmo visual de canal profissional de YouTube e Reels',
    ],
    beforeTag: 'Tela estática',
    beforeCaption: 'Vídeo parado sem apoio visual enquanto você explica os passos.',
    afterTag: 'Ícones em sync',
    afterHighlight: 'PASSO 1 → PASSO 3',
    afterCaption: 'CADA IDEIA GANHA DESTAQUE.',
    beforeVideoUrl: '/videos/antes/05-icones-fala.mp4',
    afterVideoUrl: '/videos/depois/05-icones-fala.mp4',
  },
  {
    id: 'legenda',
    num: '06',
    shortLabel: 'Legenda',
    title: 'Legenda que prende',
    category: 'Lettering',
    headline: 'A PALAVRA FORTE SALTA NA TELA.',
    subtitle: 'Legenda dinâmica palavra por palavra com destaque de cor e tamanho nas palavras que realmente importam.',
    prompt: '“Aplica legenda viral palavra por palavra destacando em amarelo as palavras fortes.”',
    benefits: [
      'Funciona mesmo com quem assiste no mudo',
      'Destaque automático nas palavras de maior impacto',
      'Mais de 15 estilos prontos personalizáveis',
    ],
    beforeTag: 'Legenda padrão',
    beforeCaption: 'legenda pequena branca sem destaque que ninguém consegue ler',
    afterTag: 'Legenda Viral',
    afterHighlight: 'PALAVRA POR PALAVRA',
    afterCaption: 'IMPOSSÍVEL PARAR DE LER.',
    beforeVideoUrl: '/videos/antes/06-legenda-prende.mp4',
    afterVideoUrl: '/videos/depois/06-legenda-prende.mp4',
  },
];

export interface StyleDemo {
  id: string;
  name: string;
  niche: string;
  /** O que o roteiro de demonstração fala (vira o título do card). */
  pitch: string;
  bg: string;
  ink: string;
  accent: string;
  onAccent?: string;
  /** Vídeo de demonstração sem áudio (deixe '' enquanto não houver: o card mostra só as cores). */
  videoUrl: string;
  posterUrl: string;
}

/** Estilos que já têm vídeo em public/videos/estilos/<id>.mp4 (e o pôster <id>.jpg). */
const STYLE_VIDEOS_READY = new Set(['montador', 'dinamico-creator', 'editorial', 'pop-cor', 'tech-mono', 'estudio-noir', 'pregao', 'prontuario', 'autos', 'caderno-de-receita', 'placar', 'planta-baixa', 'lousa', 'sessao']);

const demo = (id: string) =>
  STYLE_VIDEOS_READY.has(id)
    ? { videoUrl: `/videos/estilos/${id}.mp4`, posterUrl: `/videos/estilos/${id}.jpg` }
    : { videoUrl: '', posterUrl: '' };

/** Os 14 estilos do Seu Editor, na ordem da vitrine. Cada vídeo usa a mesma gravação de fundo. */
export const STYLE_DEMOS: StyleDemo[] = [
  { id: 'montador', name: 'Montador', niche: 'O estilo desta página · processo e bastidor', pitch: 'Grava, pede, publica', bg: '#F1F0EB', ink: '#16130F', accent: '#D3281C', onAccent: '#FFFFFF', ...demo('montador') },
  { id: 'dinamico-creator', name: 'Dinâmico / Creator', niche: 'Dicas, humor, react e desafios', pitch: 'Seu Reels morre em 3 segundos', bg: '#0A0A0F', ink: '#FFFFFF', accent: '#FFE14D', ...demo('dinamico-creator') },
  { id: 'editorial', name: 'Editorial', niche: 'Negócios, design, moda e alto padrão', pitch: 'O que faz um ambiente parecer caro', bg: '#0E2A1F', ink: '#F3EBD8', accent: '#D2AC5B', ...demo('editorial') },
  { id: 'pop-cor', name: 'Pop / Cor', niche: 'Criadores, tendências, beleza e listas', pitch: '3 apps que salvaram meu conteúdo', bg: '#F3F1EA', ink: '#111111', accent: '#C8F031', ...demo('pop-cor') },
  { id: 'tech-mono', name: 'Tech / Mono', niche: 'Tecnologia, IA, apps e tutoriais', pitch: 'E-mail no piloto automático', bg: '#F2F1EE', ink: '#16161A', accent: '#D4552B', onAccent: '#FFFFFF', ...demo('tech-mono') },
  { id: 'estudio-noir', name: 'Estúdio Noir', niche: 'História pessoal, carreira e virada', pitch: 'Larguei um salário de 8 mil', bg: '#0B0B0C', ink: '#FFFFFF', accent: '#FF2A2A', onAccent: '#FFFFFF', ...demo('estudio-noir') },
  { id: 'pregao', name: 'Pregão', niche: 'Finanças, investimentos e economia', pitch: 'R$ 200 por mês em 20 anos', bg: '#0A0A0A', ink: '#F2F2F2', accent: '#FFB000', ...demo('pregao') },
  { id: 'prontuario', name: 'Prontuário', niche: 'Médicos, dentistas e saúde', pitch: '12 por 8 é pressão normal?', bg: '#FBF7F3', ink: '#1D2528', accent: '#1F7A6B', onAccent: '#FFFFFF', ...demo('prontuario') },
  { id: 'autos', name: 'Autos', niche: 'Advogados, contadores e direitos', pitch: 'Comprou online e se arrependeu?', bg: '#F3EEE2', ink: '#1A1A1A', accent: '#FFE45C', ...demo('autos') },
  { id: 'caderno-de-receita', name: 'Caderno de Receita', niche: 'Receitas, confeitaria e cozinha', pitch: 'Bolo de caneca em 3 minutos', bg: '#FFF8EC', ink: '#3B2A20', accent: '#E4572E', onAccent: '#FFFFFF', ...demo('caderno-de-receita') },
  { id: 'placar', name: 'Placar', niche: 'Treino, corrida, lutas e esporte', pitch: '4 séries de 12', bg: '#0B0B0B', ink: '#FFFFFF', accent: '#FFD400', ...demo('placar') },
  { id: 'planta-baixa', name: 'Planta Baixa', niche: 'Imóveis, arquitetura e obra', pitch: '42 metros que parecem o dobro', bg: '#EDE6D6', ink: '#2B2B2B', accent: '#C65D3B', onAccent: '#FFFFFF', ...demo('planta-baixa') },
  { id: 'lousa', name: 'Lousa', niche: 'Aulas, concursos, ENEM e idiomas', pitch: 'Crase em 30 segundos', bg: '#2E4A3B', ink: '#F2F0E6', accent: '#F4D35E', ...demo('lousa') },
  { id: 'sessao', name: 'Sessão', niche: 'Psicologia, terapia e bem-estar', pitch: 'Aquele aperto antes de dormir', bg: '#EFE6DA', ink: '#3E3A36', accent: '#C08A6B', onAccent: '#FFFFFF', ...demo('sessao') },
];

export const COURSE_LESSONS = [
  { num: '01', title: 'Ambiente pronto em 5 minutos', desc: 'Instalação passo a passo do pacote .zip no Claude Code, Codex ou Antigravity.' },
  { num: '02', title: 'Seu primeiro corte automático', desc: 'Do vídeo bruto do celular ao corte seco sem pausas, gagueiras ou erros.' },
  { num: '03', title: 'Custos de IA sob controle', desc: 'Como rodar tudo no plano que você já assina sem gastar com créditos extras.' },
  { num: '04', title: 'Legendas virais que prendem', desc: 'Aplicando os +15 presets de legenda com destaque na palavra forte.' },
  { num: '05', title: 'Motion, prints e ícones na fala', desc: 'Sincronizando elementos visuais e provas no segundo exato da sua voz.' },
  { num: '06', title: 'Templates com a cara da sua marca', desc: 'Personalizando cores, fontes e identidade visual em 2 minutos.' },
  { num: '07', title: 'Capas e thumbnails de alto CTR', desc: 'Gerando capas chamativas automaticamente junto com cada vídeo.' },
  { num: '08', title: 'Escala para anúncios e Reels', desc: 'Criando variações de criativos e conteúdos semanais em lote.' },
];

export const OFFER_STACK = [
  { item: 'Curso Completo Seu Editor (da instalação ao vídeo publicado)', value: 'R$ 147', included: false },
  { item: 'Pacote Completo Seu Editor (Claude Code, Codex e Antigravity)', value: 'R$ 120', included: false },
  { item: '14 Estilos de Edição Prontos, um para cada nicho (editáveis com suas cores)', value: 'R$ 45', included: false },
  { item: '+15 Presets de Legenda Viral de Alta Retenção', value: 'R$ 25', included: false },
  { item: 'Bônus 1: Gerador Automático de Capas & Thumbnails', value: 'R$ 40', included: false },
  { item: 'Bônus 2: Biblioteca com +250 Animações e +30 Efeitos Sonoros', value: 'R$ 40', included: false },
  { item: 'Bônus 3: Guia de Prompts Copiar & Colar por Formato', value: 'R$ 20', included: false },
  { item: 'Acesso vitalício ao Seu Editor, curso e templates', value: 'Incluído', included: true },
  { item: 'Atualizações do Seu Editor e novos templates sem pagar de novo', value: 'Incluído', included: true },
];

export const FAQ_ITEMS = [
  {
    q: 'Preciso saber programar ou usar terminal?',
    a: 'Não. Nas aulas você vê o passo a passo exato de arrastar o arquivo seueditor.zip para o seu agente e colar o comando em português para instalar. Depois disso, você só envia o vídeo e descreve o que quer em português normal.',
  },
  {
    q: 'Preciso saber editar vídeo antes?',
    a: 'Zero necessidade. O Seu Editor existe exatamente para quem não quer perder horas aprendendo linha do tempo, keyframes ou plugins em Premiere e CapCut.',
  },
  {
    q: 'Quais ferramentas de IA são compatíveis?',
    a: 'O Seu Editor foi desenhado e testado para rodar diretamente no Claude Code, Codex e Antigravity, direto no seu computador.',
  },
  {
    q: 'Preciso pagar ferramentas extras de edição ou créditos por vídeo?',
    a: 'Não precisa assinar nenhum editor novo nem comprar créditos de render por vídeo. Você paga o Seu Editor uma única vez e roda usando o plano de IA que já utiliza (como Claude Pro ou ChatGPT Plus).',
  },
  {
    q: 'O que o Seu Editor NÃO faz? (Transparência total)',
    a: 'Ele não gera vídeos cinematográficos do zero sem você gravar (tipo Sora/Veo). Ele pega o vídeo que você gravou no celular ou câmera (ou gravação de tela) e faz toda a edição profissional: corte de pausas, legenda viral, composição, prints, motion e capa.',
  },
  {
    q: 'Como o Seu Editor funciona por dentro?',
    a: 'Ele é um pacote pronto de instruções, regras de ritmo e ferramentas de renderização que você instala no seu agente de IA. Sem o Seu Editor, a IA chuta como cortar e legendar; com o Seu Editor, ela executa o fluxo profissional na ordem certa.',
  },
  {
    q: 'Posso personalizar com as cores e fontes da minha marca?',
    a: 'Sim. Você recebe 14 estilos de edição prontos, um para cada nicho, e nas aulas aprende em 2 minutos a trocar paleta, tipografia e estilo de legenda para todos os seus vídeos saírem com a identidade visual da sua marca.',
  },
  {
    q: 'Posso usar para editar vídeos de clientes ou anúncios da minha empresa?',
    a: 'Sim! Os vídeos gerados são 100% seus. Você pode usar nos seus perfis, criativos de tráfego pago ou até oferecer edição ágil para clientes.',
  },
  {
    q: 'Quando eu recebo o acesso e como funciona a garantia?',
    a: 'O acesso é imediato após a confirmação do pagamento. Você entra, assiste às aulas, instala o Seu Editor e testa com seus próprios vídeos. Se dentro de 7 dias achar que não é para você, basta solicitar o reembolso e devolvemos 100% do valor.',
  },
];
