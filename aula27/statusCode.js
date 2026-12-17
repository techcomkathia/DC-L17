//captar o status da resposta da API e exibir na tela
async function carregarStatus() {

try{
    const resposta = await fetch('https://fakestoreapi.com/products/18')
    const produto = await resposta.json()
    const status = await resposta.status
    console.log(status, produto)

    if(status === 200){
        console.log('Requisição bem sucedida')
    }
    else if(status === 404){
        console.log('Recurso não encontrado')
    }
}
catch(erro){
    console.log('Erro na requisição', erro)
}

}

carregarStatus()

//ATIVIDADE 3
//Acesse a API https://jsonplaceholder.typicode.com/users 
// e crie um novo usuario.
//Use o método POST e exiba o status e a resposta da API no console.

//O objeto enviado no corpo da requisição deve ter a seguinte estrutura:

let exemploUsuario = {
    "id": 1,
    "name": "Leanne Graham",
    "username": "Bret",
    "email": "Sincere@april.biz",
    "address": {
        "street": "Kulas Light",
        "suite": "Apt. 556",
        "city": "Gwenborough",
        "zipcode": "92998-3874",
        "geo": {
            "lat": "-37.3159",
            "lng": "81.1496"
            }
        },
    "phone": "1-770-736-8031 x56442",
    "website": "hildegard.org",
    "company": {
        "name": "Romaguera-Crona",
        "catchPhrase": "Multi-layered client-server neural-net",
        "bs": "harness real-time e-markets"
        }
}