# STUDA

O STUDA é um aplicativo web feito por um estudante, para estudantes. Ele oferece uma área de trabalho só sua, com Cadernos, Calculadora, Post-its e outros apps, tudo em um só lugar e **sem necessidade de login**.

## O que o STUDA pode fazer?

Reunir em um único app as ferramentas de estudo que você usaria separadas. Você também pode **adicionar seus próprios apps** ao ambiente, como slides, tabelas ou qualquer outra ferramenta que imaginar.

## ⚠️ Em desenvolvimento

O STUDA ainda não tem todas as funções prontas e carece de recursos essenciais. Mudanças são esperadas.

## Como criar seu próprio app

Cada app é um objeto JSON. Basta conhecer o básico de HTML, CSS e JS.

```json
{
  "name": "Meu App",
  "color": "bg-accent",
  "html": "<div><h1>Hello World!</h1></div>",
  "js": "console.log('hello world');"
}
```

| Campo | Descrição |
|---|---|
| `name` | Nome do app |
| `color` | Classe de cor do Bootstrap (ex.: `bg-accent`) |
| `html` | Conteúdo do app, como string |
| `js` | Script do app, como string |

### Atenção à formatação das strings

- Quebras de linha devem ser escritas como `\n`.
- O JSON usa aspas duplas (`"`). Dentro das strings, use aspas simples (`'`) ou escape as duplas com `\"`.

Exemplo com várias linhas:

```json
{
  "name": "Contador",
  "color": "bg-accent",
  "html": "<div>\n  <h1 id='n'>0</h1>\n  <button id='b'>+1</button>\n</div>",
  "js": "const n = document.getElementById('n');\ndocument.getElementById('b').onclick = () => { n.textContent = +n.textContent + 1; };"
}
```

### Salvando e buscando dados

Use a API `store`:

```js
store.set('chave', valor);   // salva
store.get('chave');          // busca
```
