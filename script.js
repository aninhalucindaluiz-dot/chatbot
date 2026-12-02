// ELEMENTOS DO CHATBOT
const chat = document.getElementById('chatbox');
const messages = document.getElementById('messages');
const chatInput = document.getElementById('chatInput');

// ABRIR O CHAT
function abrirChat() {
  chat.classList.add('open');

  setTimeout(() => {
    chatInput.focus();
  }, 100);
}

// FECHAR O CHAT
function fecharChat() {
  chat.classList.remove('open');
}

// ABRIR E FECHAR O MENU DO CELULAR
function alternarMenu() {
  document.getElementById('navlinks')
    .classList.toggle('show');
}

// ADICIONAR MENSAGENS À CONVERSA
function adicionarMensagem(texto, tipo) {
  const mensagem = document.createElement('div');

  mensagem.className = `msg ${tipo}`;
  mensagem.textContent = texto;

  messages.appendChild(mensagem);

  // ROLAR AUTOMATICAMENTE ATÉ A ÚLTIMA MENSAGEM
  messages.scrollTop = messages.scrollHeight;
}

// SISTEMA DE RESPOSTAS AUTOMÁTICAS
function responder(texto) {
  const mensagem = texto.toLowerCase();

  // PERGUNTAS SOBRE OS DOCES
  if (
    mensagem.includes('doces') ||
    mensagem.includes('cardápio') ||
    mensagem.includes('cardapio')
  ) {
    return 'Temos brigadeiros, brownies, cupcakes e alfajores! Clique em "Quero encomendar" no doce que você gostar ou me diga qual deseja.';
  }

  // PERGUNTAS SOBRE ENCOMENDAS
  if (
    mensagem.includes('encomenda') ||
    mensagem.includes('pedir') ||
    mensagem.includes('comprar')
  ) {
    return 'Que alegria preparar seus doces! 🍰 Para organizar sua encomenda, informe quais doces deseja, a quantidade e para qual data. Nossa equipe poderá confirmar valores e disponibilidade.';
  }

  // PERGUNTAS SOBRE ENTREGA
  if (
    mensagem.includes('entrega') ||
    mensagem.includes('frete')
  ) {
    return 'A entrega e a retirada precisam ser combinadas com nossa equipe. Envie sua região e a data desejada para verificarmos as opções.';
  }

  // BRIGADEIROS
  if (mensagem.includes('brigadeiro')) {
    return 'Nossos brigadeiros são uma delícia! Quantas unidades você gostaria de encomendar e para qual data?';
  }

  // BROWNIES
  if (mensagem.includes('brownie')) {
    return 'Brownies com sabor intenso de chocolate! Qual quantidade você gostaria e para quando?';
  }

  // CUPCAKES
  if (mensagem.includes('cupcake')) {
    return 'Cupcakes delicados para deixar sua ocasião especial. Quantas unidades você gostaria e para qual data?';
  }

  // ALFAJORES
  if (mensagem.includes('alfajor')) {
    return 'Alfajores recheados são uma ótima escolha! Me diga a quantidade e a data desejada.';
  }

  // RESPOSTA PADRÃO
  return 'Obrigada pela mensagem! Para preparar sua encomenda, conte quais doces deseja, a quantidade e a data. Nossa equipe confirma os detalhes e os valores.';
}

// ENVIAR MENSAGEM
function enviarTexto(texto) {
  const limpo = texto.trim();

  // NÃO ENVIAR MENSAGENS VAZIAS
  if (!limpo) return;

  // MOSTRAR A MENSAGEM DO CLIENTE
  adicionarMensagem(limpo, 'user');

  // LIMPAR O CAMPO DE TEXTO
  chatInput.value = '';

  // SIMULAR O TEMPO DE RESPOSTA DO CHATBOT
  setTimeout(() => {
    const resposta = responder(limpo);

    adicionarMensagem(resposta, 'bot');
  }, 350);
}

// BOTÕES DE RESPOSTAS RÁPIDAS
function respostaRapida(texto) {
  abrirChat();

  enviarTexto(texto);
}

// ESCOLHER UM DOCE PARA ENCOMENDAR
function escolherDoce(doce) {
  abrirChat();

  enviarTexto(`Quero encomendar ${doce}.`);
}

// ENVIAR MENSAGEM AO CLICAR NO BOTÃO
document.getElementById('chatForm')
  .addEventListener('submit', (event) => {

    event.preventDefault();

    enviarTexto(chatInput.value);

  });

// FECHAR O MENU DEPOIS DE CLICAR EM UMA SEÇÃO
document.querySelectorAll('#navlinks a')
  .forEach(link => {

    link.addEventListener('click', () => {

      document.getElementById('navlinks')
        .classList.remove('show');

    });

  });