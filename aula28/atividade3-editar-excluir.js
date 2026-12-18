// ===== 1. SELEÇÃO DOS ELEMENTOS =====
// painel de status
const painelStatus = document.getElementById('painelStatus')
const metodoStatus = document.getElementById('metodoStatus')
const codigoStatus = document.getElementById('codigoStatus')
const mensagemStatus = document.getElementById('mensagemStatus')

// lista de posts
const listaPosts = document.getElementById('listaPosts')
const contadorPosts = document.getElementById('contadorPosts')

// formulário de edição
const avisoEdicao = document.getElementById('avisoEdicao')
const formEdicao = document.getElementById('formEdicao')
const numeroEdicao = document.getElementById('numeroEdicao')
const campoIdEdicao = document.getElementById('campoIdEdicao')
const campoTitulo = document.getElementById('campoTitulo')
const campoTexto = document.getElementById('campoTexto')
const botaoSalvar = document.getElementById('botaoSalvar')
const botaoCancelar = document.getElementById('botaoCancelar')

// endereço base da API
const urlBase = 'https://jsonplaceholder.typicode.com/posts'

// ===== 2. PAINEL DE STATUS =====
//tipo: 'carregando', 'alerta', 'sucesso' ou 'erro' (classes do CSS)
function mostrarStatus(metodo, codigo, mensagem, tipo) {
    painelStatus.className = `painel-status ${tipo}`
    metodoStatus.textContent = metodo
    codigoStatus.textContent = codigo
    mensagemStatus.textContent = mensagem
}


// ===== 3. LISTAR POSTS (GET) =====
async function listarPosts(id) {
    mostrarStatus('GET', '...', 'Carregando posts...', 'carregando')

    try {
        const resposta = await fetch(`${urlBase}?userId=${id}`)
        const status = resposta.status
        const posts = await resposta.json()

        if (status === 200) {
            if (posts.length === 0) {
                contadorPosts.textContent = '0 posts'
                mostrarStatus('GET', status, 'Nenhum post encontrado', 'alerta')
                return
            }

            posts.forEach((post) => {
                const publicacao = document.createElement('article')
                publicacao.classList.add('card-post')
                //o id do card ajuda a encontrá-lo depois do PUT e do DELETE
                publicacao.id = `post-${post.id}`

                publicacao.innerHTML = `
                <p class="etiqueta">Post nº ${post.id}</p>
                <h3 class="titulo-post">${post.title}</h3>
                <p class="texto-post">${post.body}</p>`

                const divAcoes = document.createElement('div')
                divAcoes.classList.add('acoes-card')
                const botaoEditar = document.createElement('button')
                botaoEditar.type = 'button'
                botaoEditar.textContent = 'Editar'
                botaoEditar.classList.add('botao', 'botao-pequeno', 'botao-secundario', 'botao-editar')
                divAcoes.appendChild(botaoEditar)
                publicacao.appendChild(divAcoes)

                //abre o formulário de edição com os dados deste post
                botaoEditar.onclick = () => abrirEdicao(post.id, post.title, post.body)

                // para a invocação da função editar ou excluir será passado o id do post para a requisição na api

                listaPosts.appendChild(publicacao)
            })

            contadorPosts.textContent = `${posts.length} posts`
            mostrarStatus('GET', status, `${posts.length} posts carregados.`, 'sucesso')
        }
        else{
            contadorPosts.textContent = '0 posts'
            mostrarStatus('GET', status, 'Erro ao receber os posts', 'erro')
        }
    }
    catch (erro) {
        contadorPosts.textContent = '0 posts'
        mostrarStatus('GET', '---', 'Sem conexão com a API.', 'erro')
    }
}


// ===== 4. CRIAR O CARD DE UM POST =====
// Lembre de adicionar os eventos dos botões Editar e Excluir de cada card.


// ===== 5. ABRIR E FECHAR A EDIÇÃO =====
function abrirEdicao(id, titulo, texto) {
    avisoEdicao.hidden = true
    formEdicao.hidden = false
    //cada um dos campos vai receber o conteúdo do post que será editado como um value pré definido.
    // adicione todos os campos do formulário de edição com os valores do post que será editado
    numeroEdicao.textContent = id
    campoTitulo.value = titulo
    campoTexto.value = texto
    campoIdEdicao.value = id
}

// ===== 6. SALVAR A EDIÇÃO (PUT) =====
function salvarEdicao(objPost) {
    // faça a requisição na api 
    
}


// ===== 7. EXCLUIR UM POST (DELETE) =====


// ===== 8. EVENTOS E INÍCIO =====
//o evento do formulário é criado uma vez só, fora da abrirEdicao
formEdicao.addEventListener('submit', (evento) => {
    evento.preventDefault() // impede a página de recarregar

    const postEditado = {
        id: Number(campoIdEdicao.value), // o value do campo, convertido em número
        title: campoTitulo.value,
        body: campoTexto.value,
        userId: 1
    }
    salvarEdicao(postEditado)
})


listarPosts(1) // listar os posts do usuário 1 ao carregar a página


