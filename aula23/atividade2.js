// Atividade 2 - Na black fraude do cleitinho foi padronizado um desconto por categoria. Então crie um array de "promoções" para exibir no site apenas nesse período de promoções. Os descontos serão:
//papelaria : 35 off
//móveis : 20 off
//livros : 50 off
//eletrônicos: 25 off

let descontos = produtos.map((item)=>{
    // cópia por valor do objeto (evita que o array original seja alterado)
    let itemComDesconto = {...item}

    if(itemComDesconto.categoria== 'papelaria'){
        itemComDesconto.desconto = 0.35
    }
    else if(itemComDesconto.categoria== 'moveis'){
        itemComDesconto.desconto = 0.20
    }
    else if(itemComDesconto.categoria== 'livros'){
        itemComDesconto.desconto = 0.50
    }
    else if(itemComDesconto.categoria== 'eletronicos'){
        itemComDesconto.desconto = 0.25
    }

    return itemComDesconto
})

//console.log(produtos, descontos)

//mostrar os produtos com desconto apenas se estiver no período promocional
function exibirProdutosProcionais(promocional){
    // se promocional true mostra o novo array modificado da promocao
    // se false  mostra o array original 
    promocional? console.log(descontos): console.log(produtos)
}

exibirProdutosProcionais(false)
