const senha = 123
const nome = 'adm'
const email = 'adm@email.com'

let senhaU = Number(prompt('Digite a senha'))
let nomeU = prompt('Digite seu nome')
let emailU = prompt('Digite seu email')

let mensagemErro= 'Campos com erro: '

try{
    if(senhaU != senha){
        mensagemErro += ' Senha'
    }
    if(nomeU != nome){
        mensagemErro += ' nome'
    }
    if(emailU != email){
        mensagemErro += ' email '
    }
    if(mensagemErro != 'Campos com erro: '){
        throw new Error(`Acesso negado. Dados incorretos ${mensagemErro}`)
    }

    console.log('Acesso permitido. Bem-vindo(a) ao sistema!')

}
catch(erro){
    console.log('Ocorreu um erro:', erro.message)
}