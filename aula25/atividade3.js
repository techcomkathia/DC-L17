// GABARITO - Atividade 3 - Monte sua Pizza

// ===== 1. SELEÇÃO DOS ELEMENTOS =====

// formulário inteiro (recebe os eventos 'change' e 'submit')
const formPizza = document.getElementById('formPizza')

// SELECT: o value é o preço do tamanho escolhido
const selectTamanho = document.getElementById('selectTamanho')

// CHECKBOXES: querySelectorAll pega TODOS os elementos com a classe .adicional
// (o resultado funciona como um array: dá para usar forEach)
const checkAdicionais = document.querySelectorAll('.adicional')

// os RADIOS não são selecionados aqui em cima:
// o radio marcado muda a cada clique, então ele é procurado dentro da função

// campos calculados (readonly: só o JavaScript escreve neles)
const campoTamanho = document.getElementById('campoTamanho')
const campoBorda = document.getElementById('campoBorda')
const campoAdicionais = document.getElementById('campoAdicionais')
const campoTotal = document.getElementById('campoTotal')

// parágrafo da confirmação do pedido
const mensagem = document.getElementById('mensagem')


// ===== 2. FUNÇÃO QUE CALCULA O PEDIDO =====
// é chamada a cada mudança no formulário, então sempre lê as opções atuais
function calcularPedido() {
    // TAMANHO (select): o value é o value da opção escolhida
    // "Escolha o tamanho" tem value="" e Number('') dá 0
    const precoTamanho = Number(selectTamanho.value)

    // BORDA (radio): :checked encontra só o radio que está marcado
    // como "Sem borda" já começa marcado, sempre existe um radio escolhido
    /*const bordaEscolhida = document.querySelector('input[name="borda"]:checked')
    const precoBorda = Number(bordaEscolhida.value)
    */
    const bordas = document.getElementByName('borda')
    
    let precoBorda = 0
    for(let i=0; i < bordas.length; i++ ){
        if(bordas[i].checked){
            precoBorda= Number(bordas[i].value)
        }
    }

    // ADICIONAIS (checkbox): soma só os que estão marcados
    // checked é true quando o checkbox está marcado
    let precoAdicionais = 0
    checkAdicionais.forEach((checkbox) => {
        if (checkbox.checked) {
            precoAdicionais = precoAdicionais + Number(checkbox.value)
        }
    })

    // TOTAL: soma das três partes
    const total = precoTamanho + precoBorda + precoAdicionais

    // mostra os resultados nos campos
    // toFixed(2) deixa sempre com 2 casas decimais: 6.50, 40.00...
    campoTamanho.value = `R$ ${precoTamanho.toFixed(2)}`
    campoBorda.value = `R$ ${precoBorda.toFixed(2)}`
    campoAdicionais.value = `R$ ${precoAdicionais.toFixed(2)}`
    campoTotal.value = `R$ ${total.toFixed(2)}`
}


// ===== 3. EVENTOS =====

// o evento 'change' acontece quando o select muda e quando um radio ou checkbox
// é marcado/desmarcado. Colocando no formulário, ele vale para TODOS os campos de dentro
formPizza.addEventListener('change', calcularPedido)

// envio do pedido (clique em "Fazer pedido")
// o select tem required: sem tamanho, o navegador nem deixa este evento acontecer
formPizza.addEventListener('submit', (evento) => {
    // impede a página de recarregar
    evento.preventDefault()

    // mostra a confirmação ANTES de limpar (depois do reset o total volta a 0)
    mensagem.innerHTML = `Pedido confirmado! Total: ${campoTotal.value}`

    // limpa o formulário: volta para "Escolha o tamanho", "Sem borda" e nada marcado
    formPizza.reset()

    // o reset() não dispara o 'change', então recalculamos para o resumo voltar a R$ 0.00
    calcularPedido()
})
