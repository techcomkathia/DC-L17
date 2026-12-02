//METODOS SELECÃO DE ELEMENTOS
// GET -> document.getElementsBy
//tagName -> retorna uma coleção HTML 
//className -> retorna uma coleção HTML 
//GET -> document.getElementByid -> retorna apenas um elemento


//QUERYSELECTOR->
//document.querySelector( seletor de css) -> retorna apenas o PRIMEIRO elemento encontrado
//document.querySelectorAll( seletor de css) -> retorna todos os elementos em um NODE list

const divExemplo = document.querySelector('#exemplo')
//conteúdo
divExemplo.innerHTML = '<h1>Teste</h1>'
divExemplo.innerHTML += '<h2>Teste</h2>'
divExemplo.innerHTML += '<p>Teste</p>'
//css
divExemplo.style.color = 'red'
// lista de classes
divExemplo.classList.add('classe')


//conteúdo