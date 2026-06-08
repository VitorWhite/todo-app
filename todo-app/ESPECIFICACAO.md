# 📋 Especificação do Sistema — Aplicação To-Do List

**Versão:** 1.0  
**Data:** 08/06/2026  
**Autor:** Equipe de Desenvolvimento  
**Status:** Aprovada

---

## 1. Descrição Geral

A aplicação **To-Do List** é um sistema web de gerenciamento de tarefas pessoais que permite ao usuário organizar suas atividades do dia a dia de forma simples, visual e eficiente. O sistema opera inteiramente no navegador, sem necessidade de servidor ou banco de dados externo, utilizando armazenamento local (localStorage) para persistência dos dados entre sessões.

O foco da aplicação é na **produtividade e simplicidade**: o usuário deve conseguir adicionar, visualizar e concluir tarefas com o mínimo de cliques e o máximo de clareza.

---

## 2. Funcionalidades

### 2.1 Adicionar Tarefa
O usuário pode criar uma nova tarefa fornecendo um título (obrigatório) e uma prioridade (opcional). A tarefa é adicionada ao topo da lista ao ser confirmada.

### 2.2 Listar Tarefas
O sistema exibe todas as tarefas cadastradas em uma lista organizada, agrupadas por status (pendentes / concluídas). Cada item exibe título, prioridade, data de criação e status atual.

### 2.3 Marcar como Concluída
O usuário pode alternar o estado de uma tarefa entre **pendente** e **concluída** com um único clique. Tarefas concluídas são visualmente diferenciadas (riscadas e opacas).

### 2.4 Remover Tarefa
O usuário pode excluir permanentemente qualquer tarefa da lista.

### 2.5 Filtrar Tarefas
O usuário pode filtrar a visualização por: Todas | Pendentes | Concluídas.

### 2.6 Persistência de Dados
As tarefas são salvas automaticamente no `localStorage` do navegador, garantindo que os dados sejam preservados ao recarregar a página.

### 2.7 Geração assistida por IA
O usuário pode solicitar sugestões de tarefas com base em um contexto informado (ex.: "planejamento semanal de estudos"), utilizando a API da Anthropic para gerar sugestões relevantes.

---

## 3. Regras de Negócio

| # | Regra |
|---|-------|
| RN01 | O título da tarefa é obrigatório e deve conter entre 3 e 200 caracteres. |
| RN02 | Espaços em branco no início e no fim do título devem ser removidos automaticamente (trim). |
| RN03 | Não é permitido cadastrar tarefas com títulos duplicados (comparação case-insensitive). |
| RN04 | Toda tarefa recém-criada é iniciada com status **pendente**. |
| RN05 | A prioridade pode ser: **Alta**, **Média** ou **Baixa**. O padrão é **Média**. |
| RN06 | A data e hora de criação são registradas automaticamente no momento do cadastro. |
| RN07 | A operação de conclusão é reversível — o usuário pode desmarcar uma tarefa concluída. |
| RN08 | A remoção de uma tarefa é permanente e irreversível. |
| RN09 | O filtro ativo deve ser mantido visível ao usuário em todos os momentos. |
| RN10 | A lista deve ser ordenada por: (1) prioridade decrescente, (2) data de criação decrescente. |
| RN11 | O contador de tarefas pendentes deve ser atualizado em tempo real. |
| RN12 | Sugestões geradas por IA são propostas ao usuário e só são adicionadas após confirmação explícita. |

---

## 4. Critérios de Aceite

### CA01 — Adicionar Tarefa
- **Dado** que o usuário está na tela principal  
- **Quando** ele preenche o campo de título com texto válido e confirma  
- **Então** a nova tarefa aparece no topo da lista com status "pendente" e a data de criação correta  
- **E** o campo de texto é limpo automaticamente  

### CA02 — Validação de Título Vazio
- **Dado** que o campo de título está vazio  
- **Quando** o usuário tenta confirmar  
- **Então** uma mensagem de erro é exibida e a tarefa não é criada  

### CA03 — Validação de Título Duplicado
- **Dado** que já existe uma tarefa com o título "Estudar React"  
- **Quando** o usuário tenta criar outra tarefa com o mesmo título (independente de maiúsculas)  
- **Então** uma mensagem de erro é exibida e a tarefa não é criada  

### CA04 — Marcar como Concluída
- **Dado** que existe uma tarefa com status "pendente"  
- **Quando** o usuário clica no checkbox da tarefa  
- **Então** o status muda para "concluída", o título é exibido riscado e o contador de pendentes diminui em 1  

### CA05 — Desmarcar Tarefa
- **Dado** que existe uma tarefa com status "concluída"  
- **Quando** o usuário clica novamente no checkbox  
- **Então** o status volta para "pendente" e o contador aumenta em 1  

### CA06 — Remover Tarefa
- **Dado** que o usuário clica no botão de remoção  
- **Quando** confirma a ação no diálogo de confirmação  
- **Então** a tarefa é removida permanentemente da lista  

### CA07 — Filtrar Tarefas
- **Dado** que existem tarefas pendentes e concluídas  
- **Quando** o usuário seleciona o filtro "Concluídas"  
- **Então** apenas as tarefas concluídas são exibidas  

### CA08 — Persistência
- **Dado** que o usuário adicionou tarefas e fechou o navegador  
- **Quando** reabre a aplicação  
- **Então** todas as tarefas criadas anteriormente são exibidas corretamente  

### CA09 — Sugestão por IA
- **Dado** que o usuário fornece um contexto no campo de sugestão  
- **Quando** clica em "Sugerir tarefas"  
- **Então** a IA retorna uma lista de sugestões relevantes e o usuário pode escolher quais adicionar  

---

## 5. Modelo de Dados

```typescript
interface Task {
  id: string;           // UUID gerado automaticamente
  title: string;        // Título da tarefa (3–200 chars)
  priority: 'alta' | 'media' | 'baixa';
  status: 'pendente' | 'concluida';
  createdAt: string;    // ISO 8601
  completedAt?: string; // ISO 8601, preenchido ao concluir
}
```

---

## 6. Tecnologias Utilizadas

| Camada | Tecnologia | Justificativa |
|--------|-----------|---------------|
| Interface | HTML5 + CSS3 + JavaScript (Vanilla) | Sem dependências externas, máxima portabilidade |
| Persistência | localStorage | Sem necessidade de servidor |
| IA | Anthropic API (claude-sonnet-4) | Geração de sugestões contextuais |
| Deploy | GitHub Pages | Hospedagem gratuita, integrada ao repositório |

---

## 7. Arquitetura do Sistema

```
todo-app/
├── index.html          # Estrutura HTML principal
├── src/
│   ├── style.css       # Estilos e design system
│   ├── app.js          # Lógica principal (TaskManager)
│   └── ai.js           # Integração com Anthropic API
├── docs/
│   └── ESPECIFICACAO.md
└── README.md
```

---

## 8. Refinamento Assistido por IA

Durante a elaboração desta especificação, a IA foi utilizada para:

1. **Revisão de regras de negócio** — identificar casos de borda não mapeados (ex.: títulos duplicados, reversibilidade da conclusão).
2. **Estruturação dos critérios de aceite** — garantir cobertura de todos os fluxos alternativos com formato Dado/Quando/Então.
3. **Definição do modelo de dados** — sugerir campos como `completedAt` para métricas futuras.
4. **Geração de código** — produção do código-fonte JavaScript, CSS e HTML com boas práticas.

---

*Documento gerado com auxílio da IA Claude (Anthropic) — Junho/2026*
