# Mini Task Manager & Sistema de Inscrição

Projeto educativo desenvolvido com **HTML, CSS e JavaScript**, consolidando conceitos avançados de manipulação do DOM, eventos, validação de dados e experiência do utilizador.

## 🚀 Funcionalidades

### Sistema de Inscrição
- Inserção de nome e idade
- Validação de campos vazios
- Verificação de idade mínima (18 anos)
- Exibição de mensagem dinâmica de sucesso ou erro
- Limpeza automática dos campos após inscrição válida

### Mini Task Manager (Labs 4–7)
- Adicionar novas tarefas dinamicamente
- Marcar tarefas como concluídas clicando no texto
- Remover tarefas individualmente
- Filtrar tarefas com **debounce** de 500ms para melhorar performance
- Contador automático mostrando tarefas totais, concluídas e pendentes
- Persistência de tarefas usando **localStorage**
- Renderização dinâmica de lista usando **Event Delegation**
- Aplicação de classes CSS para visualização clara de tarefas concluídas
- Filtro dinâmico sem recarregar a página

## 🛠 Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- LocalStorage (para persistência)

## 🎯 Objetivos do Projeto

- Praticar manipulação avançada do **DOM**
- Aprender a gerenciar eventos de forma eficiente com **Event Delegation**
- Melhorar performance usando **Debounce** em inputs
- Desenvolver persistência de dados no navegador
- Construir interfaces interativas com feedback dinâmico
- Consolidar lógica de programação em **tarefas e listas dinâmicas**

## 💡 Conceitos Avançados Aplicados

- `document.querySelector()` e `document.querySelectorAll()` para seleção de elementos
- `parentElement` e `children` para navegação pelo DOM
- Criação e inserção dinâmica de elementos com `createElement` e `appendChild`
- Manipulação de atributos e dataset (`data-*`) para identificar elementos
- Alternância de classes CSS (`classList.add` / `classList.remove`) para estados visuais
- Debounce para controlar execução de funções em eventos de input
- Event Delegation para aplicar um único listener em elementos dinâmicos
- Persistência de dados via `localStorage`
- Renderização condicional e filtragem de listas de tarefas
