// array.metodo(funcao de callback)
let original = [1,2,3,4,5]
// todos esses métodos, percorrem o array e passam cada um dos elementos como parâmetro para a função de callback
// retorno= array.map(funcao) -> retornam um array modificado (cada um dos elementos) sem alterar o array original

function dobrar(x){
    return x * 2
}

let quadrado = original.map((num)=> num**2)
let dobro = original.map((valor)=> dobrar(valor))
console.log(original, quadrado, dobro)

// retorno= array.filter(funcao) -> retorna um array com apenas os elementos que atenderem a condição da função 

let pares = original.filter((num)=> num%2==0 )
let paresQuadrado =  original.filter((num)=>{
    if(num%2==0){
        return num**2
    }
})
console.log(original, pares, paresQuadrado)
//** o filter sempre retornará o valor que é recebido com parâmetro caso a condição seja atendida ou tenha algum retorno */


// retorno= array.reduce(funcao) -> retorna apenas um valor que é a "redução" de todos os elementos do array
let valorAnterior = 1000
let total = original.reduce((soma, numero)=> soma+=numero)
let totalAcumulado = original.reduce((soma, numero)=> soma+=numero, valorAnterior)
console.log(total, totalAcumulado, original)


// array.forEach(funcao)

function mostrarNoConsole(valor){
    let dobro = valor * 2
    console.log(`${valor} recebido como parâmetro e modifiquei para ${dobro}`)
}
original.forEach((item)=> mostrarNoConsole(item))

console.log(produtos)
