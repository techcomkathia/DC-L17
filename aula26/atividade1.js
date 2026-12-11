// ===== 1. SELEÇÃO DOS ELEMENTOS =====
const formCep = document.getElementById('formCep')             // evento (submit)
const campoCep = document.getElementById('campoCep')           // informação (CEP digitado)
const aviso = document.getElementById('aviso')                 // "Buscando...", erros
const campoEndereco = document.getElementById('campoEndereco') // onde o endereço aparece

//Atividade em 2 etapas :

//Primeira Etapa:
/*Consumir a api Via CEP e mostrar os dados no console, testando a lógica do cep certo e o cep inválido. Sem usar interface*/


/*
fetch(url)
    .then( converter o objeto resposta/JSON para obj js)
    .then(mostrar dados)
    .catch(tratar o erro)
*/

//Teste esse fetch com um cep certo, um cep errado, sem passar cep como parâmetro.

function buscarCep(cep){
    let url = `https://viacep.com.br/ws/${cep}/json/`

    fetch(url)
        .then((resposta) => resposta.json())
        .then((dados) =>{

            // cep com 8 dígitos, mas que não existe: a API devolve { erro: "true" }
            if (dados.erro) {
                aviso.innerHTML = 'CEP não encontrado.'
                campoEndereco.value = ''
                return
            }

            // textarea usa .value (igual ao input)
            // \n quebra a linha dentro do texto
            campoEndereco.value = `CEP: ${dados.cep}\nLogradouro: ${dados.logradouro}\nBairro: ${dados.bairro}\nCidade: ${dados.localidade}\nEstado: ${dados.uf}`

            aviso.innerHTML = '' // deu certo: tira o "Buscando..."
            formCep.reset()
        })
        .catch((erro) => {
            // erro de conexão (internet caiu, API fora do ar...)
            // o catch do fetch é que avisa o usuário, porque o erro acontece depois
            console.log('Ocorreu um erro:', erro.message)
            aviso.innerHTML = 'Algo deu errado. Tente mais tarde'
            campoEndereco.value = ''
        })

}

formCep.addEventListener('submit', (evento) => {
    evento.preventDefault() //evitar que a página seja recarregada

    let cep = campoCep.value
    //verificar se o cep foi informado e se possui a quantidade de digitos necessária
    if(!cep || cep.length !== 8) {
        aviso.innerHTML= `O cep precisa conter 8 dígitos numéricos`
        return
    }

    aviso.innerHTML = 'Buscando...' //enquanto a função assíncrona será executada
    buscarCep(cep)
})
