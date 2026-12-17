// ===== 1. SELEÇÃO DOS ELEMENTOS =====
// formulário
const formPost = document.getElementById('formPost')
const campoTitulo = document.getElementById('campoTitulo')
const campoTexto = document.getElementById('campoTexto')
const campoAutor = document.getElementById('campoAutor')
const botaoPublicar = document.getElementById('botaoPublicar')

// painel de status
const painelStatus = document.getElementById('painelStatus')
const codigoStatus = document.getElementById('codigoStatus')
const mensagemStatus = document.getElementById('mensagemStatus')

// lista de posts publicados
const listaVazia = document.getElementById('listaVazia')
const listaPosts = document.getElementById('listaPosts')

// ===== 2. ENVIO DO POST (POST) =====
// Crie aqui a função assíncrona que envia o novo post para a API
// e trata o status 201 e os outros casos.


// ===== 3. CRIAÇÃO DO CARD =====
// Crie aqui a função que recebe o post devolvido pela API
// e adiciona o card no topo da lista.


// ===== 4. EVENTO DO FORMULÁRIO =====
// Valide os campos antes de chamar a função de envio.
