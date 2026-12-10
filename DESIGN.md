---
name: Seu Editor
description: Edição de vídeo profissional dentro do agente de IA, marcada a lápis de montador.
colors:
  pencil: "#d3281c"
  pencil-deep: "#a81d13"
  pencil-light: "#f2705f"
  paper: "#f1f0eb"
  sheet: "#fbfaf7"
  ink: "#16130f"
  ink-soft: "#4a453e"
  film: "#1c1915"
  film-line: "#2e2a24"
  tape: "#e6dcc3"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(50px, 8vw, 96px)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 68"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(46px, 6vw, 80px)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 68"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "30px"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 68"
  body:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "17px"
    fontWeight: 450
    lineHeight: 1.55
    fontVariation: "'wdth' 100"
  body-lead:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "20px"
    fontWeight: 450
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
  timecode:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.02em"
    fontFeature: "'tnum'"
  marker:
    fontFamily: "Permanent Marker, Archivo, cursive"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.01em"
rounded:
  frame: "2px"
  inset: "3px"
  chip: "4px"
  mark: "5px"
  sheet: "6px"
  seal: "9999px"
spacing:
  gutter: "20px"
  gutter-sm: "28px"
  container: "1160px"
  header: "64px"
  section: "80px"
  section-sm: "112px"
components:
  button-pencil:
    backgroundColor: "{colors.pencil}"
    textColor: "#ffffff"
    typography: "{typography.body}"
    rounded: "{rounded.sheet}"
    padding: "16px 26px"
  button-pencil-hover:
    backgroundColor: "{colors.pencil-deep}"
    textColor: "#ffffff"
  button-pencil-big:
    backgroundColor: "{colors.pencil}"
    textColor: "#ffffff"
    rounded: "{rounded.sheet}"
    padding: "19px 30px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "16px 26px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-nav:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.mark}"
    padding: "8px 16px"
  button-nav-hover:
    backgroundColor: "{colors.pencil}"
    textColor: "{colors.paper}"
  sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "44px"
  film-panel:
    backgroundColor: "{colors.film}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sheet}"
    padding: "28px"
  tape-label:
    backgroundColor: "{colors.tape}"
    textColor: "{colors.ink}"
    typography: "{typography.marker}"
    padding: "7px 12px 6px"
  value-chip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.timecode}"
    rounded: "{rounded.inset}"
    padding: "2px 8px"
---

# Design System: Seu Editor

## Overview

**Creative North Star: "O Lápis do Montador"**

O Seu Editor é o montador que marca o seu bruto a lápis: risca o que sai, circula o que fica. A página é uma mesa de montagem iluminada: papel fotográfico branco-acinzentado como fundo, tinta quase preta para o texto, faixas escuras de negativo perfurado separando as seções, e um único vermelho de lápis dermatográfico fazendo todas as marcas de decisão. Nada brilha, nada é neon; o que dá vida é o gesto à mão (círculo, X de corte, tique, sublinhado) desenhado por cima de uma tipografia condensada e pesada, de letreiro de lata de filme.

A densidade é de folha de contato: blocos claros e generosos em papel, interrompidos por painéis de filme escuros onde moram as demonstrações. Os objetos físicos do ofício (folha sobre a mesa, fita crepe escrita a pincel atômico, perfuração de negativo, minutagem) são o vocabulário visual; cada um aparece onde faria sentido numa ilha de edição real, nunca como enfeite solto.

O mundo recusa explicitamente o padrão da categoria: fundo escuro com um acento neon, gradiente roxo, glass, preto e dourado de lançamento.

**Key Characteristics:**
- Papel claro, tinta quase preta e um só vermelho de lápis.
- Display Archivo condensado (wdth 68), peso 800, em caixa alta.
- Marcas de lápis em SVG desenhadas ao carregar (círculo, X, tique, sublinhado).
- Faixas de negativo com perfuração como divisórias e molduras.
- Folhas com sombra macia real; filme sem sombra decorativa.
- Mono apenas para minutagem e medidas; Permanent Marker apenas em fita e anotações a lápis.

## Colors

Uma paleta de ilha de edição: papel, tinta, filme e um único lápis vermelho que faz todo o trabalho de destaque.

### Primary
- **Vermelho Lápis Dermatográfico** (pencil): o único acento. CTAs principais, traços de lápis (círculo, X, tique, sublinhado), ícones de garantia, playhead e barras de progresso, foco, seleção de texto, o selo de garantia e a faixa de fecho inteira.
- **Lápis Pressionado** (pencil-deep): estado hover/pressão do botão vermelho e tom da sombra colorida do CTA. Não é um segundo acento.
- **Lápis Sobre Filme** (pencil-light): o mesmo lápis clareado para manter contraste sobre fundo de filme (tiques e avisos dentro dos painéis escuros). Nunca usado sobre papel.

### Neutral
- **Papel Fotográfico** (paper): fundo da página, texto sobre filme, barra de navegação translúcida (90% + blur).
- **Folha** (sheet): superfície de folha elevada sobre o papel (cartão da oferta).
- **Tinta** (ink): texto principal, botão da navegação, botão secundário, chips de valor, cor do `theme-color`.
- **Tinta Diluída** (ink-soft): subtítulos, texto de apoio, legendas sob quadros, metadados.
- **Negativo** (film): faixas de negativo, painéis de demonstração, cartão do Seu Editor no comparativo, seção da oferta, rodapé.
- **Fio de Negativo** (film-line): separadores verticais dentro da faixa de negativo.
- **Fita Crepe** (tape): somente o fundo das etiquetas de fita.

Bordas e divisores sobre papel são tinta com opacidade (10% a 15%; tracejado a 25%). Sobre filme, papel/branco com opacidade (10% a 15%).

### Named Rules
**The One Pencil Rule.** Existe um único acento: o vermelho de lápis. pencil-deep e pencil-light são estados do mesmo lápis, não cores novas. Nenhum segundo matiz entra na interface (as cores dentro dos cards de template são conteúdo do cliente, não sistema).

**The Decision Mark Rule.** O vermelho marca decisão: o que fica (círculo, tique), o que sai (X, riscado), e a ação (comprar). Se um elemento vermelho não é decisão nem ação, ele está errado.

## Typography

**Display Font:** Archivo variável, condensado (wdth 68), peso 800 (com system-ui)
**Body Font:** Archivo, largura normal (wdth 100), peso 450 (com system-ui, -apple-system)
**Label/Mono Font:** JetBrains Mono 500/700 (com ui-monospace), só para minutagem e medidas
**Anotação:** Permanent Marker (com Archivo), só para fita crepe e anotações a lápis

**Character:** Uma única família em duas larguras: o letreiro condensado de lata de filme em cima, o texto corrido largo e calmo embaixo. Mono e pincel atômico são ferramentas do montador, usadas só quando o montador as usaria.

### Hierarchy
- **Display** (800, 50px a 96px, 0.94, caixa alta, wdth 68): só a headline do herói.
- **Headline** (800, 46px / 64px / 80px, 0.94, caixa alta): títulos de seção (h2). A faixa de fecho sobe até 92px; o título da oferta usa 48px / 68px.
- **Title** (800, 24px a 48px, 0.94 a 0.98, caixa alta): h3 de cartões e blocos (30px no comparativo, 28px na garantia).
- **Faixa de negativo** (display 22px / 26px): itens da faixa rolante.
- **Body** (450, 17px, 1.55): texto corrido; respostas de FAQ até 64ch.
- **Body lead** (450, 18px a 20px, 1.5, ink-soft): subtítulos sob headlines, até 46ch a 58ch.
- **Label** (500 a 600, 13px a 14px, ink-soft): plataformas, garantias, legendas sob quadros.
- **Timecode** (JetBrains Mono 500/700, 11px a 17px, tabular, 0.02em): minutagem (00:00:04:12), números de borda (01A), formatos (9:16 · 60fps), valores e medidas.
- **Marker** (Permanent Marker 400, 13px a 17px): fita crepe e anotações a lápis em vermelho ("seu pedido:", "o que vem no pacote:").

### Named Rules
**The Timecode-Only Mono Rule.** JetBrains Mono aparece apenas em dados de tempo ou medida: minutagem, número de borda, formato, preço/valor tabulado. Nunca em rótulo, botão, título ou texto de interface.

**The Marker Is a Hand Rule.** Permanent Marker é a mão de alguém escrevendo: em fita crepe colada num objeto ou como anotação a lápis vermelho dentro de uma folha. Nunca em título, parágrafo ou botão.

**The Condensed Caps Rule.** Todo título usa o display condensado em caixa alta com `text-wrap: balance`; nunca Archivo em largura normal para títulos.

## Layout

Contêiner único centrado de 1160px com respiro lateral de 20px (28px a partir de 640px). Seções em papel respiram 80px em cima e embaixo (112px a partir de 640px); a oferta e o fecho seguem a mesma ordem de grandeza (96px a 128px). Cabeçalho fixo de 64px, translúcido, com `scroll-margin-top` de 64px nas âncoras.

Composições em duas colunas assimétricas no desktop (herói 1.2fr / 0.8fr; FAQ 0.72fr / 1.28fr com o título fixo à esquerda), empilhando em uma coluna abaixo de lg. Blocos de texto são limitados por medida (34ch a 64ch), não por largura de coluna. A faixa de negativo atravessa a largura total da viewport, fora do contêiner. O ritmo alterna papel e filme: papel para argumento, filme para demonstração e oferta.

## Elevation & Depth

Profundidade física e econômica: o papel é plano, a folha sobre ele tem uma sombra macia de verdade, os painéis de filme pesam com uma sombra longa e difusa, e o botão vermelho tem uma sombra colorida curta com aresta interna como se fosse uma tecla. Nada de brilho, glow neon ou sombra dura deslocada.

### Shadow Vocabulary
- **Folha sobre a mesa** (`box-shadow: 0 1px 1px rgb(22 19 15 / 0.04), 0 10px 28px -14px rgb(22 19 15 / 0.22)`): toda folha em papel claro.
- **Filme pesado** (`box-shadow: 0 30px 60px -30px rgb(22 19 15 / 0.6)`): quadro 9:16 do herói e cartão escuro do comparativo (variação 28px / 56px).
- **Tecla de lápis** (`box-shadow: inset 0 -2px 0 rgb(0 0 0 / 0.18), 0 10px 22px -10px rgb(168 29 19 / 0.65)`): botão vermelho em repouso; cresce no hover e vira afundamento interno no active.
- **Fita** (`box-shadow: 0 1px 2px rgb(22 19 15 / 0.18)`): a fita crepe mal desgrudando do suporte.

### Named Rules
**The Real Paper Rule.** Uma sombra só existe se o objeto físico a teria: folha, filme, tecla, fita. Elementos dentro de uma folha ou de um painel de filme são planos.

## Shapes

Cantos de objeto de escritório, nunca de app: 6px para folhas, painéis de filme e botões; 5px para a marca e o botão da navegação; 4px para controles e chips; 3px para quadros internos e chips de valor; 2px para miniaturas de quadro. Círculo completo só para o selo de garantia carimbado, pontos de estado e barras de onda. As formas orgânicas vêm do lápis: traços SVG com pontas arredondadas, levemente tortos, e pequenas rotações (fita a -1.5°, selo a -6°, cartão de pedido a -0.6°). A perfuração do negativo é um padrão SVG de retângulos de 7 × 10px com raio 1.6px, a cada 20px.

## Components

### Buttons
Teclas firmes, quentes, sem cerimônia.
- **Shape:** cantos levemente arredondados (6px); nav com 5px.
- **Primary (lápis):** fundo vermelho lápis, texto branco, Archivo 700 a 17px, 16px × 26px; versão grande 19px com 19px × 30px. Seta à direita (lucide, traço 2.5).
- **Hover / Focus:** escurece para pencil-deep, sobe 1px, sombra cresce (0.2s, `cubic-bezier(0.16, 1, 0.3, 1)`); active desce 1px e afunda. Foco: contorno de 2px em lápis com 3px de offset.
- **Ghost:** transparente com contorno interno de 1.5px em tinta; no hover vira tinta cheia com texto papel.
- **Nav:** tinta cheia, 14px semibold, 8px × 16px; no hover vira lápis.
- **Sobre a faixa vermelha de fecho:** o botão inverte para tinta com texto papel (hover: branco com texto tinta), porque vermelho sobre vermelho some.
- **Link de texto:** sublinhado de 2px em tinta a 30%, offset 4px, que vira lápis no hover.

### Cards / Containers
- **Folha:** fundo sheet, borda de 1px em tinta a 10%, raio 6px, sombra de folha, padding 28px a 44px.
- **Painel de filme:** fundo film, texto papel, raio 6px, sombra de filme pesado, padding 24px a 28px. Divisores internos em branco a 15%.
- **Linha de pacote:** lista com divisores em tinta a 12%, tique de lápis à esquerda e chip de valor à direita (mono, tinta cheia, raio 3px; itens não inclusos em tinta a 50% riscados em lápis).

### Navigation
Barra fixa de 64px em papel a 90% com blur e fio inferior em tinta a 10%. Marca à esquerda (quadradinho de tinta com um quadro e um risco de lápis + "SEU EDITOR" em display 25px), botão de tinta à direita. Sem menu; a página é uma só ação.

### Faixa de Negativo (assinatura)
Faixa de filme de largura total com uma fileira de perfurações em cima e outra embaixo (12px de altura, papel a 90%), e entre elas itens em display 22px / 26px rolando a 40s, cada um precedido de um número de borda em mono 11px a 40% ("01A") e separado por um fio vertical film-line. Pausa no hover; para com `prefers-reduced-motion`.

### Quadro em Tira de Filme (assinatura)
Quadro 9:16 dentro de uma tira de filme vertical com perfurações nos dois lados, raio 6px por fora e 3px por dentro. É o suporte das demonstrações; uma fita crepe pode ser colada na borda superior.

### Marcas de Lápis (assinatura)
SVGs em vermelho lápis com pontas arredondadas: círculo em volta da palavra que fica, X sobre o quadro que sai, tique no que está incluso, sublinhado ondulado em texto corrido, risco em preço âncora. Círculo e X são desenhados ao carregar (traço animado de 0.9s com atraso escalonado); tique e sublinhado são estáticos.

### Fita Crepe
Etiqueta em fita (fundo tape, Permanent Marker 15px, 7px × 12px × 6px, rotação de -1.5°, bordas laterais desfiadas por máscara, sombra de fita). É rótulo de objeto: colada na borda de um quadro, de uma folha ou de um cartão, nomeando aquele objeto.

### FAQ
Itens `details` separados por fios de tinta a 14%; pergunta em 17px / 19px semibold que vira lápis no hover; o "+" gira 45° e fica vermelho quando aberto.

## Do's and Don'ts

### Do:
- **Do** usar o vermelho lápis (#d3281c) como único acento, reservado a decisão (círculo, X, tique, riscado) e ação (CTA).
- **Do** escrever títulos em Archivo condensado (wdth 68), 800, caixa alta, line-height 0.94.
- **Do** usar JetBrains Mono apenas para minutagem, número de borda, formato e valores tabulados.
- **Do** colar a fita crepe num objeto (quadro, folha, cartão) para nomeá-lo.
- **Do** alternar papel para argumento e filme para demonstração, com a faixa de negativo perfurada como divisória.
- **Do** dar sombra apenas a objetos físicos: folha, filme, tecla, fita.
- **Do** usar os vídeos reais de antes/depois como prova e manter dados de demo genéricos e verdadeiros.
- **Do** respeitar `prefers-reduced-motion`: marquees, ondas e traços param e os traços aparecem completos.

### Don't:
- **Don't** usar fundo escuro com acento neon, gradiente roxo, glass, ou preto e dourado.
- **Don't** introduzir um segundo matiz de acento na interface.
- **Don't** usar fita crepe ou Permanent Marker como eyebrow ou kicker acima de um título.
- **Don't** colocar rótulos pequenos em caixa alta acima de títulos de seção.
- **Don't** usar mono em rótulos, botões ou texto de interface.
- **Don't** inventar métricas de desempenho, número de alunos ou depoimentos nas demonstrações.
- **Don't** usar sombras duras deslocadas, glow ou brilho colorido fora da tecla de lápis.
- **Don't** colocar texto vermelho sobre a faixa vermelha de fecho; ali o botão é tinta.

## Logo

O símbolo do Seu Editor é a **onda da fala**: seis barras arredondadas de alturas diferentes, sempre numa cor só. No papel fica em tinta `#16130F`, no fundo escuro em papel `#F1F0EB` e no vermelho em branco. Ao lado do nome, "SEU EDITOR" vai em Archivo condensado 800, caixa alta.

- Componente: `LogoSymbol` / `Wordmark` em `src/components/marks.tsx`.
- Ícone da aba: `public/favicon.svg`.
- Arquivos da marca: `marca/simbolo.svg` e as fotos de perfil 1080×1080 `marca/instagram-{escuro,claro,vermelho}.png`.
- Não colocar traço ou detalhe de outra cor dentro do símbolo.
