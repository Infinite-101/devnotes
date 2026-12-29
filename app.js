const STORAGE_KEY = 'devnotes.notes';

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function addNote(notes, text) {
  const trimmed = text.trim();
  if (!trimmed) return notes;
  return [...notes, { id: Date.now().toString(), text: trimmed }];
}

function deleteNote(notes, id) {
  return notes.filter(note => note.id !== id);
}

function filterNotes(notes, query) {
  const q = query.trim().toLowerCase();
  if (!q) return notes;
  return notes.filter(note => note.text.toLowerCase().includes(q));
}

if (typeof document !== 'undefined') {
  let notes = loadNotes();
  const form = document.getElementById('note-form');
  const input = document.getElementById('note-input');
  const search = document.getElementById('search');
  const list = document.getElementById('note-list');
  const emptyState = document.getElementById('empty-state');

  function render() {
    const visible = filterNotes(notes, search.value);
    list.innerHTML = '';
    emptyState.hidden = visible.length > 0;
    for (const note of visible) {
      const li = document.createElement('li');
      const span = document.createElement('span');
      span.textContent = note.text;
      const btn = document.createElement('button');
      btn.textContent = 'Delete';
      btn.className = 'delete-btn';
      btn.addEventListener('click', () => {
        notes = deleteNote(notes, note.id);
        saveNotes(notes);
        render();
      });
      li.append(span, btn);
      list.append(li);
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    notes = addNote(notes, input.value);
    saveNotes(notes);
    input.value = '';
    render();
  });

  search.addEventListener('input', render);
  render();
}

if (typeof module !== 'undefined') {
  module.exports = { addNote, deleteNote, filterNotes };
}
