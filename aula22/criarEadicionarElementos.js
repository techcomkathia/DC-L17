const divInfo = document.querySelector('.info')

divInfo.innerHTML= `
<ul>
    <li> Coisa1 </li>
    <li> Coisa1</li>
</ul>
`

// 2 métodos principais para criação de elementos: createElement e appendChild 

const lista = document.createElement('ol')
const item = document.createElement('li')
//elementos de tags de conteúdo precisam de 'innerHtml'
item.innerHTML = 'Coisa Lista 2'

//adicionar um elemento no html, precisamos de um elemento pai. Nesse caso div > ol > li

//ol é pai do li -> pai.appendChild(filho)
lista.appendChild(item)

//div > ol
divInfo.appendChild(lista)

/*
div
    ul
        li
        li
    ul

    ol
        li
    ol
div
*/

