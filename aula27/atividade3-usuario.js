//ATIVIDADE 3
//Acesse a API https://jsonplaceholder.typicode.com/users
// e crie um novo usuario.
//Use o método POST e exiba o status e a resposta da API no console.

// ===== 1. DADOS DO NOVO USUÁRIO =====
//objeto que será enviado no corpo da requisição
const novoUsuario = {
    "id": 1,
    "name": "Cleitinho Lima",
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

// ===== 2. ENVIO DOS DADOS (POST) =====
async function criarUsuario() {
    try{
        const url = 'https://jsonplaceholder.typicode.com/users'

        //configuração da requisição: método, cabeçalho e corpo
        const resposta = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            //o corpo precisa ser enviado como texto (JSON)
            body: JSON.stringify(novoUsuario)
        })

        const usuarioCriado = await resposta.json()
        const status = resposta.status

        console.log('Status:', status)
        console.log('Resposta da API:', usuarioCriado)

        //201 = recurso criado com sucesso
        if(status === 201){
            console.log('Usuário criado com sucesso')
        }
        else{
            console.log('Não foi possível criar o usuário')
        }
    }
    catch(erro){
        console.log('Erro na requisição', erro)
    }
}

criarUsuario()
