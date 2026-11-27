//etapas : criar os elementos/ adicionar conteúdo / atribuir filho ao pai.

//Mostre as seguintes informações dentro de uma div:
let infos= ['Cleitinho', '10 anos', 'cletinho@gatolaranja.com'] // h1, h2, h2
//Crie uma div com id no html e insira as informações acima, usando os métodos createElement e appendChild

const atividade2 = document.querySelector('#atividade2')

const nome = document.createElement('h1')
const idade = document.createElement('h2')
const email = document.createElement('h2')

nome.innerHTML = infos[0]
idade.innerHTML = infos[1]
email.innerHTML = infos[2]

atividade2.appendChild(nome)
atividade2.appendChild(idade)
atividade2.appendChild(email)