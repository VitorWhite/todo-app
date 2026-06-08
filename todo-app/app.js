/**
 * To-Do List — Módulo Principal
 * Gerencia o estado da aplicação, persistência e interface.
 */

'use strict';

// ── Utilitários ─────────────────────────────────────────────────────────────

const $ = id => document.getElementById(id);
const qs = sel => document.querySelector(sel);

/** Gera um UUID v4 simples */
function uuid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
}

/** Formata uma data ISO para exibição */
function formatDate(iso) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
  });
}

/** Data atual por extenso */
function todayLabel() {
  return new Date().toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });
}

// ── TaskManager ──────────────────────────────────────────────────────────────

const STORAGE_KEY = 'todo_tasks_v1';

const TaskManager = {
  tasks: [],

  /** Carrega do localStorage */
  load() {
    try {
      this.tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      this.tasks = [];
    }
  },

  /** Salva no localStorage */
  save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks));
  },

  /** Adiciona nova tarefa — retorna erro (string) ou null */
  add(title, priority = 'media') {
    const trimmed = title.trim();

    // RN01 — título obrigatório, entre 3 e 200 chars
    if (!trimmed) return 'O título da tarefa não pode ser vazio.';
    if (trimmed.length < 3) return 'O título deve ter pelo menos 3 caracteres.';
    if (trimmed.length > 200) return 'O título pode ter no máximo 200 caracteres.';

    // RN03 — sem duplicatas (case-insensitive)
    const dup = this.tasks.find(t => t.title.toLowerCase() === trimmed.toLowerCase());
    if (dup) return `Já existe uma tarefa com o título "${dup.title}".`;

    const task = {
      id: uuid(),
      title: trimmed,
      priority,
      status: 'pendente',  // RN04
      createdAt: new Date().toISOString(),
      completedAt: null,
    };

    // Insere no topo
    this.tasks.unshift(task);
    this.save();
    return null;
  },

  /** Alterna status concluída/pendente (RN07) */
  toggle(id) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return;
    if (task.status === 'pendente') {
      task.status = 'concluida';
      task.completedAt = new Date().toISOString();
    } else {
      task.status = 'pendente';
      task.completedAt = null;
    }
    this.save();
  },

  /** Remove permanentemente (RN08) */
  remove(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.save();
  },

  /** Filtra e ordena para exibição (RN10) */
  getFiltered(filter = 'todas') {
    const PRIORITY_ORDER = { alta: 3, media: 2, baixa: 1 };
    return this.tasks
      .filter(t => filter === 'todas' || t.status === filter)
      .sort((a, b) => {
        // 1ª chave: prioridade decrescente
        const pd = PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority];
        if (pd !== 0) return pd;
        // 2ª chave: data decrescente
        return new Date(b.createdAt) - new Date(a.createdAt);
      });
  },

  counts() {
    const total    = this.tasks.length;
    const concluida = this.tasks.filter(t => t.status === 'concluida').length;
    const pendente  = total - concluida;
    return { total, concluida, pendente };
  },
};

// ── UI ───────────────────────────────────────────────────────────────────────

let activeFilter = 'todas';

/** Constrói o HTML de um item de tarefa */
function buildTaskItem(task) {
  const li = document.createElement('div');
  li.className = `task-item ${task.status}`;
  li.dataset.id = task.id;

  li.innerHTML = `
    <div class="task-checkbox" role="checkbox" aria-checked="${task.status === 'concluida'}" tabindex="0" title="${task.status === 'concluida' ? 'Desmarcar' : 'Concluir'}">
      ${task.status === 'concluida' ? '✓' : ''}
    </div>
    <div class="task-body">
      <p class="task-title" title="${escapeHtml(task.title)}">${escapeHtml(task.title)}</p>
      <div class="task-meta">
        <span class="priority-chip priority-${task.priority}">${task.priority}</span>
        <span class="task-date">${formatDate(task.createdAt)}</span>
      </div>
    </div>
    <button class="task-delete" title="Remover tarefa" aria-label="Remover tarefa">✕</button>
  `;

  // Toggle
  const checkbox = li.querySelector('.task-checkbox');
  const handleToggle = () => { TaskManager.toggle(task.id); render(); };
  checkbox.addEventListener('click', handleToggle);
  checkbox.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleToggle(); } });

  // Delete
  li.querySelector('.task-delete').addEventListener('click', () => openDeleteModal(task));

  return li;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Renderiza toda a lista e atualiza os contadores */
function render() {
  const list  = $('task-list');
  const empty = $('empty-state');
  const tasks = TaskManager.getFiltered(activeFilter);

  list.innerHTML = '';
  if (tasks.length === 0) {
    list.classList.add('hidden');
    empty.classList.remove('hidden');
  } else {
    list.classList.remove('hidden');
    empty.classList.add('hidden');
    tasks.forEach(t => list.appendChild(buildTaskItem(t)));
  }

  updateCounters();
}

function updateCounters() {
  const c = TaskManager.counts();

  $('count-todas').textContent     = c.total;
  $('count-pendente').textContent  = c.pendente;
  $('count-concluida').textContent = c.concluida;
  $('pending-count').textContent   = c.pendente;

  // Barra de progresso
  const pct = c.total > 0 ? Math.round((c.concluida / c.total) * 100) : 0;
  $('progress-bar').style.width = pct + '%';
  $('progress-label').textContent = `${c.concluida} de ${c.total} concluída${c.concluida !== 1 ? 's' : ''}`;
}

function showError(msg) {
  const el = $('error-msg');
  el.textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 4000);
}

function clearError() {
  $('error-msg').classList.add('hidden');
}

// ── Filtros ──────────────────────────────────────────────────────────────────

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    render();
  });
});

// ── Adicionar Tarefa ─────────────────────────────────────────────────────────

function addTask() {
  const title    = $('task-input').value;
  const priority = $('priority-select').value;
  const err = TaskManager.add(title, priority);
  if (err) { showError(err); return; }
  clearError();
  $('task-input').value = '';
  render();
  // Volta ao filtro "todas" para o usuário ver a tarefa recém-criada
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  qs('[data-filter="todas"]').classList.add('active');
  activeFilter = 'todas';
  render();
}

$('add-btn').addEventListener('click', addTask);
$('task-input').addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });

// ── Modal de Remoção ─────────────────────────────────────────────────────────

let pendingDeleteId = null;

function openDeleteModal(task) {
  pendingDeleteId = task.id;
  $('modal-task-name').textContent = `"${task.title}"`;
  $('modal-overlay').classList.remove('hidden');
  $('modal-confirm').focus();
}

function closeModal() {
  pendingDeleteId = null;
  $('modal-overlay').classList.add('hidden');
}

$('modal-cancel').addEventListener('click', closeModal);
$('modal-overlay').addEventListener('click', e => { if (e.target === $('modal-overlay')) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

$('modal-confirm').addEventListener('click', () => {
  if (pendingDeleteId) { TaskManager.remove(pendingDeleteId); render(); }
  closeModal();
});

// ── Init ─────────────────────────────────────────────────────────────────────

TaskManager.load();
$('date-label').textContent = todayLabel();
render();
