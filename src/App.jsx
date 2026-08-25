import React, { useState, useMemo } from 'react';
import useNotes from './components/useNotes.jsx';
import NoteList from './components/NoteList.jsx';
import NoteForm from './components/NoteForm.jsx';
import NoteDetail from './components/NoteDetail.jsx';
import ConfirmDialog from './components/ConfirmDialog.jsx';

// view: 'list' | 'detail'
export default function Noteapp() {
  const { notes, addNote, updateNote, deleteNote, toggleFavorite, getNoteById } = useNotes();

  const [view, setView] = useState('list');      
  const [activeId, setActiveId] = useState(null);  
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    let result = filter === 'favorites' ? notes.filter(n => n.favorite) : notes;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(n =>
        n.title.toLowerCase().includes(q) || n.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [notes, filter, search]);

  // Handlers 
  const handleView = (id) => { setActiveId(id); setView('detail'); };
  const handleBack = () => { setView('list'); setActiveId(null); };

  const handleNewNote = () => { setEditingNote(null); setShowForm(true); };
  const handleEdit = (note) => { setEditingNote(note); setShowForm(true); };

  const handleSave = (title, description) => {
    if (editingNote) {
      updateNote(editingNote.id, title, description);
    } else {
      addNote(title, description);
    }
    setShowForm(false);
    setEditingNote(null);
  };

  const handleDeleteRequest = (id) => setDeletingId(id);

  const handleDeleteConfirm = () => {
    deleteNote(deletingId);
    if (activeId === deletingId) handleBack();
    setDeletingId(null);
  };

  const deletingNote = notes.find(n => n.id === deletingId);
  const favCount = notes.filter(n => n.favorite).length;

  //DETAIL VIEW
  if (view === 'detail') {
    const note = getNoteById(activeId);
    return (
      <>
        <NoteDetail
          note={note}
          onBack={handleBack}
          onEdit={handleEdit}
          onDelete={handleDeleteRequest}
          onToggleFavorite={toggleFavorite}
        />
        {showForm && (
          <NoteForm
            note={editingNote}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditingNote(null); }}
          />
        )}
        {deletingId && (
          <ConfirmDialog
            message={`"${deletingNote?.title}" will be permanently deleted.`}
            onConfirm={handleDeleteConfirm}
            onCancel={() => setDeletingId(null)}
          />
        )}
      </>
    );
  }

  //LIST VIEW
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* ── Header ── */}
      <header style={{
        borderBottom: '1px solid var(--border)',
        padding: '0 24px',
        position: 'sticky', top: 0,
        background: 'rgba(14,14,16,0.88)',
        backdropFilter: 'blur(16px)',
        zIndex: 50,
      }}>
        <div style={{
          maxWidth: '1100px', margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: '64px', gap: '16px',
        }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '22px', fontWeight: 700,
              color: 'var(--accent)', letterSpacing: '-0.3px',
            }}>
              Notes-App
            </span>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {notes.length} {notes.length === 1 ? 'note' : 'notes'}
            </span>
          </div>
          <button
            onClick={handleNewNote}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '8px 16px',
              background: 'var(--accent)', color: '#1a1408',
              borderRadius: 'var(--radius-sm)',
              fontSize: '14px', fontWeight: 600,
              transition: 'background var(--transition)',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#d4b87a'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--accent)'}
          >
            + New Note
          </button>
        </div>
      </header>

      {/* ── Toolbar ── */}
      <div style={{ borderBottom: '1px solid var(--border)', padding: '12px 24px', background: 'var(--surface)' }}>
        <div style={{
          maxWidth: '1100px', margin: '0 auto',
          display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center',
        }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
            <span style={{
              position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)',
              fontSize: '15px', color: 'var(--text-muted)', pointerEvents: 'none',
            }}>🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search notes…"
              style={{
                width: '100%', padding: '8px 12px 8px 36px',
                background: 'var(--surface-2)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)',
                color: 'var(--text-primary)', fontSize: '14px', outline: 'none',
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
            />
          </div>

          {/* Filter tabs */}
          <div style={{
            display: 'flex', gap: '2px',
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            padding: '3px',
          }}>
            {[
              { key: 'all', label: `All (${notes.length})` },
              { key: 'favorites', label: `★ Favorites (${favCount})` },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                style={{
                  padding: '5px 14px', borderRadius: '4px',
                  fontSize: '13px', fontWeight: 500,
                  background: filter === key ? 'var(--surface-3)' : 'transparent',
                  color: filter === key ? 'var(--text-primary)' : 'var(--text-muted)',
                  border: filter === key ? '1px solid var(--border)' : '1px solid transparent',
                  transition: 'all 150ms ease',
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Notes Grid ── */}
      <main style={{
        flex: 1, padding: '28px 24px',
        maxWidth: '1100px', width: '100%',
        margin: '0 auto',
      }}>
        <NoteList
          notes={filtered}
          isFiltered={!!search || filter !== 'all'}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDeleteRequest}
          onToggleFavorite={toggleFavorite}
        />
      </main>

      <footer style={{
        padding: '16px 24px', textAlign: 'center',
        borderTop: '1px solid var(--border)',
        fontSize: '12px', color: 'var(--text-muted)',
      }}>
        Notes-App — Your personal thought archive
      </footer>

      {showForm && (
        <NoteForm
          note={editingNote}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditingNote(null); }}
        />
      )}
      {deletingId && (
        <ConfirmDialog
          message={`"${deletingNote?.title}" will be permanently deleted.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingId(null)}
        />
      )}
    </div>
  );
}
