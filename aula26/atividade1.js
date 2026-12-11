// ===== 1. SELEÇÃO DOS ELEMENTOS =====
const formCep = document.getElementById('formCep')             // evento (submit)
const campoCep = document.getElementById('campoCep')           // informação (CEP digitado)
const aviso = document.getElementById('aviso')                 // "Buscando...", erros
const campoEndereco = document.getElementById('campoEndereco') // onde o endereço aparece

//Atividade em 2 etapas :

//Primeira Etapa: 
/*Consumir a api Via CEP e mostrar os dados no cosole, testando a lógica do cep certo e o cep inválido. Sem usar interface*/


/*
fecth(url)
    .then( converter o objeto resposta/JSON para obj js)
    .then(mostrar dados)
    .catch(tratar o erro)
*/

//Teste esse fecth com um cep certo, um cep errado, sem passar cep como parâmetro. 

function buscarCep(cep){
    let url = `https://viacep.com.br/ws/${cep}/json`

    fetch(url)
        .then((resposta) => resposta.json())
        .then((dados) => console.log(`
            CEP: ${dados.cep}
            Logradouro: ${dados.logradouro}
            Bairro: ${dados.bairro}
            Cidade: ${dados.localidade}
            Estado: ${dados.uf}
        `))
        .catch((erro) => console.log('Ocorreu um erro:', erro.message))

}

buscarCep('01001000') //cep certo
buscarCep('0100100')  //cep errado
buscarCep('')