# ✅ To-Do List — com IA integrada

Aplicação web de gerenciamento de tarefas com sugestões geradas por Inteligência Artificial (Anthropic Claude).

> Projeto desenvolvido com auxílio de IA para especificação, estruturação e geração de código.

---

## 🚀 Demo

Abra o arquivo `index.html` diretamente no navegador — nenhuma instalação necessária.

```bash
git clone https://github.com/SEU_USUARIO/todo-app.git
cd todo-app
# Abra index.html no navegador
```

---

## ✨ Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| ➕ Adicionar tarefas | Título + prioridade (Alta / Média / Baixa) |
| 📋 Listar tarefas | Ordenadas por prioridade e data de criação |
| ✅ Marcar como concluída | Alternável, com visual diferenciado |
| 🗑️ Remover tarefa | Com confirmação via modal |
| 🔍 Filtrar tarefas | Todas / Pendentes / Concluídas |
| 📊 Progresso | Barra de progresso e contadores em tempo real |
| 💾 Persistência | Dados salvos no localStorage |
| 🤖 Sugestão por IA | Claude sugere tarefas a partir de um contexto |

---

## 🤖 Sugestões por IA

A funcionalidade de IA usa a **Anthropic API** para gerar sugestões de tarefas contextuais.

**Como funciona:**
1. Expanda a seção "Sugestões com IA"
2. Descreva um contexto (ex: *"preparar apresentação trimestral"*)
3. Clique em **Sugerir** — Claude retorna 5 tarefas práticas
4. Clique em **+ Adicionar** nas sugestões que quiser incluir

> **Nota:** A API da Anthropic é chamada diretamente do navegador. Em produção, recomenda-se um proxy de backend para proteger a chave de API.

---

## 🏗️ Estrutura do Projeto

```
todo-app/
├── index.html            # Estrutura HTML
├── src/
│   ├── style.css         # Design system e estilos
│   ├── app.js            # TaskManager + lógica da UI
│   └── ai.js             # Integração com Anthropic API
├── docs/
│   └── ESPECIFICACAO.md  # Especificação completa do sistema
└── README.md
```

---

## 📐 Regras de Negócio (resumo)

- Título obrigatório (3–200 caracteres)
- Sem duplicatas (case-insensitive)
- Novas tarefas sempre iniciam como **pendentes**
- Conclusão é reversível
- Ordenação: prioridade decrescente → data decrescente
- Dados persistidos automaticamente

Veja a especificação completa em [`docs/ESPECIFICACAO.md`](docs/ESPECIFICACAO.md).

---

## 🛠️ Tecnologias

- **HTML5 / CSS3 / JavaScript (Vanilla)** — sem frameworks
- **localStorage** — persistência local
- **Anthropic API** — sugestões por IA
- **Google Fonts** — Inter + JetBrains Mono

---

## 📄 Documentação

A especificação completa do sistema inclui:
- Descrição das funcionalidades
- 12 Regras de Negócio
- 9 Critérios de Aceite (formato Dado/Quando/Então)
- Modelo de dados
- Como a IA foi utilizada no desenvolvimento

👉 [`docs/ESPECIFICACAO.md`](docs/ESPECIFICACAO.md)

---

## 🤝 Como a IA foi utilizada

Durante o desenvolvimento, Claude (Anthropic) auxiliou em:

1. **Refinamento da especificação** — casos de borda, regras de negócio, formato Dado/Quando/Então
2. **Estruturação do projeto** — separação de responsabilidades, nomenclatura de módulos
3. **Geração de código** — TaskManager, sistema de filtragem, animações CSS, integração de API
4. **Design** — sistema de tokens, paleta de cores, tipografia

---

*Desenvolvido em Junho/2026*
