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

async function enviarPost(post) {
    const url = 'https://jsonplaceholder.typicode.com/posts'

    try{
        const resposta = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(post)
        })

        const status = resposta.status
        const postCriado = await resposta.json()

        if(status === 201){
            /*console.log('Post criado com sucesso')
            console.log('Status:', status)
            console.log('Resposta da API:', postCriado)*/

            //retorno na interface
            painelStatus.classList.remove('d-none') //remover a classe que esconde o painel
            painelStatus.classList.add('alert-success') // adicionar a classe que deixa o painel verde
            codigoStatus.textContent = status // código de status com a cor verde
            mensagemStatus.textContent = 'Post criado com sucesso' // mensagem de sucesso

            //exibir o card do post criado no topo da lista
            const card = criarCard(postCriado)
            listaPosts.appendChild(card) //adiciona o card no topo da lista
            //limpar os campos do formulário
            campoTitulo.value = ''
            campoTexto.value = ''
            campoAutor.value = ''
            //ou formPost.reset() //limpa todos os campos do formulário

        }
        else{
            /*console.log('Não foi possível criar o post')
            console.log('Status:', status)
            console.log('Resposta da API:', postCriado)*/
            //retorno na interface
            painelStatus.classList.remove('d-none') //remover a classe que esconde o painel
            painelStatus.classList.add('alert-danger') // adicionar a classe que deixa o painel vermelho
            codigoStatus.textContent = status // código de status com a cor vermelha
            mensagemStatus.textContent = 'Não foi possível criar o post' // mensagem de erro
        }
    }
    catch (error) {
        // console.log('Erro na requisição', error)
        //retorno na interface
        painelStatus.classList.remove('d-none') //remover a classe que esconde o painel
        painelStatus.classList.add('alert-danger') // adicionar a classe que deixa o painel vermelho
        codigoStatus.textContent = 'Erro' // código de status com a cor vermelha
        mensagemStatus.textContent = 'Erro na requisição' // mensagem de erro
    }
}


// ===== 3. CRIAÇÃO DO CARD =====
// Crie aqui a função que recebe o post devolvido pela API
// e adiciona o card no topo da lista.
function criarCard(post) {
    const card = document.createElement('div')
    card.classList.add('card', 'mb-3')

    card.innerHTML = `
        <article class="card-post">
            <p class="etiqueta">Post nº ${post.id} · Usuário ${post.userId}</p>
            <h3 class="titulo-post">${post.title}</h3>
            <p class="texto-post">${post.body}</p>
        </article>
    `
    return card
}


// ===== 4. EVENTO DO FORMULÁRIO =====
// Valide os campos antes de chamar a função de envio.
formPost.addEventListener('submit', (event)=>{
    event.preventDefault() // previne o envio do formulário

    // validação dos campos
    if(campoTitulo.value === '' || campoTexto.value === '' || campoAutor.value === ''){
       painelStatus.classList.remove('d-none') //remover a classe que esconde o painel
       painelStatus.classList.add('alert-danger') // adicionar a classe que deixa o painel vermelho
       codigoStatus.textContent = 'Erro' // código de status com a cor vermelha
       mensagemStatus.textContent = 'Todos os campos são obrigatórios' // mensagem de erro
       return
    }

    const postUsuario = {
        title: campoTitulo.value,
        body: campoTexto.value,
        userId: parseInt(campoAutor.value)
    }

    enviarPost(postUsuario)
})

//  enviarPost({
//     title: 'teste',
//     body: 'teste texto',
//     userId: 1
//   })