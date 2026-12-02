let produtos = [
  {
    "id": 1,
    "nome": "Caderno Espiral Capa Dura 10 Matérias",
    "descricao": "Caderno universitário de 200 folhas com estampa minimalista e folhas pautadas de alta gramatura.",
    "preco": 34.90,
    "desconto": 0.10,
    "quantidade": 120,
    "notas": 4.8,
    "quantidade_compras": 540,
    "categoria": "papelaria"
  },
  {
    "id": 2,
    "nome": "Kit Canetas em Gel Coloridas 12 Cores",
    "descricao": "Canetas com ponta fina 0.5mm, tinta de secagem rápida e escrita macia para lettering e resumos.",
    "preco": 49.90,
    "desconto": 0.15,
    "quantidade": 85,
    "notas": 4.9,
    "quantidade_compras": 890,
    "categoria": "papelaria"
  },
  {
    "id": 3,
    "nome": "Bloco de Notas Adesivas Post-it Pastel",
    "descricao": "Bloco com 400 folhas autoadesivas em tons pastéis variados, ideal para marcações e lembretes.",
    "preco": 22.50,
    "desconto": 0.05,
    "quantidade": 200,
    "notas": 4.7,
    "quantidade_compras": 1250,
    "categoria": "papelaria"
  },
  {
    "id": 4,
    "nome": "Agenda Planner Semanal 2027",
    "descricao": "Planner com visão semanal e mensal, capa dura revestida e suporte para caneta embutido.",
    "preco": 79.90,
    "desconto": 0.20,
    "quantidade": 60,
    "notas": 4.6,
    "quantidade_compras": 310,
    "categoria": "papelaria"
  },
  {
    "id": 5,
    "nome": "Marcador de Página Metálico (Marca-páginas)",
    "descricao": "Conjunto com 3 marcadores de página de metal dourado em formato geométrico elegante.",
    "preco": 18.00,
    "desconto": 0.0,
    "quantidade": 150,
    "notas": 4.5,
    "quantidade_compras": 210,
    "categoria": "papelaria"
  },
  {
    "id": 6,
    "nome": "Corretivo em Fita 6m x 5mm",
    "descricao": "Corretivo em fita ergonômico, de secagem instantânea, que não deixa marcas na cópia.",
    "preco": 12.90,
    "desconto": 0.10,
    "quantidade": 110,
    "notas": 4.4,
    "quantidade_compras": 460,
    "categoria": "papelaria"
  },
  {
    "id": 7,
    "nome": "Livro: Clean Code - Código Limpo",
    "descricao": "Guia essencial de boas práticas de desenvolvimento de software escrito por Robert C. Martin.",
    "preco": 89.90,
    "desconto": 0.15,
    "quantidade": 45,
    "notas": 4.9,
    "quantidade_compras": 1820,
    "categoria": "livros"
  },
  {
    "id": 8,
    "nome": "Livro: O Pequeno Príncipe",
    "descricao": "Edição clássica de capa dura com as ilustrações originais aquareladas do autor Antoine de Saint-Exupéry.",
    "preco": 39.90,
    "desconto": 0.10,
    "quantidade": 90,
    "notas": 4.9,
    "quantidade_compras": 2450,
    "categoria": "livros"
  },
  {
    "id": 9,
    "nome": "Livro: Orgulho e Preconceito",
    "descricao": "Romance clássico de Jane Austen em edição especial de colecionador com sobrecapa.",
    "preco": 45.00,
    "desconto": 0.25,
    "quantidade": 30,
    "notas": 4.8,
    "quantidade_compras": 930,
    "categoria": "livros"
  },
  {
    "id": 10,
    "nome": "Livro: Arquitetura Limpa",
    "descricao": "O guia do artesão para estrutura e design de software por Robert C. Martin.",
    "preco": 94.90,
    "desconto": 0.10,
    "quantidade": 40,
    "notas": 4.7,
    "quantidade_compras": 740,
    "categoria": "livros"
  },
  {
    "id": 11,
    "nome": "Livro: Dom Casmurro",
    "descricao": "Uma das obras-primas de Machado de Assis, explorando os dilemas e ciúmes de Bentinho.",
    "preco": 29.90,
    "desconto": 0.05,
    "quantidade": 75,
    "notas": 4.6,
    "quantidade_compras": 620,
    "categoria": "livros"
  },
  {
    "id": 12,
    "nome": "Mouse Sem Fio Ergonômico Bluetooth",
    "descricao": "Mouse óptico silencioso com bateria recarregável via USB-C e conexão de múltiplos dispositivos.",
    "preco": 119.90,
    "desconto": 0.20,
    "quantidade": 50,
    "notas": 4.7,
    "quantidade_compras": 1100,
    "categoria": "eletronicos"
  },
  {
    "id": 13,
    "nome": "Teclado Mecânico Sem Fio RGB Compacto",
    "descricao": "Teclado formato 65% com switches mecânicos de alta durabilidade e iluminação personalizável.",
    "preco": 349.90,
    "desconto": 0.15,
    "quantidade": 25,
    "notas": 4.9,
    "quantidade_compras": 650,
    "categoria": "eletronicos"
  },
  {
    "id": 14,
    "nome": "Headset Gamer com Microfone Retrátil",
    "descricao": "Fone de ouvido com som surround 7.1, almofadas macias em couro sintético e cancelamento de ruído.",
    "preco": 229.90,
    "desconto": 0.10,
    "quantidade": 35,
    "notas": 4.6,
    "quantidade_compras": 920,
    "categoria": "eletronicos"
  },
  {
    "id": 15,
    "nome": "Suporte Ajustável para Notebook de Alumínio",
    "descricao": "Suporte dobrável e portátil com regulagem de altura para melhor ergonomia e refrigeração do laptop.",
    "preco": 89.90,
    "desconto": 0.30,
    "quantidade": 65,
    "notas": 4.8,
    "quantidade_compras": 1430,
    "categoria": "eletronicos"
  },
  {
    "id": 16,
    "nome": "Hub USB-C 7 em 1 com Saída HDMI e Leitor SD",
    "descricao": "Adaptador multiuso em alumínio com portas USB 3.0, leitor de cartões e suporte a vídeo 4K.",
    "preco": 159.90,
    "desconto": 0.10,
    "quantidade": 40,
    "notas": 4.5,
    "quantidade_compras": 510,
    "categoria": "eletronicos"
  },
  {
    "id": 17,
    "nome": "Ring Light LED 10 Polegadas com Tripé",
    "descricao": "Iluminador circular com ajuste de temperatura de cor e intensidade para chamadas de vídeo e fotos.",
    "preco": 79.90,
    "desconto": 0.05,
    "quantidade": 55,
    "notas": 4.4,
    "quantidade_compras": 680,
    "categoria": "eletronicos"
  },
  {
    "id": 18,
    "nome": "Cadeira de Escritório Ergonômica Presidente",
    "descricao": "Cadeira com encosto em tela mesh respirável, apoio para lombar regulável e braços 3D.",
    "preco": 899.90,
    "desconto": 0.15,
    "quantidade": 15,
    "notas": 4.7,
    "quantidade_compras": 340,
    "categoria": "moveis"
  },
  {
    "id": 19,
    "nome": "Mesa Escrivaninha Industrial em L com Pés de Metal",
    "descricao": "Mesa espaçosa em estilo industrial com estrutura metálica reforçada e tampo em MDF amadeirado.",
    "preco": 549.90,
    "desconto": 0.20,
    "quantidade": 10,
    "notas": 4.6,
    "quantidade_compras": 215,
    "categoria": "moveis"
  },
  {
    "id": 20,
    "nome": "Estante Livraria 5 Prateleiras Estilo Boho",
    "descricao": "Estante vertical multiuso com design contemporâneo combinando tons escuros e estrutura firme.",
    "preco": 420.00,
    "desconto": 0.10,
    "quantidade": 12,
    "notas": 4.8,
    "quantidade_compras": 180,
    "categoria": "moveis"
  },
  {
    "id": 21,
    "nome": "Mesa de Cabeceira Retrô com Gaveta",
    "descricao": "Criado-mudo compacto com pés palito em madeira maciça e puxador metálico delicado.",
    "preco": 199.90,
    "desconto": 0.15,
    "quantidade": 20,
    "notas": 4.5,
    "quantidade_compras": 410,
    "categoria": "moveis"
  },
  {
    "id": 22,
    "nome": "Gaveteiro Volante 3 Gavetas com Rodízios",
    "descricao": "Armário organizador compacto para escritório com fechadura central e rodízios em silicone.",
    "preco": 319.90,
    "desconto": 0.05,
    "quantidade": 18,
    "notas": 4.3,
    "quantidade_compras": 150,
    "categoria": "moveis"
  },
  {
    "id": 23,
    "nome": "Poltrona Decorativa Costela com Pés de Ferro",
    "descricao": "Poltrona confortável revestida em tecido suede de alta qualidade, ideal para salas de estar ou leitura.",
    "preco": 680.00,
    "desconto": 0.25,
    "quantidade": 8,
    "notas": 4.9,
    "quantidade_compras": 130,
    "categoria": "moveis"
  },
  {
    "id": 24,
    "nome": "Luminária de Mesa Articulada Pixels",
    "descricao": "Luminária de mesa estilo industrial com braço articulado em metal e base pesada para estabilidade.",
    "preco": 129.90,
    "desconto": 0.10,
    "quantidade": 30,
    "notas": 4.7,
    "quantidade_compras": 590,
    "categoria": "eletronicos"
  },
  {
    "id": 25,
    "nome": "Mousepad Grande Estendido com Borda Costurada",
    "descricao": "Mousepad gamer e de escritório com superfície speed, base emborrachada antiderrapante e 90x40cm.",
    "preco": 59.90,
    "desconto": 0.20,
    "quantidade": 70,
    "notas": 4.9,
    "quantidade_compras": 1120,
    "categoria": "papelaria"
  }
]


// atividade 1  - Para o array de produtos mostre no console as informações no seguinte formato: Nome Produto - R$ preço - Quantidade Disponível : qtd - Avaliação : nota


// Atividade 2 - Na black fraude do Cleitinho foi padronizado um desconto por categoria. Então crie um array de "promoções" para exibir no site apenas nesse período de promoções. Os descontos serão:
//papelaria : 35 off
//móveis : 20 off
//livros : 50 off
//eletrônicos: 25 off

// Atividade 3 - O Cleitinho quer criar departamentos mais organizados dentro site, pra isso você precisa categorizar os produtos em arrays separados. Crie uma função que receba o array original (com todos os produtos de todas as categorias) e um nome de categoria. Essa função deverá retornar o array filtrado, com apenas os produtos da categoria recebida como parâmetro.


// Atividade 5 - O Cleitinho quer ver a loja separada por departamentos. Mostre na tela TODOS os produtos, agrupados por categoria, dentro da div de id "atividade5" do index.html.

/*
OBJETIVO
Para cada categoria (papelaria, moveis, livros e eletronicos), crie um bloco com o título da categoria e os cards dos produtos dela.

ESTRUTURA FINAL ESPERADA (o <h1>Todas as Categorias</h1> já está no index.html):

<div id="atividade5" class="secao">
    <h1 class="titulo-secao">Todas as Categorias</h1>

    <div class="categoria">
        <h1 class="categoria-titulo">papelaria</h1>
        <!-- cards dos produtos de papelaria, gerados pela função adicionarCard -->
    </div>

    <div class="categoria">
        <h1 class="categoria-titulo">moveis</h1>
        <!-- cards dos produtos de moveis -->
    </div>

    ... e assim por diante para livros e eletronicos
</div>

PASSO A PASSO
1. Selecione a div #atividade5 com document.querySelector.
2. Crie um array com os nomes das categorias:
   ['papelaria', 'moveis', 'livros', 'eletronicos']
3. Percorra esse array (forEach). Para CADA categoria:
   a. Crie uma <div> com document.createElement('div') e adicione a classe 'categoria' (classList.add).
   b. Crie um <h1> com document.createElement('h1'), coloque o nome da categoria nele (innerHTML) e adicione a classe 'categoria-titulo'.
   c. Coloque o <h1> dentro da div da categoria (appendChild).
   d. Use a função da Atividade 3 (filtrarPorCategoria) para pegar só os produtos dessa categoria.
   e. Percorra os produtos filtrados e chame adicionarCard(divDaCategoria, produto) para cada um.
   f. Coloque a div da categoria dentro da #atividade5 (appendChild).

CSS PRONTO (style.css) - classes que você pode usar:
- categoria / categoria-titulo          -> div e título de cada categoria
- card-produto / card-nome / card-preco
  card-quantidade / card-avaliacao      -> card do produto (já usadas na adicionarCard)

FUNÇÕES QUE VOCÊ VAI REAPROVEITAR
- filtrarPorCategoria(arrayProdutos, categoria)  -> Atividade 3 (atividade3.js)
- adicionarCard(elementoPai, item)               -> Atividade 4 (atividade4.js)

ATENÇÃO: confira se a adicionarCard altera o HTML do elemento pai (elementoPai.innerHTML += ...).
Se ela fizer só elementoPai += ..., os cards NÃO aparecem na tela (é o mesmo bug do exemplo do DOM.js).

CHECKLIST - ao abrir o index.html você deve ver:
[ ] O título "Todas as Categorias" aparece uma única vez, no topo.
[ ] Aparecem 4 blocos, um para cada categoria, cada um com o nome da categoria como título.
[ ] Cada bloco mostra apenas produtos daquela categoria.
[ ] Papelaria tem 7 cards, Móveis tem 6, Livros tem 5 e Eletrônicos tem 7 (25 no total).
[ ] Nenhum erro aparece no console (F12 -> Console).

DESAFIO EXTRA (opcional)
Em vez de escrever o array de categorias na mão, descubra as categorias a partir do array produtos (dica: map + filtro de repetidos).
*/
