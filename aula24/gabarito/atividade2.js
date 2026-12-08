// GABARITO - Atividade 2 - Lousa Mágica

// ===== 1. SELECIONANDO OS ELEMENTOS =====
// a lousa (o centro que muda de cor) e os botões que disparam os eventos
const lousa = document.querySelector('#centroLousa')
const btnVermelho = document.querySelector('#botaoVermelho')
const btnVerde = document.querySelector('#botaoVerde')
const btnAzul = document.querySelector('#botaoAzul')


// ===== 2. FUNÇÕES =====

// DESAFIO EXTRA 1 - uma única função para os três botões
// recebe a cor (em inglês, para o CSS) e o nome que aparece na lousa
function trocarCor(cor, nome) {
    lousa.style.backgroundColor = cor
    // DESAFIO EXTRA 2 - escreve o nome da cor dentro da lousa
    lousa.innerHTML = nome
}

// deixa a lousa preta de novo e apaga o texto
function apagarLousa() {
    lousa.style.backgroundColor = 'black'
    lousa.innerHTML = ''
}


// ===== 3. EVENTOS =====

// como a função precisa receber parâmetros, envelopamos em uma arrow function
btnVermelho.addEventListener('click', () => trocarCor('red', 'Vermelho'))
btnVerde.addEventListener('click', () => trocarCor('green', 'Verde'))
btnAzul.addEventListener('click', () => trocarCor('blue', 'Azul'))

// ATENÇÃO: o nome do evento é tudo minúsculo: 'mouseover' (e não 'mouseOver')
lousa.addEventListener('mouseover', apagarLousa)

// DESAFIO EXTRA 3 - apagar só com dois cliques na lousa
// Para testar: comente a linha do 'mouseover' acima e tire o comentário da linha abaixo
// lousa.addEventListener('dblclick', apagarLousa)
