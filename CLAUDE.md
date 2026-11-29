# Contexto para o Claude Code

Site pessoal de Geová Araujo: portfólio, blog e CV em três línguas (pt, fr, en).
Público principal: recrutadores de estágio (verão 2027, energia e sistemas embarcados).
Endereço final: https://geovaaraujo.github.io (repositório público `geovaaraujo.github.io`).

## Sobre mim e como trabalhar comigo

- Responda em português.
- Sei programar bem em C, mas não conheço front-end nem back-end. Quero aprender
  fazendo: entender onde mexer para mudar algo, sem entrar em cada detalhe.
- Antes de uma mudança grande, explique em 2 ou 3 frases o que vai fazer e em quais
  arquivos. Prefiro perguntas de esclarecimento antes de respostas longas.
- Depois de mudar algo, rode `npm run build` para conferir que nada quebrou.
- Não faça `git push` sem eu pedir.

## Decisões já tomadas (não mudar sem perguntar)

- Astro 7, site estático, sem backend. Conteúdo em Markdown (`src/content/`).
- Publicação: GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`) a cada push na `main`.
- Estrutura: `/` = escolha de língua; `/pt/`, `/fr/`, `/en/` = página inicial com
  apresentação curta e projetos em destaque (`featured: true`). Menu: Projetos, Bancada (blog; FR Atelier, EN Lab notes; endereço /blog/), CV, Hobbies.
  Hobbies ficam discretos, numa página à parte.
- CV: página HTML por língua (`src/content/pages/<língua>/cv.md`) + botão de download
  que aparece sozinho se existir `public/cv/cv-<língua>.pdf`. O CV original em LaTeX
  (modelo FortySecondsCV) fica fora deste repositório.
- Visual: fundo marfim `#faf9f5`, texto `#141413`, destaque terracota `#c6613f`.
  Albert Sans nos títulos, Source Serif 4 no texto. Assinatura visual: resposta ao degrau
  de um sistema de 2ª ordem, referência fina + saída terracota (`src/components/Wave.astro`; trocada em 29/11,
  antes era onda quadrada → senoide). Todo o CSS em `src/styles/global.css`.
- Rascunhos (`draft: true`) aparecem em `npm run dev`, nunca no site publicado.
- Traduções de um projeto ou artigo usam o MESMO nome de arquivo nas pastas de cada língua.
- Telefone e data de nascimento não aparecem no site. E-mail só se eu preencher em `src/site.config.ts`.
- O README tem a tabela "Onde mexer".

## Estado atual

- Esqueleto v0.1 pronto e testado: 4 projetos nas 3 línguas (sensores sem fio na EDF,
  conversor flyback quadrático no GPEC, FarmBot no GPAR, filamento de PET), CV, hobbies,
  1 artigo-rascunho no blog.
- Textos escritos a partir do meu CV, ainda sem detalhes novos. Capas dos projetos são
  diagramas provisórios em `src/content/projects/_images/`, para trocar por fotos reais.
- Estágio na EDF: só publicar o que já está no CV até a EDF confirmar o que pode ir para o site.
- 20/11: sessões 01–03 feitas. Projeto em `Documents\Site`; Git assina com o e-mail noreply
  do GitHub. Repositório público, Pages via GitHub Actions. Apresentação da home reescrita
  nas 3 línguas (mais concreta: EDF, flyback, FarmBot) e aprovada em 22/11.
- 22/11: usuário do GitHub trocado de `geova16` para `geovaaraujo`; repositório renomeado
  para `geovaaraujo/geovaaraujo.github.io`; site em https://geovaaraujo.github.io.
- 22/11: sessão 04 feita (4 mudanças visuais testadas e desfeitas). Sessão 05 adiada: vou
  inserir os outros projetos sozinho depois. Sessão 06: projeto 1 = máquina de filamento PET
  (`pet-filament.md`), texto completo em pt.
- 22/11: sessão 07 feita: projeto PET com 5 fotos reais, traduzido para FR e EN e publicado
  nas 3 línguas. O eletrônico foi montado em placa perfurada (não é PCB fabricada).
  `_images/pet-filament/cover.png` (diagrama antigo) não é mais usado.
- 22/11: projetos flyback e EDF retirados do site (`draft: true`; não posso dar detalhes). O
  estágio na EDF continua no CV, sem link "Ver o projeto". Home não cita mais o flyback.
- 22/11: FarmBot reescrito nas 3 línguas a partir do artigo (CC BY 4.0, 4 figuras com crédito).
  Meu papel: teste de corpos estranhos (impressões 3D, visão computacional em Python, participei
  da lógica nova: 40 % → 72,5 %), experimentos, fotos e manutenção da eletrônica. Não construí o robô.
- 22/11: projeto novo `mpc-microgrid` (BE 8, eletiva Smart Grid, Centrale Lille, abril 2026, em
  dupla com Ana Letícia Alves, nota A+) publicado nas 3 línguas com 4 slides. Minha parte: MPC e
  Simulink. Números: diesel 275,8 → 246,5 → 240,6 L/dia (−12,8 %); Δf 0,32 → 0,25 Hz.
- 22/11: bloco 10–12 fechado com 3 projetos (MPC, FarmBot, PET), todos em destaque na home.
  Sem projeto 4 por enquanto; vou adicionar outros depois.
- 22/11: CVs no Overleaf ("CV EN V5 (ENTR)" e "CV FR V5 (ENTR)", modelo FortySecondsCV):
  GitHub trocado para `geovaaraujo`, link do site nos contatos e QR code para o site (pacote
  `qrcode`). No EN o QR fica na barra lateral (seção Portfolio); no FR, que não tinha espaço na
  barra lateral, fica no canto inferior direito. Os dois continuam com 1 página.
- 22/11: página do CV no site revisada nas 3 línguas (seção Projetos com MPC e PET, FarmBot
  atualizado, competências de controle). PDFs `public/cv/cv-fr.pdf` e `cv-en.pdf` publicados
  na versão web (sem telefone e data de nascimento). Sem PDF em português.
  Para gerar a versão web: no Overleaf, linha 66, trocar `\webfalse` por `\webtrue`, recompilar,
  baixar o PDF, copiar para `public/cv/` e voltar para `\webfalse` (versão completa).
- 29/11: título grande da home e link "Código deste site" removidos; capa do MPC trocada pelo
  modelo da bateria no Simulink; skill `escrita-natural` instalada em `.claude/skills/` e usada
  para revisar o texto dos 3 projetos.
- 29/11: sessão 17 feita. Sitemap (`@astrojs/sitemap`) e `public/robots.txt`; imagens de
  compartilhamento em `public/og/og-<língua>.png` (1200×630) ligadas no `Head.astro`; teste no
  celular (375 px) sem problemas; 3 e-mails no rodapé (`emails` em `src/site.config.ts`).
- 29/11: blog renomeado no menu (Bancada / Atelier / Lab notes). Hobbies agora são Fotografia,
  Música (MPB) e Esportes (karatê, natação, corrida, academia), numa página com seções; cada
  seção lista os artigos de `src/content/hobbies/<língua>/` (campo `hobby`). Ainda sem artigos.
  Interesses do CV do site alinhados.
- 29/11: primeiro artigo de hobby publicado nas 3 línguas: `src/content/hobbies/<língua>/camera-recipe.md`
  (fotografia, X-T100 e recipe Classic Chrome, 10 fotos). Eu escrevo; o Claude só corrige gramática e
  manda sugestões de concordância/sentido para eu aprovar. Estilos novos em `global.css`: `.gallery`
  (`--3`, `--2`, `--pair`), `.table-wrap` + tabelas, `.signoff`. O texto da seção Fotografia
  (`pages/<língua>/hobbies.md`) ainda é provisório.
- 29/11: fotos dos artigos abrem ampliadas ao clicar (`src/components/Lightbox.astro`, só nos artigos de hobby).
  Originais em `public/fotos/<pasta>/` (resolução cheia, sem EXIF); no Markdown a imagem leva link para eles.
  Legendas com `<figure>`/`<figcaption>`. Legenda da bicicleta ("Parque à beira do lago") é genérica.
- 29/11: legenda da bicicleta = Parc du Héron. Rascunhos EDF e flyback APAGADOS (não serão usados; o
  estágio na EDF continua só no CV) e capas antigas sem uso removidas. h1 invisível na home (`.visually-hidden`).
  Revisão FR/EN, opiniões e checagem final (sessões 18, 19, 21) feitas e aprovadas. Bancada sem artigos
  por enquanto (escrevo quando tiver tema); sem novos projetos por enquanto. Guia para um chat só de
  publicação em `.claude/guia-publicacao.md` (fora do Git). Pendente:
  repensar a estrutura do CV (sessão 20).
- 29/11: "Hobbies" virou "Passatempos" em PT (menu, título, link; endereço continua /hobbies/). CVs EN V5 e FR V5
  no Overleaf: cultura japonesa trocada por fotografia, esportes atualizados, "École" e "en 1re année"
  corrigidos no FR; PDFs web regenerados em public/cv/ (1 página cada); Overleaf de volta em webfalse.
- 29/11: arquivo de verificação do Google Search Console em `public/googleb071ee7b906937b7.html` (não apagar).
- 29/11: onda trocada por resposta ao degrau (`Wave.astro`, parâmetros zeta/wn/steps). CVs EN e FR no Overleaf com
  as cores do site (7 linhas `\definecolor` logo após `\documentclass`, + 2 tons na lista do diagrama de bolhas);
  PDFs web regenerados.
- 29/11: CVs EN e FR com Albert Sans no nome e nos títulos (arquivos `AlbertSans-{Regular,Medium,SemiBold}.ttf`
  importados em cada projeto do Overleaf) e a resposta ao degrau em TikZ abaixo do cargo (`\stepresponse`, mesmos
  parâmetros do site). Os dois projetos compilam com XeLaTeX, perto do limite de tempo do plano gratuito do Overleaf
  (se der timeout, recompilar de novo). A linha do `\webtrue`/`\webfalse` agora é a 108.

## Plano (3 sessões de 2h por semana; detalhes de cada sessão no meu Google Agenda)

| Sessão | Data | Objetivo |
|---|---|---|
| 01 | 17/11 | Instalar Node, Git, VS Code; rodar o site localmente |
| 02 | 18/11 | Publicar no GitHub Pages |
| 03 | 20/11 | Passeio pelos arquivos; reescrever a apresentação nas 3 línguas |
| 04–06 | 21–22/11 | HTML/CSS essenciais; inventário de projetos; projeto 1 (texto) |
| 07–09 | 28–29/11 | Projeto 1 completo; projeto 2; início do projeto 3 |
| 10–12 | 05–06/12 | Projetos 3 e 4; destaques definitivos |
| 13–14 | 22/11 | CV: página revisada, PDFs FR e EN, download (feitas) |
| 15 | 23/11 | Hobbies; rascunho do artigo 1 |
| 16 | 23/11 | Publicar artigo 1 |
| 17–18 | 24/11 | Acabamento (celular, sitemap, imagem de compartilhamento); revisão FR/EN e pedido de opinião |
| 20 | 27/11 | PDF do CV gerado automaticamente (decidir se o .tex entra no repositório) |
| 19, 21 | 29/11 | Correções a partir das opiniões; checagem final (meta original: 15/01/2027) |

Atualize a seção "Estado atual" quando uma sessão terminar.
