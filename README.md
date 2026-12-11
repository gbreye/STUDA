# STUDA
O STUDA é um aplicativo Web feito de um estudante, para outro, nele, você tem acesso a uma área de trabalho só sua tendo seus próprios apps, Cadernos, Calculadora, Post-Its tudo dentro de um app só, feito exclusivamente para adapatar o acesso a ferramentas de estudo para a maioria dos estudantes.
# O que o STUDA pode fazer?
Principalmente, reunir todos os aplicativos e ambientes de estudo que você utilizava em um só app, sem a necessidade de login, nele você também consegue rodar seus próprios apps adicionando eles dentro do seu ambiente, isso possibilita reunir ferramentas como slides, tabelas, e tudo o que você pode imaginar para seu ambiente
# O STUDA está em DESENVOLVIMENTO
Não possui todas as funções prontas e ainda carece de funções essências!!
# Como desenvolver seu próprio app para o STUDA
Basicamente o STUDA usa JSON para parsear criar seus apps dentro do programa, apenas requisitando conhecimentos de HTML, CSS e JS básicos.
A estrutura principal é
"name": "NOME DO SEU APP",
"color": "usando o bootstrap: bg-accent",
"html": "<div><h1>Hello World!</h1></div>",
"js":"console.log('hello world');"

Tudo isso dentro de um objeto JSON
Além disso deve se ressaltar que é necessário a formatação das strings, com /n e a utilização de "" e ''

Para salvar ou buscar os dados da aplicação, se usa:
store.get()
store.set()


