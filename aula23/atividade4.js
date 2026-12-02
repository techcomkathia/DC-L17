const atividade4 = document.querySelector("#atividade4")

produtos.forEach((item)=>{
    atividade4.innerHTML+=`
    <div id="${item.nome}" style="border:1px solid black">
        <h1>${item.nome}</h1>
        <h2>${item.preco}</h2>
        <h2>Quantidade Disponível: ${item.quantidade}</h2>
        <h3>Avaliação: ${item.notas}</h3>
    </div>
    `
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


function adicionarCard(elementoPai, item){
    elementoPai+=`
    <div id="${item.nome}" style="border:1px solid black">
        <h1>${item.nome}</h1>
        <h2>${item.preco}</h2>
        <h2>Quantidade Disponível: ${item.quantidade}</h2>
        <h3>Avaliação: ${item.notas}</h3>
    </div>
    `
}
