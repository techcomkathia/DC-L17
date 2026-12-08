// GABARITO - Atividade 3 - Lista de Tarefas
// VERSÃO BÁSICA: só as regras obrigatórias do enunciado (sem os desafios extras)
// A versão completa, com os desafios extras, está em atividade3-tarefas.js

// ===== 1. SELECIONANDO OS ELEMENTOS =====
const formTarefa = document.getElementById('formTarefa')     // evento (submit)
const campoTarefa = document.getElementById('campoTarefa')   // informação (o que foi digitado)
const aviso = document.getElementById('aviso')
const contador = document.getElementById('contador')
const listaTarefas = document.getElementById('listaTarefas') // onde as tarefas aparecem


// ===== 2. ARRAY COM OS TEXTOS DAS TAREFAS =====
// ajuda a contar as tarefas
let tarefas = []

// ===== 3. FUNÇÕES =====

// mostra no contador o tamanho do array de tarefas
function atualizarContador() {
    contador.innerHTML = `Total de tarefas: ${tarefas.length}`
}

// cria o <li> da tarefa e coloca no final da lista
function adicionarTarefa(texto) {
    // cria o item da lista com a classe do CSS
    const item = document.createElement('li')
    item.classList.add('tarefa')

    // texto da tarefa
    // textContent coloca só texto (se alguém digitar <b>, aparece como texto mesmo)
    item.textContent = texto

    // coloca o <li> pronto dentro da lista
    listaTarefas.appendChild(item)
}


// ===== 4. EVENTO DO FORMULÁRIO =====
// o evento 'submit' acontece tanto no clique em "Adicionar" quanto no Enter
formTarefa.addEventListener('submit', (evento) => {
    // impede a página de recarregar (senão a lista some)
    evento.preventDefault()

    // trim() tira os espaços do começo e do fim: '   ' vira ''
    const texto = campoTarefa.value.trim()
    //o método trim() remove os espaços do começo e do fim da string, então se o usuário digitar apenas espaços, o resultado será uma string vazia
    // tarefa vazia: mostra o aviso e para por aqui (return)
    if (texto === '') {
        aviso.innerHTML = 'Digite uma tarefa antes de adicionar.'
        return
    }

    // deu tudo certo: guarda no array, mostra na tela e atualiza o contador
    tarefas.push(texto)
    adicionarTarefa(texto)
    atualizarContador()

    // limpa o aviso anterior e o campo de texto
    aviso.innerHTML = ''
    campoTarefa.value = ''
})
