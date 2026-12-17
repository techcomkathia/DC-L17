// ===== 1. SELEÇÃO DOS ELEMENTOS =====
const listaProdutos = document.getElementById('listaProdutos')
const templateCard = document.getElementById('templateCard')
const aviso = document.getElementById('aviso')
const filtroCategoria = document.getElementById('filtroCategoria')

// ===== 2. BUSCA DOS PRODUTOS =====
async function carregarProdutos() {
    try{
        const url = 'https://fakestoreapi.com/products'
        const resposta = await fetch(url)
        const produtos = await resposta.json()

       //limpa a lista de produtos
        listaProdutos.innerHTML = ''
        //percorrer o array de produtos e criar um card para cada produto
        produtos.forEach(produto => {
            //criação de um card vazio para cada produto
            const card = document.createElement('article')
            card.classList.add('card-produto')
            //preenchimento do card com os dados do produto
            card.innerHTML = `
                <img class="imagem-produto" alt="${produto.title}" src="${produto.image}">
                <p class="categoria">${produto.category}</p>
                <h2 class="nome-produto">${produto.title}</h2>
                <p class="descricao">${produto.description}</p>
                <div class="rodape-card">
                    <p class="preco">R$ ${produto.price.toFixed(2)}</p>
                    <p class="avaliacao">Nota: ${produto.rating.rate} (${produto.rating.count} avaliações)</p>
                </div>
            `
            //adiciona o card à lista de produtos
            listaProdutos.appendChild(card)
        })
    }
    catch(erro){
        aviso.innerHTML = 'Não foi possível carregar o produto. Tente novamente mais tarde'
    }
}


// Desafio extra: filtre os produtos quando o valor do select mudar.

carregarProdutos()