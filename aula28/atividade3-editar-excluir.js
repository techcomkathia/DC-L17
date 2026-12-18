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
// Crie aqui a função mostrarStatus(metodo, codigo, mensagem, tipo)


// ===== 3. LISTAR POSTS (GET) =====
async function listarPosts(id) {
    try {
        const resposta = await fetch(`${urlBase}?userId=${id}`)
        const status = resposta.status
        const posts = await resposta.json()

        if (status === 200) {
            // console.log('Posts recebidos com sucesso')
            // console.log('Status:', status)
            // console.log('Resposta da API:', posts)

            if (posts.length === 0) {
                mensagemStatus.textContent = 'Nenhum post encontrado'
                contadorPosts.textContent = posts.length
                codigoStatus.textContent = status
                return
            }

            posts.forEach((post, index) => {
                const publicacao = document.createElement('article')
                publicacao.classList.add('card-post')

                publicacao.innerHTML = `
                <p class="etiqueta">Post nº ${post.id}</p>
                <h3 class="titulo-post">${post.title}</h3>
                <p class="texto-post">${post.body}</p>`

                const divAcoes = document.createElement('div')
                divAcoes.classList.add('acoes-card')
                const botaoEditar = document.createElement('button')
                botaoEditar.innerHTML = 'Salavar Edição'
                botaoEditar.classList.add('botao', 'botao-pequeno', 'botao-secundario', 'botao-editar')
                divAcoes.appendChild(botaoEditar)
                publicacao.appendChild(divAcoes)
                
                //adiciona a função que edita e salva o post
                botaoEditar.onclick= ()=> funcaoTeste(post)

                // para a invocação da função editar ou excluir será passado o id do post para a requisição na api

                listaPosts.appendChild(publicacao)
            })

        }
        else{
            mensagemStatus.textContent = 'Erro ao receber os posts'
            contadorPosts.textContent = 0
            codigoStatus.textContent = status
        }
    }
    catch (erro) {
        mensagemStatus.textContent = 'Erro na requisição'
        contadorPosts.textContent = 0
        codigoStatus.textContent = 'Erro'
    }
}

function funcaoTeste(item){
    alert('Função de teste invocada')
    abrirEdicao(item.id, item.title, item.body)
}


// ===== 4. CRIAR O CARD DE UM POST =====
// Lembre de adicionar os eventos dos botões Editar e Excluir de cada card.


// ===== 5. ABRIR E FECHAR A EDIÇÃO =====
function abrirEdicao(id, titulo, texto) {
    formEdicao.hidden = false
    //cada um dos campos vai receber o conteúdo do post que será editado como um value pré definido. 
    // adicione todos os campos do formulário de edição com os valores do post que será editado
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



listarPosts(1) // listar os posts do usuário 1 ao carregar a página


