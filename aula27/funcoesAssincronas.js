// consumo de api com fecth e then
fetch('https://fakestoreapi.com/products')
    .then(resposta => resposta.json()) //objeto resposta convertido para objeto js
    .then(produtos => {
        console.log('Produtos recebidos:', produtos)
    })
    .catch(erro => {
        console.error('Ocorreu um erro:', erro)
    }) // capta o erro caso ocorra algum problema na requisição


async function carregarProdutos() {
    try{
        //todo o processamento da função que pode gerar erro deve ficar dentro do bloco try
        let resposta = await fetch('https://fakestoreapi.com/products') 
        let produtos = await resposta.json()
        console.log('Produtos recebidos:', produtos)
        //await pausa a execução da função até que a promessa seja resolvida, ou seja, até que a resposta seja recebida
        // todos os locais que dependem de uma resposta de uma promisse devem utilizar o await para garantir que a resposta seja recebida antes de continuar a execução do código
    }
    catch(erro){
        //tratamento do erro
        console.error('Ocorreu um erro:', erro)
    }


}