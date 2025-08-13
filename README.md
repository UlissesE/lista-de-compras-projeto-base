# Lista de Compras - Projeto JavaScript

## Descrição
Este é um projeto de lista de compras desenvolvido em JavaScript puro, sem uso de frameworks. Permite gerenciar itens de compra de forma simples e eficiente, com persistência de dados no navegador.

## Funcionalidades JavaScript

### Gerenciamento de Itens
- **Adicionar novos itens** à lista através de formulário
- **Validação de duplicados** - impede adição de itens repetidos (case-insensitive)
- **Editar itens existentes** diretamente na interface
- **Marcar/desmarcar itens** como comprados
- **Excluir itens** individualmente

### Persistência de Dados
- Utiliza **localStorage** para salvar a lista permanentemente no navegador
- Carrega automaticamente os dados salvos ao iniciar a aplicação
- Atualiza o localStorage em tempo real a cada modificação

### Estrutura de Dados
Cada item da lista é armazenado como um objeto JavaScript com:
```javascript
{
  valor: "nome do item",
  checar: false // boolean indicando se foi comprado
}
```

### Eventos e Manipulação do DOM
- **Event Delegation** para gerenciar eventos de forma eficiente
- **DOMContentLoaded** para garantir carregamento completo antes de executar scripts
- Manipulação dinâmica de elementos HTML através de JavaScript
- Atualização em tempo real da interface sem recarregar a página

### Funções Principais
- `salvarItem()` - Adiciona novo item à lista
- `mostrarItens()` - Renderiza a lista na interface
- `configurarEventListeners()` - Configura todos os event listeners
- Gerenciamento de estado através da variável `lista_de_compras`

### Validações
- Prevenção de itens duplicados (case-insensitive)
- Validação de campos vazios ao editar
- Confirmações visuais através de alertas quando necessário

## Como Usar
1. Abra o arquivo `index.html` no navegador
2. Digite o nome do item no campo de entrada
3. Pressione Enter ou clique no botão para adicionar
4. Marque os itens conforme for comprando
5. Edite ou exclua itens conforme necessário

## Tecnologias Utilizadas (JavaScript)
- JavaScript ES6+
- localStorage API
- Eventos de DOM
- Manipulação dinâmica de elementos HTML
- JSON para serialização de dados

## Observações
- Todos os dados são salvos localmente no navegador
- A lista persiste mesmo após fechar o navegador
