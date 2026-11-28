const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'docker-data');
const DATA_FILE = path.join(DATA_DIR, 'notes.json');

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]\n', 'utf8');
  }
}

function readNotes() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeNotes(notes) {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(notes, null, 2) + '\n', 'utf8');
}

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (req, res) => {
  ensureDataFile();
  res.json({ status: 'ok', dataFile: DATA_FILE });
});

// Read all notes
app.get('/api/notes', (req, res) => {
  res.json({ notes: readNotes() });
});

// Create a note
app.post('/api/notes', (req, res) => {
  const text = String(req.body.text || '').trim();
  const category = String(req.body.category || 'General').trim() || 'General';
  if (!text) {
    return res.status(400).json({ error: 'Note text cannot be empty.' });
  }

  const notes = readNotes();
  const note = {
    id: Date.now() + Math.floor(Math.random() * 1000),
    text,
    category,
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: null
  };
  notes.unshift(note);
  writeNotes(notes);
  return res.status(201).json({ note });
});

// Update note text or completion status
app.patch('/api/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const notes = readNotes();
  const index = notes.findIndex((n) => n.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Note not found.' });
  }

  const current = notes[index];
  if (req.body.text !== undefined) {
    const trimmed = String(req.body.text).trim();
    if (!trimmed) {
      return res.status(400).json({ error: 'Note text cannot be empty.' });
    }
    current.text = trimmed;
  }
  if (req.body.completed !== undefined) {
    current.completed = Boolean(req.body.completed);
  }
  if (req.body.category !== undefined) {
    current.category = String(req.body.category).trim() || current.category;
  }
  current.updatedAt = new Date().toISOString();

  notes[index] = current;
  writeNotes(notes);
  return res.json({ note: current });
});

// Delete a note
app.delete('/api/notes/:id', (req, res) => {
  const id = Number(req.params.id);
  const notes = readNotes();
  const next = notes.filter((n) => n.id !== id);
  if (next.length === notes.length) {
    return res.status(404).json({ error: 'Note not found.' });
  }
  writeNotes(next);
  return res.json({ deletedId: id });
});

// Import notes array
app.post('/api/notes/import', (req, res) => {
  if (!Array.isArray(req.body.notes)) {
    return res.status(400).json({ error: 'Expected notes array.' });
  }
  writeNotes(req.body.notes);
  return res.json({ count: req.body.notes.length });
});

if (require.main === module) {
  ensureDataFile();
  app.listen(PORT, HOST, () => {
    console.log(`Notes App listening on http://${HOST}:${PORT} (data: ${DATA_FILE})`);
  });
}

module.exports = { app, DATA_DIR, DATA_FILE, readNotes, writeNotes };
