// GABARITO - Atividade 1 - A Lâmpada

// ===== 1. SELECIONANDO OS ELEMENTOS =====

const lampada = document.getElementById('lampada')
const aviso = document.getElementById('aviso')


// ===== 2. ARRAY DE IMAGENS =====
// posição 0 = quebrada | posição 1 = apagada | posição 2 = acesa

const imagens = [
    {
        nome: 'Lâmpada quebrada',
        imagem: 'https://raw.githubusercontent.com/techcomkathia/DC-L17/main/aula24/img/lampada-quebrada.svg'
    },
    {
        nome: 'Lâmpada apagada',
        imagem: 'https://raw.githubusercontent.com/techcomkathia/DC-L17/main/aula24/img/lampada-apagada.svg'
    },
    {
        nome: 'Lâmpada acesa',
        imagem: 'https://raw.githubusercontent.com/techcomkathia/DC-L17/main/aula24/img/lampada-acesa.svg'
    }
]


// ===== 3. FUNÇÃO QUE MUDA A IMAGEM =====
// recebe a posição do array de imagens e troca o src e o alt da lâmpada
// (o alt guarda o estado atual: é ele que as funções dos botões conferem)

function mudarLampada(posicao) {
    lampada.src = imagens[posicao].imagem
    lampada.alt = imagens[posicao].nome
}


// ===== 4. FUNÇÕES DOS BOTÕES =====
// cada função confere o alt da imagem para saber o estado da lâmpada:
// se a ação for permitida, muda a imagem; se não, só mostra o aviso

// TROCAR: só funciona se a lâmpada estiver quebrada -> fica apagada
function trocar() {
    if (lampada.alt === imagens[0].nome) {          // quebrada
        mudarLampada(1)
        aviso.innerHTML = 'Lâmpada trocada! Agora ela está apagada.'
    }
    else if (lampada.alt === imagens[2].nome) {     // acesa
        aviso.innerHTML = 'Perigo! Apague a lâmpada antes de trocar.'
    }
    else {                                          // apagada
        aviso.innerHTML = 'A lâmpada já está nova, não precisa trocar.'
    }
}

// ACENDER: só funciona se a lâmpada estiver apagada -> fica acesa
function acender() {
    if (lampada.alt === imagens[1].nome) {          // apagada

        // DESAFIO EXTRA 2 - Lâmpada que queima: 20% de chance
        // Math.random() sorteia um número entre 0 e 1
        // menor que 0.2 acontece em 20% das vezes
        if (Math.random() < 0.2) {
            mudarLampada(0)
            aviso.innerHTML = 'Ops! A lâmpada queimou. Troque a lâmpada.'
        }
        else {
            mudarLampada(2)
            aviso.innerHTML = 'Luz acesa!'
            // DESAFIO EXTRA 1 - Ilumine o quarto
            document.body.classList.add('quarto-iluminado')
        }
    }
    else if (lampada.alt === imagens[0].nome) {     // quebrada
        aviso.innerHTML = 'A lâmpada está quebrada. Troque a lâmpada primeiro.'
    }
    else {                                          // acesa
        aviso.innerHTML = 'A lâmpada já está acesa.'
    }
}

// APAGAR: só funciona se a lâmpada estiver acesa -> fica apagada
function apagar() {
    if (lampada.alt === imagens[2].nome) {          // acesa
        mudarLampada(1)
        aviso.innerHTML = 'Luz apagada!'
        // DESAFIO EXTRA 1 - o quarto volta a ficar escuro
        document.body.classList.remove('quarto-iluminado')
    }
    else if (lampada.alt === imagens[0].nome) {     // quebrada
        aviso.innerHTML = 'A lâmpada está quebrada. Troque a lâmpada primeiro.'
    }
    else {                                          // apagada
        aviso.innerHTML = 'A lâmpada já está apagada.'
    }
}
