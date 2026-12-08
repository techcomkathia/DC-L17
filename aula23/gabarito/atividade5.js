// GABARITO - Atividade 5
// Mostrar TODOS os produtos, agrupados por categoria, dentro da div #atividade5

// 1. seleciona a div onde os blocos das categorias vão aparecer
const divAtividade5 = document.querySelector('#atividade5')

// 2. array com os nomes das categorias
const categorias = ['papelaria', 'moveis', 'livros', 'eletronicos']

// 3. para CADA categoria, monta um bloco com título + cards
categorias.forEach((categoria)=>{

    // a. cria a div da categoria e coloca a classe do CSS
    const divCategoria = document.createElement('div')
    divCategoria.classList.add('categoria')

    // b. cria o título com o nome da categoria
    const titulo = document.createElement('h1')
    titulo.innerHTML = categoria
    titulo.classList.add('categoria-titulo')

    // c. coloca o título dentro da div da categoria
    divCategoria.appendChild(titulo)

    // d. pega só os produtos dessa categoria (função da Atividade 3)
    const produtosDaCategoria = filtrarPorCategoria(produtos, categoria)

    // e. cria um card para cada produto (função da Atividade 4)
    produtosDaCategoria.forEach((produto)=>{
        adicionarCard(divCategoria, produto)
    })

    // f. coloca a div da categoria (já pronta) dentro da #atividade5
    divAtividade5.appendChild(divCategoria)
})


// DESAFIO EXTRA (opcional) - descobrir as categorias a partir do array produtos
// Para testar: apague a linha do passo 2 e tire os comentários das duas linhas abaixo.

// map -> pega só a categoria de cada produto: ['papelaria', 'papelaria', ..., 'livros', ...]
// const todasAsCategorias = produtos.map((item)=> item.categoria)

// filter -> fica só com a PRIMEIRA vez que cada categoria aparece (tira os repetidos)
// indexOf devolve a posição da primeira vez que o valor aparece no array
// const categorias = todasAsCategorias.filter((categoria, posicao)=> todasAsCategorias.indexOf(categoria) == posicao)
