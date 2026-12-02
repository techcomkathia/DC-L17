// atividade 1  - Para o array de produtos mostre no console as informações no seguinte formato: Nome Produto - R$ preço - Quantidade Disponível : qtd - Avaliação : nota

produtos.forEach((item)=>{
    console.log('---------------------------')
    console.log(`Nome ${item.nome} - R$ ${item.preco} - Quantidade Disponível : ${item.quantidade} - Avaliação : ${item.notas}`)
    console.log('---------------------------')
})

//Atividade 4 
//Faça uma evolução da visualização dos dados da atividade 1. Cada produto vai ser mostrado no seguinte formato dentro da div #atividade1 no arquivo index
/*
<div id='nomeProduto'>
    <h1>Nome Produto</h1>
    <h2>Preço</h2>
    <h2>Quantidade Disponível</h2>
    <h3>Avaliação</h3>
</div>
*/