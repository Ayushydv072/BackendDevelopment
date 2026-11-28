const THEME_KEY = 'docker_notes_theme';
const LOCAL_KEY = 'docker_notes_fallback';

const noteForm = document.getElementById('noteForm');
const noteInput = document.getElementById('noteInput');
const categorySelect = document.getElementById('categorySelect');
const searchInput = document.getElementById('searchInput');
const filterCategory = document.getElementById('filterCategory');
const notesList = document.getElementById('notesList');
const statsBar = document.getElementById('statsBar');
const formMessage = document.getElementById('formMessage');
const storageBadge = document.getElementById('storageBadge');
const themeToggle = document.getElementById('themeToggle');
const exportBtn = document.getElementById('exportBtn');
const importInput = document.getElementById('importInput');

let useApi = false;
let currentNotes = [];

function getLocalNotes() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalNotes(notes) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(notes));
}

async function detectBackend() {
  try {
    const res = await fetch('/api/notes');
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    useApi = true;
    currentNotes = data.notes || [];
    storageBadge.textContent = 'Storage: Express REST API (/api/notes -> /app/data/notes.json)';
  } catch {
    useApi = false;
    currentNotes = getLocalNotes();
    storageBadge.textContent = 'Storage: Static Preview Mode (localStorage fallback; run Docker/Node for volume persistence)';
  }
  renderNotes();
}

async function addNote(text, category) {
  const trimmed = text.trim();
  if (!trimmed) {
    formMessage.textContent = 'Note text cannot be empty.';
    return;
  }

  if (useApi) {
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: trimmed, category })
    });
    const data = await res.json();
    if (!res.ok) {
      formMessage.textContent = data.error || 'Failed to save note.';
      return;
    }
    currentNotes.unshift(data.note);
    formMessage.textContent = 'Note persisted to server JSON volume.';
  } else {
    currentNotes.unshift({
      id: Date.now(),
      text: trimmed,
      category: category || 'General',
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: null
    });
    saveLocalNotes(currentNotes);
    formMessage.textContent = 'Note saved in browser localStorage.';
  }
  renderNotes();
}

async function updateNote(id, newText) {
  const trimmed = newText.trim();
  if (!trimmed) return;

  if (useApi) {
    const res = await fetch(`/api/notes/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: trimmed })
    });
    if (!res.ok) return;
    const { note } = await res.json();
    currentNotes = currentNotes.map((n) => (n.id === id ? note : n));
  } else {
    currentNotes = currentNotes.map((n) =>
      n.id === id ? { ...n, text: trimmed, updatedAt: new Date().toISOString() } : n
    );
    saveLocalNotes(currentNotes);
  }
  renderNotes();
}

async function toggleNote(id) {
  const target = currentNotes.find((n) => n.id === id);
  if (!target) return;

  if (useApi) {
    const res = await fetch(`/api/notes/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !target.completed })
    });
    if (!res.ok) return;
    const { note } = await res.json();
    currentNotes = currentNotes.map((n) => (n.id === id ? note : n));
  } else {
    currentNotes = currentNotes.map((n) =>
      n.id === id ? { ...n, completed: !n.completed, updatedAt: new Date().toISOString() } : n
    );
    saveLocalNotes(currentNotes);
  }
  renderNotes();
}

async function deleteNote(id) {
  if (useApi) {
    const res = await fetch(`/api/notes/${id}`, { method: 'DELETE' });
    if (!res.ok) return;
  }
  currentNotes = currentNotes.filter((n) => n.id !== id);
  if (!useApi) saveLocalNotes(currentNotes);
  renderNotes();
}

function formatDate(isoString) {
  if (!isoString) return 'Never';
  return new Date(isoString).toLocaleString();
}

function renderNotes() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCategory = filterCategory.value;

  const filtered = currentNotes.filter((note) => {
    const matchesSearch = note.text.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === 'ALL' || note.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const completedCount = currentNotes.filter((n) => n.completed).length;
  statsBar.textContent = `Showing ${filtered.length} of ${currentNotes.length} notes (${completedCount} completed)`;
  notesList.replaceChildren();

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'card';
    empty.textContent = currentNotes.length === 0
      ? 'No notes yet. Add your first note above!'
      : 'No notes match your search or category filter.';
    notesList.appendChild(empty);
    return;
  }

  filtered.forEach((note) => {
    const card = document.createElement('article');
    card.className = 'note-card';

    const top = document.createElement('div');
    top.className = 'note-top';

    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = note.category || 'General';

    const meta = document.createElement('span');
    meta.className = 'note-meta';
    meta.textContent = `Created: ${formatDate(note.createdAt)}${note.updatedAt ? ` | Updated: ${formatDate(note.updatedAt)}` : ''}`;

    top.append(badge, meta);

    const textEl = document.createElement('p');
    textEl.className = `note-text${note.completed ? ' completed' : ''}`;
    textEl.textContent = note.text;

    const actions = document.createElement('div');
    actions.className = 'note-actions';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn success';
    toggleBtn.textContent = note.completed ? 'Mark Incomplete' : 'Mark Complete';
    toggleBtn.addEventListener('click', () => toggleNote(note.id));

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn secondary';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => {
      const updated = window.prompt('Edit note:', note.text);
      if (updated !== null) updateNote(note.id, updated);
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn danger';
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', () => deleteNote(note.id));

    actions.append(toggleBtn, editBtn, delBtn);
    card.append(top, textEl, actions);
    notesList.appendChild(card);
  });
}

noteForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  await addNote(noteInput.value, categorySelect.value);
  noteInput.value = '';
  noteInput.focus();
});

searchInput.addEventListener('input', renderNotes);
filterCategory.addEventListener('change', renderNotes);

exportBtn.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(currentNotes, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'notes-backup.json';
  link.click();
  URL.revokeObjectURL(url);
});

importInput.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!Array.isArray(parsed)) throw new Error('Expected JSON array of notes');
    if (useApi) {
      await fetch('/api/notes/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes: parsed })
      });
    } else {
      saveLocalNotes(parsed);
    }
    currentNotes = parsed;
    formMessage.textContent = `Imported ${parsed.length} notes.`;
    renderNotes();
  } catch (err) {
    formMessage.textContent = `Import failed: ${err.message}`;
  } finally {
    importInput.value = '';
  }
});

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark', isDark);
  themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
}

themeToggle.addEventListener('click', () => {
  const next = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

applyTheme(localStorage.getItem(THEME_KEY) || 'light');
detectBackend();
