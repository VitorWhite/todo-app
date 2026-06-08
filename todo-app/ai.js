/**
 * To-Do List — Módulo de Integração com IA
 * Usa a API da Anthropic para sugerir tarefas com base em contexto.
 */

'use strict';

const AI = {
  async suggestTasks(context) {
    const prompt = `Você é um assistente de produtividade. O usuário quer sugestões de tarefas para o seguinte contexto: "${context}".

Gere exatamente 5 sugestões de tarefas práticas, específicas e acionáveis. Responda APENAS com um array JSON válido, sem texto adicional, sem markdown, sem explicações. Formato exato:

["Tarefa 1", "Tarefa 2", "Tarefa 3", "Tarefa 4", "Tarefa 5"]`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `Erro HTTP ${response.status}`);
    }

    const data = await response.json();
    const text = data.content.map(b => b.text || '').join('');

    // Remove possíveis fences de código
    const clean = text.replace(/```json|```/g, '').trim();
    const tasks = JSON.parse(clean);

    if (!Array.isArray(tasks)) throw new Error('Formato inesperado da resposta.');
    return tasks.filter(t => typeof t === 'string' && t.trim().length > 0);
  },
};

// ── UI da seção de IA ────────────────────────────────────────────────────────

const aiSuggestBtn   = document.getElementById('ai-suggest-btn');
const aiBtnText      = document.getElementById('ai-btn-text');
const aiSpinner      = document.getElementById('ai-spinner');
const aiContextInput = document.getElementById('ai-context-input');
const aiSuggestions  = document.getElementById('ai-suggestions');

function setAILoading(loading) {
  aiSuggestBtn.disabled = loading;
  aiBtnText.classList.toggle('hidden', loading);
  aiSpinner.classList.toggle('hidden', !loading);
}

function renderSuggestions(tasks) {
  aiSuggestions.innerHTML = '';
  aiSuggestions.classList.remove('hidden');

  tasks.forEach(title => {
    const item = document.createElement('div');
    item.className = 'ai-suggestion-item';

    const addedTasks = TaskManager.tasks.map(t => t.title.toLowerCase());
    const alreadyAdded = addedTasks.includes(title.toLowerCase());

    item.innerHTML = `
      <span>${escapeHtmlAI(title)}</span>
      <button class="ai-suggestion-add${alreadyAdded ? ' added' : ''}" 
              ${alreadyAdded ? 'disabled' : ''}>
        ${alreadyAdded ? '✓ Adicionada' : '+ Adicionar'}
      </button>
    `;

    const btn = item.querySelector('.ai-suggestion-add');
    if (!alreadyAdded) {
      btn.addEventListener('click', () => {
        const err = TaskManager.add(title, 'media');
        if (err) {
          btn.textContent = 'Já existe';
          btn.classList.add('added');
          btn.disabled = true;
        } else {
          btn.textContent = '✓ Adicionada';
          btn.classList.add('added');
          btn.disabled = true;
          render(); // atualiza lista principal
        }
      });
    }

    aiSuggestions.appendChild(item);
  });
}

function escapeHtmlAI(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

aiSuggestBtn.addEventListener('click', async () => {
  const context = aiContextInput.value.trim();
  if (!context) {
    aiContextInput.focus();
    return;
  }

  setAILoading(true);
  aiSuggestions.classList.add('hidden');

  try {
    const tasks = await AI.suggestTasks(context);
    renderSuggestions(tasks);
  } catch (err) {
    aiSuggestions.innerHTML = `<p style="color:var(--red);font-size:13px;padding:8px 0;">
      Não foi possível gerar sugestões: ${err.message}
    </p>`;
    aiSuggestions.classList.remove('hidden');
  } finally {
    setAILoading(false);
  }
});

aiContextInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') aiSuggestBtn.click();
});
