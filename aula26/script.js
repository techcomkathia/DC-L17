try{
    //é o que pode ocasionar um erro
    const numero = 8
    console.log(numero)
    numero = 10
    alert('Não serei executado por causa do erro')
}
catch(erro){
    //é o que será executado quando o erro for "levantado"
    console.log('Ocorreu um erro:', erro.message)
}

alert('Fui executada pois o erro foi tratado na linha 22')


let senhaCorreta= '123'

//função de entrada e validação do usuario
try{
    let senhaUser = prompt('Digite a sua senha')
    if(senhaUser != senhaCorreta){
        throw new Error('Senha incorreta')
        //criação de um erro com mensagem personalizada
    }
    console.log('Senha correta, acesso permitido')
}
catch(erro){
    console.log('Ocorreu um erro:', erro.message)
    //tratamento desse erro. 
}
alert('Fui executada pois o erro foi tratado na linha 38')


fetch('https://fakestoreapi.com/products/1')//promisse (sucesso / erro -> comunicação assíncrona)
    //o fetch tem por padrão o método get (ler)
    .then(resposta => {
        console.log(resposta)
        return resposta.json()})//converter o objeto resposta em JSON para obj js
    .then(dados =>{
        console.log(dados)
        return 'alguma coisa'
    } )
    .then((retornoFuncaoAnterior) => console.log(retornoFuncaoAnterior))//exibir o retorno da função anterior
    .catch(erro => console.log('Ocorreu um erro:', erro.message))//exibir os dados no console