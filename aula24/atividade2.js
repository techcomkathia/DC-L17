// seleção dos elementos que vão ser manipulados ou disparam os eventos
const lousa = document.querySelector('#centroLousa')
const btnVermelho = document.querySelector('#botaoVermelho')
const btnVerde = document.querySelector('#botaoVerde')
const btnAzul = document.querySelector('#botaoAzul')

function trocarCor(cor){

    lousa.style.backgroundColor= cor

}

btnVermelho.addEventListener('click', ()=> trocarCor('red'))
btnVerde.addEventListener('click', ()=> trocarCor('green'))
btnAzul.addEventListener('click', ()=> trocarCor('blue'))


lousa.addEventListener('mouseOver', ()=> trocarCor('black') )