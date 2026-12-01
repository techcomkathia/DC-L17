// atividade 1  - Para o array de produtos mostre no console as informações no seguinte formato: Nome Produto - R$ preço - Quantidade Disponível : qtd - Avaliação : nota

produtos.forEach((item)=>{
    console.log('---------------------------')
    console.log(`Nome ${item.nome} - R$ ${item.preco} - Quantidade Disponível : ${item.quantidade} - Avaliação : ${item.notas}`)
    console.log('---------------------------')
})