const atividade4 = document.querySelector("#atividade4")


produtos.forEach((item)=>{
    atividade4.innerHTML+=`
    <div id="${item.nome}" class="card-produto">
        <h1 class="card-nome">${item.nome}</h1>
        <h2 class="card-preco">${item.preco}</h2>
        <h2 class="card-quantidade">Quantidade Disponível: ${item.quantidade}</h2>
        <h3 class="card-avaliacao">Avaliação: ${item.notas}</h3>
    </div>
    `
})

//Atividade 4 
//Faça uma evolução da visualização dos dados da atividade 1. Cada produto vai ser mostrado no seguinte formato dentro da div #atividade1 no arquivo index
/*
<div id='nomeProduto' class="card-produto">
    <h1 class="card-nome">Nome Produto</h1>
    <h2 class="card-preco">Preço</h2>
    <h2 class="card-quantidade">Quantidade Disponível</h2>
    <h3 class="card-avaliacao">Avaliação</h3>
</div>
*/


// recebe o elemento pai (onde o card vai aparecer) e o produto
function adicionarCard(elementoPai, item){
    // innerHTML += adiciona o card no HTML do pai, sem apagar o que já existe
    // (só elementoPai += ... não muda a tela, como vimos no DOM.js)
    elementoPai.innerHTML+=`
    <div id="${item.nome}" class="card-produto">
        <h1 class="card-nome">${item.nome}</h1>
        <h2 class="card-preco">${item.preco}</h2>
        <h2 class="card-quantidade">Quantidade Disponível: ${item.quantidade}</h2>
        <h3 class="card-avaliacao">Avaliação: ${item.notas}</h3>
    </div>
    `
}
