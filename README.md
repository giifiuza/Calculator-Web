# Calculadora Web

Adaptação para o navegador da calculadora desenvolvida nas aulas de Android, feita com **HTML, CSS, JavaScript e Vue.js**.

**Desenvolvido por:** Giovanna Fiuza — RA 240025585

## Como executar

Abra o arquivo `index.html` em qualquer navegador moderno. Não é preciso instalar nada.

## Estrutura

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Estrutura da interface e template do Vue |
| `style.css` | Estilos e responsividade |
| `app.js` | Lógica da calculadora (aplicação Vue) |

## Funcionalidades

- Botões numéricos de 0 a 9
- Adição, subtração, multiplicação e divisão
- Botão `=` para calcular o resultado
- Botão `C` para limpar
- Números decimais (vírgula)
- Visor atualizado dinamicamente
- Tratamento de situações inválidas (divisão por zero, raiz de número negativo, resultado muito grande)
- Layout responsivo para computador e celular
- Tela de boas-vindas que pede o nome do usuário antes de liberar a calculadora, que depois o cumprimenta com "Oi {nome}"
- `⌫` apaga o último dígito
- Uso pelo teclado
- Porcentagem (`%`) e raiz quadrada (`√`)
- Histórico das operações (clique em um item para reutilizar o resultado)

## Por que Vue.js?

Escolhi o **Vue.js** em vez de JavaScript puro pelos seguintes motivos:

1. **Reatividade:** a calculadora é basicamente um estado (número no visor, operador, histórico) que precisa aparecer na tela sempre que muda. No Vue, basta alterar os dados e o visor se atualiza sozinho. Em JavaScript puro, seria necessário buscar os elementos e atualizar o `innerHTML` manualmente a cada ação, o que deixa o código mais repetitivo e sujeito a erros.
2. **Eventos declarativos:** com `@click` cada botão já indica no próprio HTML qual método chama, sem precisar registrar vários `addEventListener`.
3. **Maior familiaridade:** Já tenho mais prática com o Vue.js, o que me permitiu desenvolver a calculadora com mais segurança e organização.


