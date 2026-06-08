✅ To-Do List — com IA integrada
Aplicação web de gerenciamento de tarefas com sugestões geradas por Inteligência Artificial.
> Projeto desenvolvido com auxílio de IA para especificação, estruturação e geração de código.
---
✨ Funcionalidades
Funcionalidade	Descrição
➕ Adicionar tarefas	Título + prioridade (Alta / Média / Baixa)
📋 Listar tarefas	Ordenadas por prioridade e data de criação
✅ Marcar como concluída	Alternável, com visual diferenciado
🗑️ Remover tarefa	Com confirmação via modal
🔍 Filtrar tarefas	Todas / Pendentes / Concluídas
📊 Progresso	Barra de progresso e contadores em tempo real
💾 Persistência	Dados salvos no localStorage
---
🤖 Sugestões por IA
A funcionalidade de IA usa a Anthropic API para gerar sugestões de tarefas contextuais.
Como funciona:
Expanda a seção "Sugestões com IA"
Descreva um contexto (ex: "preparar apresentação trimestral")
Clique em Sugerir — IA retorna 5 tarefas práticas
Clique em + Adicionar nas sugestões que quiser incluir
> **Nota:** A API é chamada diretamente do navegador. Em produção, recomenda-se um proxy de backend para proteger a chave de API.
---
🏗️ Estrutura do Projeto
```
todo-app/
  index.html            # Estrutura HTML
  style.css         # Design system e estilos
  app.js            # TaskManager + lógica da UI
  ai.js             # Integração com Anthropic API
  README.md
```
---
📐 Regras de Negócio (resumo)
Título obrigatório (3–200 caracteres)
Sem duplicatas (case-insensitive)
Novas tarefas sempre iniciam como pendentes
Conclusão é reversível
Ordenação: prioridade decrescente → data decrescente
Dados persistidos automaticamente
Veja a especificação completa em `docs/ESPECIFICACAO.md`.
---
🛠️ Tecnologias
HTML5 / CSS3 / JavaScript (Vanilla) — sem frameworks
localStorage — persistência local
API — sugestões por IA
Google Fonts — Inter + JetBrains Mono
---
📄 Documentação
A especificação completa do sistema inclui:
Descrição das funcionalidades
12 Regras de Negócio
9 Critérios de Aceite (formato Dado/Quando/Então)
Modelo de dados
Como a IA foi utilizada no desenvolvimento
👉 `README.md`- fora Da Pasta e Dentro Tbm
---
🤝 Como a IA foi utilizada
Durante o desenvolvimento, IA auxiliou em:
Refinamento da especificação — casos de borda, regras de negócio, formato Dado/Quando/Então
Estruturação do projeto — separação de responsabilidades, nomenclatura de módulos, integração de API
Design — sistema de tokens, paleta de cores, tipografia
---
Desenvolvido em Maio/2026
