# ✅ Validação de formulários direto no HTML

Antes de escrever qualquer `if` no JavaScript, o próprio HTML já sabe validar várias coisas.
Basta colocar alguns **atributos** nos campos do formulário.

Quando a pessoa clica em enviar e algum campo está errado, o navegador:

- **não envia** o formulário;
- mostra um **balãozinho** com a mensagem de erro;
- coloca o **cursor** no campo com problema.

Tudo isso sem nenhuma linha de JavaScript! 🎉

> ⚠️ A validação só acontece quando os campos estão dentro de um `<form>` e o botão é `type="submit"`.

---

## 1. `required`: campo obrigatório

O campo não pode ficar vazio.

```html
<input type="text" id="campoNome" required>
```

Funciona também em `<select>`, checkbox e radio:

```html
<!-- a primeira opção precisa ter value="" para o required funcionar -->
<select id="selectCargo" required>
    <option value="">Escolha um cargo</option>
    <option value="dev">Desenvolvedora</option>
    <option value="design">Designer</option>
</select>

<!-- checkbox obrigatório: precisa estar marcado -->
<input type="checkbox" id="checkTermos" required>
<label for="checkTermos">Li e aceito os termos</label>
```

---

## 2. `minlength` e `maxlength`: tamanho do texto

Quantidade mínima e máxima de **caracteres**.

```html
<input type="text" minlength="3" maxlength="40" required>
```

- `minlength="3"`: precisa ter pelo menos 3 letras.
- `maxlength="40"`: o campo **não deixa digitar** mais que 40.

---

## 3. `type`: o tipo do campo já valida!

Escolher o `type` certo já resolve muita coisa:

| type | O que ele confere | Exemplo válido |
|---|---|---|
| `email` | Se tem formato de e-mail (com `@`) | `ana@email.com` |
| `url` | Se é um endereço de site | `https://site.com` |
| `number` | Se é um número (e mostra setinhas) | `25` |
| `date` | Mostra um calendário para escolher a data | `2026-12-08` |
| `tel` | **Não valida nada sozinho**, mas abre o teclado numérico no celular | `(11) 91234-5678` |
| `password` | Não valida, mas esconde o que é digitado | `••••••` |

```html
<input type="email" required>
```

---

## 4. `min`, `max` e `step`: limites para números e datas

```html
<!-- idade entre 14 e 120 -->
<input type="number" min="14" max="120" required>

<!-- quantidade de 1 a 10 -->
<input type="number" min="1" max="10" value="1">

<!-- preço com centavos: sem o step, o navegador não aceita 10.50 -->
<input type="number" min="0" step="0.01">

<!-- data a partir de hoje -->
<input type="date" min="2026-12-08">
```

- `min`: o menor valor aceito.
- `max`: o maior valor aceito.
- `step`: de quanto em quanto o valor pode ir. O padrão é `1`, ou seja, só números inteiros.

---

## 5. `pattern`: o formato exato (com regex)

Quando o formato é bem específico (CEP, telefone, CPF...), usamos o `pattern`.
Ele recebe uma **expressão regular** (regex), que explicamos na próxima seção.

```html
<input type="text" pattern="[0-9]{5}-[0-9]{3}" title="Digite o CEP no formato 00000-000">
```

- O `title` aparece junto da mensagem de erro. **Sempre use `title` com `pattern`**, para a pessoa saber o formato esperado.
- O `pattern` só funciona em campos de texto: `text`, `tel`, `email`, `url`, `password` e `search`.
- Um campo **vazio** passa no `pattern`. Se o campo for obrigatório, coloque também o `required`.

---

## 6. Atributos que ajudam (mas não validam)

| Atributo | O que faz |
|---|---|
| `placeholder` | Mostra um exemplo dentro do campo: `placeholder="00000-000"` |
| `autocomplete` | Ajuda o navegador a preencher: `autocomplete="email"` |
| `readonly` | O campo aparece, mas não pode ser editado |
| `disabled` | O campo fica desligado e **não é enviado** |

> 💡 `placeholder` **não** substitui o `<label>`! O label continua sendo obrigatório para a acessibilidade.

---

## 7. Deixando bonito com CSS: `:valid` e `:invalid`

O CSS sabe se o campo está certo ou errado:

```css
/* campo certo: borda verde */
.campo:valid {
    border-color: #2f8f6b;
}

/* campo errado, mas só depois que a pessoa mexeu nele */
.campo:user-invalid {
    border-color: #c0392b;
}
```

> 💡 Use `:user-invalid` em vez de `:invalid`. Com o `:invalid`, os campos obrigatórios já aparecem vermelhos antes mesmo de a pessoa começar a digitar.

---

## 8. Exemplo completo

```html
<form id="formCadastro">
    <label for="campoNome">Nome</label>
    <input id="campoNome" type="text" required minlength="3" maxlength="40">

    <label for="campoEmail">E-mail</label>
    <input id="campoEmail" type="email" required>

    <label for="campoIdade">Idade</label>
    <input id="campoIdade" type="number" required min="14" max="120">

    <label for="campoCep">CEP</label>
    <input id="campoCep" type="text" required
           pattern="[0-9]{5}-[0-9]{3}"
           title="Digite o CEP no formato 00000-000"
           placeholder="00000-000">

    <input type="checkbox" id="checkTermos" required>
    <label for="checkTermos">Li e aceito os termos</label>

    <button type="submit">Cadastrar</button>
</form>
```

E no JavaScript, o `submit` **só acontece se tudo estiver válido**:

```js
formCadastro.addEventListener('submit', (evento) => {
    evento.preventDefault()
    // se chegou aqui, o HTML já validou todos os campos 🎉
})
```

> ⚠️ A validação do HTML ajuda quem está usando a página, mas qualquer pessoa pode desligá-la pelo F12.
> Em sistemas de verdade, o **servidor (back-end)** sempre valida de novo.

---

# 🔎 Regex: expressões regulares

**Regex** (expressão regular) é um jeito de descrever um **formato de texto** usando símbolos.

Por exemplo, um CEP tem o formato **5 números, um traço, 3 números**.
Em regex, isso fica assim:

```
[0-9]{5}-[0-9]{3}
```

Parece um código secreto, mas é só juntar pecinhas. 🧩

## As pecinhas mais usadas

| Símbolo | Significa | Exemplo | Aceita |
|---|---|---|---|
| `[0-9]` | um número de 0 a 9 | `[0-9]` | `7` |
| `[a-z]` | uma letra minúscula | `[a-z]` | `b` |
| `[A-Z]` | uma letra maiúscula | `[A-Z]` | `B` |
| `[A-Za-z]` | uma letra (maiúscula ou minúscula) | `[A-Za-z]` | `g` ou `G` |
| `[abc]` | **um** desses caracteres | `[MF]` | `M` ou `F` |
| `{3}` | repete **exatamente** 3 vezes | `[0-9]{3}` | `123` |
| `{2,4}` | repete **de 2 a 4** vezes | `[0-9]{2,4}` | `12`, `123`, `1234` |
| `{8,}` | repete **8 vezes ou mais** | `.{8,}` | `senha123` |
| `+` | repete **1 vez ou mais** | `[0-9]+` | `5`, `55`, `555`... |
| `*` | repete **0 vezes ou mais** | `[0-9]*` | nada, `5`, `55`... |
| `?` | é **opcional** (0 ou 1 vez) | `-?` | com ou sem traço |
| `.` | **qualquer** caractere | `.{3}` | `a1!` |
| `\.` | um **ponto** de verdade | `[0-9]{3}\.` | `123.` |
| `\(` `\)` | um **parêntese** de verdade | `\([0-9]{2}\)` | `(11)` |
| `\|` | **ou** | `sim\|não` | `sim` ou `não` |

> 💡 Símbolos como `.`, `(`, `)`, `+` e `?` têm significado especial.
> Para usar o caractere "de verdade", coloque uma **barra invertida** `\` antes dele.

## Lendo um regex por partes

Telefone celular: `\([0-9]{2}\) [0-9]{5}-[0-9]{4}`

| Pedaço | Significa |
|---|---|
| `\(` | abre parêntese |
| `[0-9]{2}` | 2 números (o DDD) |
| `\)` | fecha parêntese |
| ` ` | um espaço |
| `[0-9]{5}` | 5 números |
| `-` | um traço |
| `[0-9]{4}` | 4 números |

Aceita: `(11) 91234-5678` ✅  Recusa: `11912345678` ❌

## Regex prontos para usar no `pattern`

| Campo | pattern | Exemplo válido |
|---|---|---|
| CEP | `[0-9]{5}-[0-9]{3}` | `01310-100` |
| CEP (traço opcional) | `[0-9]{5}-?[0-9]{3}` | `01310100` ou `01310-100` |
| Celular | `\([0-9]{2}\) [0-9]{5}-[0-9]{4}` | `(11) 91234-5678` |
| Telefone fixo ou celular | `\([0-9]{2}\) [0-9]{4,5}-[0-9]{4}` | `(11) 3456-7890` |
| CPF | `[0-9]{3}\.[0-9]{3}\.[0-9]{3}-[0-9]{2}` | `123.456.789-09` |
| Só números | `[0-9]+` | `2026` |
| Só letras e espaços (com acento) | `[A-Za-zÀ-ÿ ]+` | `Ana Júlia` |
| Placa de carro (Mercosul) | `[A-Z]{3}[0-9][A-Z][0-9]{2}` | `ABC1D23` |
| Senha: mínimo 8 caracteres | `.{8,}` | `minhasenha` |
| Senha: 8+ caracteres, com número e letra maiúscula | `(?=.*[0-9])(?=.*[A-Z]).{8,}` | `Senha2026` |

Exemplo de uso:

```html
<label for="campoCpf">CPF</label>
<input id="campoCpf" type="text" required
       pattern="[0-9]{3}\.[0-9]{3}\.[0-9]{3}-[0-9]{2}"
       title="Digite o CPF no formato 000.000.000-00"
       placeholder="000.000.000-00">
```

> ⚠️ O regex confere só o **formato**. Ele sabe que `123.456.789-09` *parece* um CPF,
> mas não sabe se esse CPF existe de verdade.

## Detalhes importantes do regex no `pattern`

- **O valor inteiro precisa combinar.** No `pattern`, o regex vale do começo ao fim do campo,
  então não precisa colocar `^` no começo nem `$` no final.
- **O traço `-` dentro de colchetes** (como em `[a-z-]`) pode dar erro no `pattern`. Escreva `\-`: `[a-z\-]`.
- **Teste antes de usar!** No site [regex101.com](https://regex101.com) dá para digitar o regex e
  vários textos de exemplo, e ver na hora o que combina. Lá, escolha o modo **ECMAScript (JavaScript)**.
- **Regex quebrado não avisa nada:** se o regex tiver um erro, o navegador simplesmente ignora o `pattern`.
  Abra o console (F12) para ver se aparece algum aviso.

---

# 🤖 Prompt para pedir ajuda a uma IA

Não precisa decorar regex! Copie o prompt abaixo, troque o que está entre **[colchetes]**
e cole no ChatGPT, Claude, Gemini ou na IA que preferir.

```text
Sou estudante de programação web e preciso de uma expressão regular (regex)
para usar no atributo pattern de um <input> HTML.

Campo: [nome do campo, ex.: CEP, telefone, matrícula]
Formato que deve ser aceito: [descreva com suas palavras, ex.: 5 números, um traço e 3 números]
Exemplos que DEVEM ser aceitos: [ex.: 01310-100, 04567-000]
Exemplos que DEVEM ser recusados: [ex.: 01310100, 0131-100, abcde-fgh]

Regras para a resposta:
1. O regex vai direto no atributo pattern do HTML. Então não use / no começo e no
   fim, não use flags e não precisa de ^ nem $ (o pattern já confere o valor inteiro).
2. Os navegadores atuais leem o pattern no modo "v" do JavaScript. Escape com \
   o traço e outros símbolos especiais quando estiverem dentro de colchetes.
3. Prefira um regex simples e fácil de ler, mesmo que fique um pouco maior.
4. Me mostre a tag <input> completa, com pattern, title (explicando o formato
   esperado em português) e placeholder.
5. Explique o regex pedaço por pedaço, numa tabela, com linguagem simples
   para iniciantes.
6. Liste alguns textos de teste: quais passam e quais não passam.
7. Se o regex só conseguir conferir o formato (e não se o valor é verdadeiro,
   como um CPF que existe de verdade), me avise.
```

> 💡 Depois que a IA responder, **teste o regex** no [regex101.com](https://regex101.com) e no seu formulário
> antes de confiar nele. A IA também erra! 😉
