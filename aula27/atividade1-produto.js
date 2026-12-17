// ===== 1. SELEÇÃO DOS ELEMENTOS =====
const botaoCarregar = document.getElementById('botaoCarregar')
const aviso = document.getElementById('aviso')
const imagemVazia = document.getElementById('imagemVazia')
const imagemProduto = document.getElementById('imagemProduto')
const nomeProduto = document.getElementById('nomeProduto')
const categoriaProduto = document.getElementById('categoriaProduto')
const descricaoProduto = document.getElementById('descricaoProduto')
const precoProduto = document.getElementById('precoProduto')
const avaliacaoProduto = document.getElementById('avaliacaoProduto')
const formulario = document.getElementById('formProduto')
const campoIdProduto = document.getElementById('campoId')

// ===== 2. BUSCA DOS DADOS =====
async function carregarProduto(id) {
    try{
        const url = `https://fakestoreapi.com/products/${id}`
        const resposta = await fetch(url)
        const produto = await resposta.json()
        
        imagemProduto.src = produto.image
        imagemProduto.alt = produto.title
        nomeProduto.innerHTML = produto.title
        categoriaProduto.innerHTML = produto.category
        descricaoProduto.innerHTML = produto.description
        precoProduto.innerHTML = `R$ ${produto.price.toFixed(2)}`
        avaliacaoProduto.innerHTML = `Avaliação: ${produto.rating.rate} (${produto.rating.count} avaliações)`
    }
    catch(erro){
        aviso.innerHTML = 'Não foi possível carregar o produto. Tente novamente mais tarde'
    }
}

//evento de submissão do formulário
formulario.addEventListener('submit', (evento) => {
    evento.preventDefault()
    const id = Number(campoIdProduto.value)
    
    if (id) {
        carregarProduto(id)
        
        imagemVazia.style.display = 'none'
        //limpeza dos campos do formulário
        formulario.reset()
    }
    else{
        aviso.innerHTML = 'Digite um ID válido'
    }
})