// Atividade 3 - O Cleitinho quer criar departamentos mais organizados dentro site, pra isso você precisa categorizar os produtos em arrays separados. Crie uma função que receba o array original (com todos os produtos de todas as categorias) e um nome de categoria. Essa função deverá retornar o array filtrado, com apenas os produtos da categoria recebida como parâmetro.
function filtrarPorCategoria(arrayProdutos, categoria){

    let arrayFiltrado = arrayProdutos.filter((item)=> item.categoria == categoria)

    return arrayFiltrado

}

let livros = filtrarPorCategoria(produtos, 'livros')
console.log(livros)

let eletronicos = filtrarPorCategoria(produtos, 'eletronicos')
console.log(eletronicos)

let moveis = filtrarPorCategoria(produtos, 'moveis')
console.log(moveis)


let papelaria = filtrarPorCategoria(produtos, 'papelaria')
console.log(papelaria)