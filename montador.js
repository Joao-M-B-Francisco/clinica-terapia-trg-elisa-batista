/*
  ============================================================================
  montador.js — o único JavaScript do site: montador de mensagem
  ============================================================================
  Lido de cima para baixo, ele faz o seguinte:

  1. (function(){ ... })();  — embrulha tudo numa função que roda na hora.
     Isso guarda as variáveis aqui dentro, sem vazar para o resto da página.
     "use strict" liga um modo mais rigoroso, que aponta erro bobo cedo.

  2. WA guarda o endereço base do WhatsApp da Elisa. mode guarda a
     modalidade escolhida e começa como "online".

  3. Os getElementById pegam as peças do montador pelo id: os dois botões
     de modalidade, a lista de temas, o campo do nome, a caixa de prévia
     e o botão verde de enviar. Se um id mudar no HTML e não mudar aqui,
     esta parte para de funcionar.

  4. buildMessage() monta o texto da mensagem juntando pedaços:
     saudação (com o nome, se a pessoa digitou), onde viu (pelo site),
     a modalidade escolhida, o tema (só se ela escolheu um) e o pedido
     de informações/conversa inicial. trim() tira espaços sobrando do
     nome; toLowerCase() deixa o tema em minúsculas para a frase fluir.

  5. refresh() é o "atualiza tudo": pega a mensagem montada, mostra na
     caixa de prévia (textContent = texto puro, sem interpretar HTML,
     o que também protege contra código colado no campo do nome) e
     coloca a mensagem no link do botão verde. encodeURIComponent
     traduz espaços e acentos para o formato que um endereço aceita.

  6. setMode() troca a modalidade: guarda a escolha, marca o botão certo
     com aria-pressed (é assim que leitor de tela sabe qual está ativo,
     e o CSS pinta o botão marcado) e chama refresh().

  7. addEventListener liga cada peça ao refresh/setMode: clicou num
     botão, trocou o tema ou digitou no nome, a prévia e o link mudam
     na hora. O refresh() final já deixa tudo pronto ao abrir a página.

  O que ele NÃO faz: não envia nada, não guarda nada, não fala com
  servidor. Só prepara um link; quem envia é a pessoa, no WhatsApp.

  CUIDADO: os id usados aqui (mode-online, mode-domiciliar, tema, nome,
  preview, builder-cta) são os mesmos do index.html. Renomeou um id lá,
  renomeie aqui também, senão o montador para de funcionar. A CSP do
  index.html autoriza script só do próprio site (script-src 'self'),
  então este arquivo pode ser editado e comentado livremente.
  ============================================================================
*/
(function(){
  "use strict";

  /* ----- Montador de mensagem do WhatsApp ----- */
  var WA = "https://wa.me/5535999042742";
  var mode = "online";
  var btnOnline = document.getElementById("mode-online");
  var btnDomiciliar = document.getElementById("mode-domiciliar");
  var tema = document.getElementById("tema");
  var nome = document.getElementById("nome");
  var preview = document.getElementById("preview");
  var cta = document.getElementById("builder-cta");

  function buildMessage(){
    var name = nome.value.trim();
    var greet = name ? "Olá, Elisa! Meu nome é " + name + "." : "Olá, Elisa!";
    var where = mode === "online"
      ? "tenho interesse na terapia TRG online"
      : "tenho interesse na terapia TRG domiciliar em Poços de Caldas (atendimento na minha casa)";
    var msg = greet + " Vim pelo site e " + where + ".";
    if (tema.value) msg += " O que eu mais quero trabalhar é: " + tema.value.toLowerCase() + ".";
    msg += " Gostaria de informações e de agendar uma conversa inicial. Pode me ajudar?";
    return msg;
  }
  function refresh(){
    var msg = buildMessage();
    preview.textContent = msg;
    cta.href = WA + "?text=" + encodeURIComponent(msg);
  }
  function setMode(m){
    mode = m;
    btnOnline.setAttribute("aria-pressed", m === "online" ? "true" : "false");
    btnDomiciliar.setAttribute("aria-pressed", m === "domiciliar" ? "true" : "false");
    refresh();
  }
  btnOnline.addEventListener("click", function(){ setMode("online"); });
  btnDomiciliar.addEventListener("click", function(){ setMode("domiciliar"); });
  tema.addEventListener("change", refresh);
  nome.addEventListener("input", refresh);
  refresh();
})();
