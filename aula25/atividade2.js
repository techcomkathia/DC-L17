// GABARITO - Atividade 2 - Conta do Restaurante

// ===== 1. SELEÇÃO DOS ELEMENTOS =====

// formulário inteiro (usado no desafio extra: um único evento 'input' no formulário)
const formConta = document.getElementById('formConta')

// campos que o cliente preenche (valores dos pedidos)
const campoEntrada = document.getElementById('campoEntrada')
const campoPrato = document.getElementById('campoPrato')
const campoBebidas = document.getElementById('campoBebidas')
const campoSobremesa = document.getElementById('campoSobremesa')

// campos calculados (readonly: só o JavaScript escreve neles)
const campoSubtotal = document.getElementById('campoSubtotal')
const campoServico = document.getElementById('campoServico')
const campoTotal = document.getElementById('campoTotal')



function calcularConta() {
    // array com valor para cada campo de pedido, na mesma ordem
    // Number() transforma o texto do campo em número ('20' vira 20)
    // || 0: se o valor não for um número válido, vale 0 na conta
    // (campo vazio já dá 0, porque Number('') é 0)
    const pedidos = [
        Number(campoEntrada.value) || 0 , 
        Number(campoPrato.value) || 0, 
        Number(campoBebidas.value) || 0, 
        Number(campoSobremesa.value) || 0
    ]
    
    //calcular o subtotal pelo método reduce() do array
    const subtotal = pedidos.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0)   

    const servico = subtotal * 0.1 // 10% de serviço
    const total = subtotal + servico

    //preencher os campos calculados com os valores formatados em reais

    campoSubtotal.value = `R$ ${subtotal.toFixed(2)}`
    campoServico.value = `R$ ${servico.toFixed(2)}`
    campoTotal.value = `R$ ${total.toFixed(2)}`
}

//adicionar os eventos de mudança para os elementos da conta
campoEntrada.addEventListener('change', calcularConta)
campoPrato.addEventListener('change', calcularConta)
campoBebidas.addEventListener('change', calcularConta)
campoSobremesa.addEventListener('change', calcularConta)

