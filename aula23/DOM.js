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




const divMain = document.querySelector('#atividade5')

function adicionarTitulo(texto){

    // FORMA 1: pelo innerHTML (escrevendo o HTML como texto)
    //o erro era pq estava faltando a propriedade innerHTML
    divMain.innerHTML += `<h1 class="categoria-titulo">${texto}</h1>`

    // FORMA 2: criando o elemento com o document
    let titulo = document.createElement('h1') // cria um <h1> vazio
    titulo.innerHTML = texto                  // coloca o texto dentro dele
    titulo.classList.add('categoria-titulo')  // coloca a classe do CSS (igual a class="..." no HTML)
    divMain.appendChild(titulo)               // adiciona o <h1> no final da div (pai)
}

adicionarTitulo('teste de funcao')


