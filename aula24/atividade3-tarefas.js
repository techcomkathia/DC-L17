// GABARITO - Atividade 3 - Lista de Tarefas
// VERSÃO COMPLETA: regras obrigatórias + desafios extras (marcados com "DESAFIO EXTRA")
// A versão básica, só com as regras obrigatórias, está em atividade3-tarefas-basico.js

// ===== 1. SELECIONANDO OS ELEMENTOS =====
const formTarefa = document.getElementById('formTarefa')     // evento (submit)
const campoTarefa = document.getElementById('campoTarefa')   // informação (o que foi digitado)
const aviso = document.getElementById('aviso') 
const contador = document.getElementById('contador')
const listaTarefas = document.getElementById('listaTarefas') // onde as tarefas aparecem


// ===== 2. ARRAY COM OS TEXTOS DAS TAREFAS =====
// ajuda a contar as tarefas e a saber se uma tarefa já existe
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
    const textoTarefa = document.createElement('span')
    textoTarefa.textContent = texto
    item.appendChild(textoTarefa)

    // DESAFIO EXTRA 2 - botão de remover
    const botaoRemover = document.createElement('button')
    botaoRemover.innerHTML = 'Remover'
    botaoRemover.classList.add('botao-remover')
    item.appendChild(botaoRemover)

    // DESAFIO EXTRA 1 - clicar na tarefa marca/desmarca como concluída
    // toggle: se a classe não existe, coloca; se existe, tira
    item.addEventListener('click', () => {
        item.classList.toggle('concluida')
    })

    // DESAFIO EXTRA 2 - remover a tarefa da tela e do array
    botaoRemover.addEventListener('click', () => {
        item.remove()
        //o método remove() remove o elemento do DOM, mas não do array de tarefas
        // filter: fica com todas as tarefas MENOS a que foi removida
        tarefas = tarefas.filter((tarefa) => tarefa !== texto)
        atualizarContador()
    })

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

    // DESAFIO EXTRA 3 - não deixar repetir tarefa
    // includes: devolve true se o texto já está no array
    if (tarefas.includes(texto)) {
        aviso.innerHTML = 'Essa tarefa já está na lista.'
        return
    }

    // deu tudo certo: guarda no array, mostra na tela e atualiza o contador
    tarefas.push(texto)
    adicionarTarefa(texto)
    atualizarContador()

    // limpa o aviso anterior e o campo de texto
    aviso.innerHTML = ''
    campoTarefa.value = ''

    // DESAFIO EXTRA 4 - cursor de volta no campo
    campoTarefa.focus()
})
