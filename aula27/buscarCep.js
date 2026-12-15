async function buscarCep(cep) {

    try {
        let resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`) //objeto resposta da requisição
        let endereco = await resposta.json() //objeto resposta convertido para objeto js

        //mostrar as informações do endereço no console ou em elementos HTML/ Document
        console.log('Endereço recebido:', endereco)

    }
    catch (erro) {
        console.error('Ocorreu um erro:', erro)
    }

}