//seleção dos elementos

const formulario =  document.getElementById('formCracha')
const campoImagem = document.getElementById('campoImagem')
const campoNome = document.getElementById('campoNome')
const campoCargo = document.getElementById('campoCargo')
const aviso = document.getElementById('aviso')

const crachaFoto = document.getElementById('crachaFoto')
const crachaNome = document.getElementById('crachaNome')
const crachaCargo = document.getElementById('crachaCargo')
const cracha = document.getElementById('cracha')

formulario.addEventListener('submit', (e)=>{
    e.preventDefault() // para que a página não seja recarregada

    //verificar se algum campo está vazio
    if(campoImagem.value == '' || campoNome.value == '' || campoCargo.value == ''){
        aviso.innerHTML = 'Todos os campos precisam ser preenchidos'
    }

    crachaFoto.src = campoImagem.value
    crachaFoto.alt = `${campoNome.value} foto`

    crachaNome.innerHTML = campoNome.value
    crachaCargo.innerHTML = campoCargo.value

    cracha.classList.remove('oculto')
    formulario.reset() //limpar os campos do formulário    

})