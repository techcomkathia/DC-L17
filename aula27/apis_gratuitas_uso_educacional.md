# APIs gratuitas para uso educacional

Lista de APIs úteis para ensinar consumo de APIs com JavaScript, `fetch`, `async/await`, JSON, manipulação do DOM, React e Node.js.

> **Atenção:** “gratuita” não significa necessariamente ilimitada. Algumas APIs têm limites de uso, exigem cadastro ou chave de acesso em determinados recursos. Confira a documentação e os termos antes de usar em atividades.

## 1. APIs públicas para projetos educacionais

### APIs simples para iniciantes

| API | O que oferece | Recursos e possibilidades | Acesso |
|---|---|---|---|
| [JSONPlaceholder](https://jsonplaceholder.typicode.com/) | Dados fictícios de usuários, posts, comentários e tarefas | GET, POST, PUT, PATCH e DELETE; ideal para praticar CRUD | Gratuita, sem autenticação |
| [DummyJSON](https://dummyjson.com/) | Produtos, usuários, receitas, comentários e carrinhos | Paginação, filtros, busca e simulação de autenticação | Gratuita; consultas públicas sem autenticação |
| [ReqRes](https://reqres.in/) | Operações simuladas com usuários e autenticação | Login, cadastro, requisições HTTP e respostas de sucesso/erro | Plano gratuito; verificar requisitos atuais |
| [Fake Store API](https://fakestoreapi.com/) | Produtos de uma loja virtual | Listagem de produtos, categorias, carrinho e usuários | Gratuita, sem autenticação |
| [REST Countries](https://restcountries.com/) | Informações sobre países | Bandeiras, capitais, idiomas, população e continentes | Gratuita, sem autenticação |

### APIs temáticas

| API | O que oferece | Ideia de projeto | Acesso |
|---|---|---|---|
| [PokeAPI](https://pokeapi.co/) | Pokémon, habilidades, tipos, evoluções e imagens | Pokédex com busca e filtros | Gratuita, sem autenticação |
| [Rick and Morty API](https://rickandmortyapi.com/) | Personagens, episódios, localizações e imagens | Catálogo de personagens com filtros | Gratuita, sem autenticação |
| [Dog CEO API](https://dog.ceo/dog-api/) | Imagens de cachorros e raças | Galeria de imagens aleatórias e filtro por raça | Gratuita, sem autenticação |
| [Open Trivia DB](https://opentdb.com/api_config.php) | Perguntas e respostas de conhecimentos gerais | Quiz interativo com pontuação | Gratuita, sem autenticação |
| [Random User Generator](https://randomuser.me/) | Perfis fictícios com nomes, fotos, e-mails e endereços | Painel de usuários e cartões de perfil | Gratuita, sem autenticação |

## 2. APIs de dados reais

| API | O que oferece | Possibilidade educacional | Observações |
|---|---|---|---|
| [Open-Meteo](https://open-meteo.com/) | Dados e previsão do tempo | Aplicativo meteorológico | Muitos usos sem chave; conferir limites e condições |
| [NASA API](https://api.nasa.gov/) | Imagens e dados espaciais | Explorador espacial | Cadastro para obter chave de API |
| [BrasilAPI](https://brasilapi.com.br/) | CEP, bancos, feriados e outros dados brasileiros | Consulta de CEP e informações nacionais | Verificar disponibilidade e limites dos serviços |
| [Open Library](https://openlibrary.org/developers/api) | Dados sobre livros e autores | Catálogo ou buscador de livros | API pública; respeitar orientações de uso |
| [TheCocktailDB](https://www.thecocktaildb.com/api.php) | Receitas e informações de bebidas | Catálogo de receitas | Há acesso gratuito e recursos sujeitos a condições próprias |
| [TheAudioDB](https://www.theaudiodb.com/) | Informações sobre artistas e música | Catálogo musical | Alguns recursos podem exigir chave |
| [OpenAlex](https://openalex.org/) | Artigos, autores e publicações científicas | Buscador acadêmico | API aberta; conferir políticas e limites |

## 3. APIs para ensinar conceitos específicos

| API | Conceito | Uso em aula |
|---|---|---|
| [httpbin](https://httpbin.org/) | Métodos HTTP, headers e códigos de status | Inspecionar requisições e respostas |
| [Postman Echo](https://www.postman.com/postman/echo/) | Envio e inspeção de requisições | Testar parâmetros, headers e métodos |
| [Beeceptor](https://beeceptor.com/) | Mock de endpoints e respostas personalizadas | Simular um backend sem implementar servidor |
| [Platzi Fake Store](https://fakeapi.platzi.com/) | CRUD e autenticação simulada | Criar uma loja virtual de demonstração |
| [restful-api.dev](https://restful-api.dev/) | Operações CRUD com dados de demonstração | Praticar criação, consulta, atualização e exclusão |

## 4. Sequência didática sugerida

Uma progressão possível para aulas de consumo de APIs com JavaScript:

| Nível | API | Atividade | Conceitos praticados |
|---|---|---|---|
| 1 | JSONPlaceholder | Listar usuários e posts | `fetch`, JSON, `async/await` |
| 2 | Random User | Criar cartões de usuários | Renderização dinâmica e DOM |
| 3 | Dog CEO | Criar galeria de imagens | Eventos, requisições e atualização da interface |
| 4 | DummyJSON | Catálogo de produtos com busca | Filtros, paginação e pesquisa |
| 5 | REST Countries | Pesquisa e filtros de países | Arrays, objetos e filtros |
| 6 | PokeAPI | Pokédex | Rotas de consulta, detalhes e relacionamento de dados |
| 7 | Open-Meteo | Aplicativo de previsão do tempo | Parâmetros de URL e dados externos |
| 8 | Platzi Fake Store | E-commerce de demonstração | CRUD e organização de projeto |

## 5. Exemplo: consumindo uma API com JavaScript

O exemplo abaixo consulta a lista de usuários do JSONPlaceholder:

```javascript
async function buscarUsuarios() {
    try {
        const resposta = await fetch(
            'https://jsonplaceholder.typicode.com/users'
        );

        if (!resposta.ok) {
            throw new Error('Erro ao buscar usuários');
        }

        const usuarios = await resposta.json();

        console.log(usuarios);

    } catch (erro) {
        console.error(erro.message);
    }
}

buscarUsuarios();
```

### Possíveis evoluções do exercício

1. Exibir os usuários no HTML usando `createElement`.
2. Criar um campo de pesquisa por nome.
3. Filtrar usuários pelo nome ou cidade.
4. Exibir os detalhes ao clicar em um usuário.
5. Implementar estados de carregamento.
6. Exibir mensagens de erro quando a requisição falhar.
7. Recriar a atividade usando React.

### Observação importante sobre APIs simuladas

APIs como JSONPlaceholder e DummyJSON podem simular operações de escrita. Uma requisição POST, por exemplo, pode retornar uma resposta de sucesso sem que o novo registro seja salvo permanentemente no servidor.

Isso é útil para exercícios de requisições HTTP e CRUD, mas não equivale a um backend com persistência real de dados. Confira o comportamento descrito na documentação de cada serviço.

## 6. Diretório com mais APIs

- [Public APIs — GitHub](https://github.com/public-apis/public-apis): repositório que reúne APIs organizadas por categorias. Consulte a documentação e as condições de cada API antes de utilizá-la.

## 7. Recomendações para começar

Para uma primeira sequência de aulas, duas boas opções são:

- **JSONPlaceholder:** versátil para ensinar `fetch`, métodos HTTP, promises, `async/await`, tratamento de erros e operações semelhantes a CRUD.
- **DummyJSON:** oferece dados variados — produtos, usuários e receitas — e permite trabalhar busca, filtros, paginação e interfaces mais completas.

### Checklist de conceitos para os alunos

- [ ] Entender o que é uma API e para que serve.
- [ ] Conhecer os métodos HTTP mais comuns: GET, POST, PUT, PATCH e DELETE.
- [ ] Fazer requisições com `fetch`.
- [ ] Entender promises e utilizar `async/await`.
- [ ] Converter respostas com `.json()`.
- [ ] Verificar `response.ok` e tratar erros com `try/catch`.
- [ ] Exibir dados dinamicamente no DOM.
- [ ] Implementar busca, filtros e paginação.
- [ ] Exibir estados de carregamento e mensagens de erro.
- [ ] Identificar quando uma API é simulada e quando os dados são persistidos.

---
*Material de apoio educacional. Confira a documentação oficial de cada API para conhecer limites, autenticação, disponibilidade e condições de uso atualizadas.*
