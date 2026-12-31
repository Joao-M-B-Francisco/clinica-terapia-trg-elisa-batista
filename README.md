# Elisa Batista — Site de Terapia TRG

Site institucional **mobile-first** para a terapeuta Elisa Batista (TRG — Terapia de
Reprocessamento Generativo), com atendimento **online para todo o Brasil** e
**domiciliar em Poços de Caldas/MG** (ela vai até a casa do cliente).

🔗 **No ar:** https://joao-m-b-francisco.github.io/elisa-batista/
📸 Instagram: [@elisa.terapeutatrg](https://instagram.com/elisa.terapeutatrg)

![HTML5](https://img.shields.io/badge/HTML5-sem%C3%A2ntico-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-vari%C3%A1veis%20%2B%20dark%20mode-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/deploy-GitHub%20Pages-222?logo=github)

---

## O problema

A Elisa precisava de uma presença online que:

1. Explicasse uma terapia **pouco conhecida** (TRG) para quem nunca ouviu falar dela;
2. Convertesse visita em conversa — o canal de agendamento dela é o **WhatsApp**;
3. Funcionasse bem no **celular**, que é de onde vem quase todo o tráfego de
   Instagram e indicação;
4. Custasse **zero** para manter no ar.

## A solução

Um **site estático** com cada parte no seu arquivo — conteúdo em
`index.html`, visual em `style.css`, comportamento (montador de mensagem) em
`montador.js`, imagens otimizadas em `assets/` e uma página simples de
privacidade (`privacidade.html` + `privacidade.css`) — publicado no
**GitHub Pages**. Sem framework, sem build, sem banco de dados, sem
mensalidade.

Estrutura da página (ordem pensada como um funil de confiança):

| Seção | Papel |
|---|---|
| Hero | Promessa emocional + CTA direto pro WhatsApp |
| "Quando o passado continua pesando" | Reconhecimento: a pessoa se vê no problema |
| "Você não precisa conhecer a TRG" | Ponte em linguagem humana (ansiedade, medos, traumas) |
| O que é a TRG | Explicação do método, sem jargão |
| Os 5 protocolos | Como funciona, em itens expansíveis (acordeão nativo) |
| Modalidades | Online (Brasil) × domiciliar (Poços de Caldas) |
| Como começar | 3 passos + montador de mensagem do WhatsApp |
| FAQ | Objeções respondidas (sigilo, preço, "preciso conhecer a TRG?") |
| CTA final | Última chamada + Instagram |

## Decisões técnicas — e por que não o outro caminho

### 1. HTML/CSS/JS puro, sem framework
**Por quê:** é uma página institucional de conteúdo fixo. React/Vue/Next
trariam build, dependências e peso para resolver um problema que não existe
aqui (não há estado complexo, login ou dados dinâmicos).
**Trade-off aceito:** repetir trechos de HTML na mão (ex.: botões de WhatsApp)
em troca de zero manutenção de dependências e carregamento leve
(~110 KB na primeira tela, medido em 2026-12-31).

### 2. Um arquivo para cada coisa: HTML, CSS e JS separados
**Por quê:** a primeira versão tinha CSS e JavaScript embutidos no
`index.html`. Funcionava, mas o arquivo passava de 1.400 linhas e qualquer
correção obrigava a caçar o trecho certo no meio de tudo — ruim para estudar
e arriscado para manter. Separando, cada arquivo tem um trabalho só:
`index.html` é o conteúdo, `style.css` é a aparência, `montador.js` é o
comportamento. Problema visual se resolve no CSS sem tocar no texto;
problema no montador se resolve no JS sem tocar no visual. A página de
privacidade tem o CSS dela (`privacidade.css`, enxuto) em vez de carregar o
CSS inteiro da página principal. As imagens seguem a mesma lógica em
`assets/`, como arquivos WebP em vários tamanhos (`srcset`): embutidas em
base64 dentro do HTML, elas pesavam 1,56 MB e o navegador baixava tudo de
uma vez; separadas, o celular baixa só o tamanho que cabe na tela dele e as
demais esperam a rolagem (`loading="lazy"`).
**Trade-off aceito:** o navegador faz pedidos extras na primeira visita
(um para o CSS, um para o JS). Em troca, ele guarda esses arquivos em
cache para as próximas visitas, e a manutenção fica muito mais segura.
Com tudo separado, a CSP também ficou mais apertada: nada de script ou
estilo inline na página.

### 3. GitHub Pages em vez de hospedagem paga / WordPress
**Por quê:** custo zero, HTTPS automático, deploy = commit. WordPress exigiria
hospedagem, atualizações e plugins para entregar a mesma página — e seria uma
superfície de ataque a mais.
**Trade-off aceito:** o endereço carrega o usuário do GitHub
(`joao-m-b-francisco.github.io/elisa-batista`). Um domínio próprio pode ser
ligado depois sem refazer nada.

### 4. WhatsApp como único canal de conversão
**Por quê:** é onde a Elisa já atende e onde o cliente brasileiro já está.
Formulário com backend exigiria servidor, LGPD de dados de saúde e ainda
criaria fricção. O **montador de mensagem** (a pessoa escolhe modalidade e
assunto, o site monta o texto) reduz o "não sei o que escrever" — a maior
barreira de um primeiro contato terapêutico.

### 5. Acordeão com `<details>` nativo, não JavaScript
**Por quê:** a primeira versão usava abas com JS e, no celular, o conteúdo
trocava fora da tela — a própria Elisa reportou "não está abrindo". O
`<details>/<summary>` abre no lugar, funciona sem JS, é acessível por teclado
e leitores de tela entendem. **Lição: prefira o recurso nativo da plataforma
antes de reinventar com script.**

### 6. SEO em linguagem humana, não na sigla
**Por quê:** ninguém pesquisa "terapia TRG" — a pessoa pesquisa pelo que sente:
*"terapia para ansiedade em Poços de Caldas"*, *"terapeuta online"*. Título,
descrição, FAQ e dados estruturados (JSON-LD de negócio local + FAQ) foram
escritos nessa linguagem; a TRG aparece como o método, não como a porta de
entrada. Sem promessas de cura — além de antiético, o Google penaliza
alegações de saúde sem base.

### 7. Sem preços na página
**Decisão do cliente:** valores são conversados no WhatsApp, onde ela pode
entender o caso antes. A página vende a conversa, não o pacote.

### 8. Acessibilidade e temas
HTML semântico (`section`, `aria-labelledby`), link "pular para o conteúdo",
foco visível para teclado, contraste mínimo de 4,5:1 nos textos e botões
(verificado por cálculo nos dois temas, claro/escuro via
`prefers-color-scheme` e variáveis CSS) e layout mobile-first com alvos de
toque grandes.

### 9. Segurança por simplicidade + CSP
**Por quê:** site estático, sem banco de dados, sem formulário e sem coleta de
dados — não há o que vazar nem servidor para invadir. Por cima disso, uma
**Content-Security-Policy** no `<head>` só permite arquivos do próprio site
(CSS, JS e imagens) e fontes do Google; script e estilo embutidos na página
são proibidos, então qualquer código injetado de fora é bloqueado pelo
navegador. Links externos usam `rel="noreferrer"`. O elo mais fraco
restante é a conta do GitHub — protegida com senha forte e 2FA.

## Estrutura do repositório

```
├── index.html        # página principal: só o conteúdo (texto e estrutura)
├── style.css         # visual da página principal (cores, tamanhos, telas)
├── montador.js       # comportamento: montador de mensagem do WhatsApp
├── privacidade.html  # página simples de privacidade, sem script
├── privacidade.css   # visual enxuto da página de privacidade
├── assets/           # imagens WebP em vários tamanhos, favicons e imagem de compartilhamento
├── robots.txt        # instruções para buscadores
├── sitemap.xml       # mapa do site para o Google
└── README.md         # este arquivo (visão de portfólio)
```

## O que eu aprendi neste projeto

- **Feedback real > suposição:** o bug dos protocolos só apareceu quando a
  cliente testou no celular dela.
- **Conversão é fricção:** cada passo entre "quero ajuda" e a mensagem enviada
  perde gente; o montador de mensagem existe para apagar passos.
- **SEO é empatia com vocabulário:** escrever como o cliente pesquisa, não
  como o profissional fala.
- **Simplicidade é uma feature:** zero custo, zero dependência e zero
  manutenção é a arquitetura certa para este tamanho de problema.

