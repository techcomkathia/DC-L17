let originalObjeto =  {
    nome: 'coisa', 
    quantidade: 10
}

let copiaObjeto = originalObjeto
let copiaObjeto2 = {...originalObjeto}
console.log(originalObjeto, copiaObjeto, copiaObjeto2)

delete  originalObjeto.quantidade
console.log(originalObjeto, copiaObjeto, copiaObjeto2)

