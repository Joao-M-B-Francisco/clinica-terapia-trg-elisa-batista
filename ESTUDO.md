# Guia de Estudo — Site Elisa Batista

Este guia é para você **ler, entender, explicar e reescrever** o `index.html`
na mão (hardcode), sem depender de ferramenta nenhuma. A ideia: ao final, você
consegue apresentar este projeto numa entrevista e reconstruir cada parte.

> Como usar: leia uma parte, abra o `index.html`, ache o trecho, e tente
> reescrevê-lo num arquivo seu antes de olhar de novo. Errar e comparar é o
> método.

---

## 1. O mapa do arquivo

O `index.html` (~1.200 linhas) tem 4 grandes blocos, nesta ordem:

1. **`<head>`** — tudo que o navegador e o Google leem antes da página:
   título, descrição, SEO, Open Graph, JSON-LD e o CSS inteiro em `<style>`.
2. **`<body>` — conteúdo** — as seções visíveis, na ordem do funil de confiança.
3. **Botão flutuante de WhatsApp** — fixo no canto, só no celular.
4. **`<script>`** — o único JavaScript: o montador de mensagem.

Pergunta de entrevista que isso responde: *"por que um arquivo só?"* → página
estática pequena; arquivo único = 1 requisição, deploy trivial, zero build.
O custo (sem cache separado) não importa neste tamanho.

## 2. O `<head>`: SEO e compartilhamento

Procure e entenda cada linha:

- `<title>` — o texto azul no Google. Repare: **não** começa com "TRG",
  começa com o que a pessoa pesquisa ("Terapia para ansiedade e traumas em
  Poços de Caldas e online"). Máximo útil: ~55 caracteres.
- `<meta name="description">` — o resuminho abaixo do título no Google
  (~150 caracteres). É propaganda, não resumo: termina chamando pra ação.
- `<link rel="canonical">` — diz ao Google qual é o endereço "oficial" da
  página, para não dividir força entre URLs duplicadas.
- `<meta name="robots" content="index,follow,...">` — autoriza indexar.
- **Open Graph** (`og:title`, `og:description`, `og:image`) — controla como o
  link aparece quando colado no WhatsApp/Facebook: título, texto e imagem.
  Sem isso, o WhatsApp escolhe qualquer imagem da página.
- **JSON-LD** (`<script type="application/ld+json">`) — dados estruturados:
  um "cartão de visita" em formato que o Google lê sem interpretar texto.
  Aqui tem `ProfessionalService` (negócio local: cidade, telefone, área
  atendida, serviços) e `FAQPage` (as perguntas frequentes podem aparecer
  expandidas no resultado da busca).
  Regra de ouro: **só declare no JSON-LD o que está visível na página** —
  declarar o que não existe é spam para o Google.

Exercício: mude o `<title>` para uma busca que você faria se estivesse mal,
salve, e veja a aba do navegador. Depois volte.

## 3. CSS: variáveis, mobile-first e tema escuro

Todo o CSS vive num `<style>` e usa **variáveis** (custom properties):

```css
:root {
  --bg: #eef2ec;        /* fundo verde-sálvia claro */
  --brand: #1e4d3a;     /* verde profundo */
  --accent: #bc5a38;    /* terracota */
  /* ... */
}
@media (prefers-color-scheme: dark) {
  :root { --bg: /* versão escura */; }
}
```

Conceitos para dominar aqui:

- **Variável CSS** = um lugar só para mudar a cor do site inteiro. Trocar o
  tema = trocar ~10 valores. Foi assim que testamos outra paleta (creme/
  dourado/oliva) e voltamos atrás em minutos.
- **Mobile-first** = os estilos base são para celular; `@media (min-width: …)`
  **adiciona** ajustes para telas maiores. O contrário (desktop-first) costuma
  gerar CSS de "desfazer" no celular.
- **Unidades relativas** (`rem`, `%`, `max-width` em `ch`) em vez de pixels
  fixos: o layout respira em qualquer tela.
- **Alvo de toque** ≥ 44px nos botões: dedo não é mouse.

Exercício: troque `--accent` por outra cor e veja quantos lugares mudam
sozinhos. Depois explique por que isso é melhor que caçar `#bc5a38` no arquivo.

## 4. HTML semântico e acessibilidade

Cada bloco é uma `<section aria-labelledby="...">` com um `<h2 id="...">`.
Isso diz para leitores de tela (e para o Google): "esta região se chama X".

- Só existe **um `<h1>`** (a promessa do hero). Hierarquia de títulos é o
  "sumário" da página para máquinas.
- Botões de ação são `<a>` (levam a outro lugar: o WhatsApp), não `<div>`
  clicável — link de verdade funciona com teclado, clique do meio e leitor
  de tela de graça.
- Imagens têm `alt` descritivo e nomes de arquivo com palavras-chave
  (`terapia-trg-online-elisa-batista.webp`): SEO de imagem também conta.

## 5. O acordeão sem JavaScript: `<details>`

Os 5 protocolos e o FAQ usam:

```html
<details>
  <summary>Cronológico</summary>
  <p>Texto que abre ao tocar...</p>
</details>
```

História real deste projeto: a v1 usava abas com JavaScript; no celular o
conteúdo trocava **fora da área visível** e a cliente disse "não está
abrindo". A correção foi trocar JS por HTML nativo: abre no lugar, funciona
sem script, acessível por padrão.

Lição para levar: **antes de escrever JavaScript, pergunte se a plataforma já
resolve.** `<details>`, `<dialog>`, `input type="date"` etc. são componentes
prontos, testados e acessíveis.

Exercício: recrie um acordeão de 3 itens só com `<details>` e estilize o
`<summary>` (remova o marcador padrão com `list-style: none` e desenhe o seu
com `::after`).

## 6. O único JavaScript: montador de mensagem

No fim do arquivo, um script pequeno faz isto:

1. Lê as escolhas da pessoa (modalidade: online/domiciliar; assunto);
2. Monta um texto educado de primeiro contato;
3. Atualiza o `href` do botão para
   `https://wa.me/5535999042742?text=<texto codificado>`.

Conceitos envolvidos:

- **`encodeURIComponent`** — transforma espaços e acentos em formato de URL.
  Sem isso, a mensagem quebra.
- **Progressive enhancement** — se o JS falhar, o botão continua sendo um link
  válido para o WhatsApp (com mensagem padrão). JS melhora, não viabiliza.
- **Estado mínimo** — duas variáveis; nada de framework para dois campos.

Exercício: adicione uma terceira escolha (ex.: "prefiro manhã/tarde") e faça
o texto mudar. Se você conseguiu sem olhar o código original, aprendeu.

## 7. Conversão: por que tantos botões de WhatsApp?

Conte os `wa.me` no arquivo: são ~15. Não é exagero, é desenho: cada seção
termina onde a dúvida daquela seção foi respondida, e o próximo passo está
logo ali. Quem decide no hero clica no hero; quem precisa ler o FAQ clica
depois do FAQ. **CTA longe = clique perdido.**

O botão flutuante no celular segue a mesma lógica: o polegar sempre alcança.

## 8. Deploy: GitHub Pages

- Repositório público + branch `main` + pasta raiz = site no ar com HTTPS.
- Publicar é `git push`. Sem servidor para manter, sem fatura.
- `robots.txt` autoriza os buscadores; `sitemap.xml` lista a URL para o
  Google encontrar mais rápido.
- Renomear o repositório encurtou a URL (`/elisa-batista`) — e foi preciso
  atualizar canonical, sitemap e JSON-LD para o endereço novo. **Mudou a URL,
  mude todas as referências a ela.**

## 9. Como explicar este projeto em 1 minuto (entrevista)

> "Fiz o site de uma terapeuta de Poços de Caldas. O desafio era duplo: a
> terapia dela, TRG, é pouco conhecida, e o agendamento é pelo WhatsApp.
> Então construí uma página única, mobile-first, em HTML/CSS/JS puro —
> framework seria peso sem benefício aqui — publicada de graça no GitHub
> Pages. O conteúdo segue um funil de confiança: reconhecimento do problema,
> explicação em linguagem humana, método, modalidades e FAQ, com CTA de
> WhatsApp em cada seção e um montador de mensagem para reduzir a fricção do
> primeiro contato. O SEO mira as buscas reais — 'terapia para ansiedade em
> Poços de Caldas' — com dados estruturados de negócio local e FAQ. Um bug
> real que corrigi: as abas dos protocolos não abriam direito no celular;
> troquei JavaScript por `<details>` nativo, mais simples e acessível."

## 10. Roteiro de reconstrução (hardcode)

Para dominar de verdade, recrie do zero nesta ordem, sem copiar:

1. Esqueleto HTML + `<head>` mínimo (título, viewport, charset);
2. Variáveis CSS e o hero com CTA;
3. Uma seção de texto e o acordeão `<details>`;
4. Modalidades em dois cartões (CSS grid/flex);
5. Montador de mensagem com `encodeURIComponent`;
6. Botão flutuante (só mobile, via media query);
7. SEO completo: description, canonical, Open Graph, JSON-LD;
8. Tema escuro trocando só as variáveis;
9. `robots.txt`, `sitemap.xml` e deploy no GitHub Pages.

Se travar, volte a este guia — não ao código. O código é a resposta; o guia
é o raciocínio.
