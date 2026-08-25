import React from 'react';
import NoteItem from './NoteItem.jsx';

function EmptyState({ isFiltered }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '80px 24px', gap: '16px',
      animation: 'fadeIn 400ms ease',
    }}>
      <div style={{ fontSize: '52px', opacity: 0.3 }}>{isFiltered ? '🔍' : '📝'}</div>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '22px', fontWeight: 700,
        color: 'var(--text-secondary)',
      }}>
        {isFiltered ? 'No notes found' : 'Your canvas is empty'}
      </p>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', textAlign: 'center', maxWidth: '280px' }}>
        {isFiltered
          ? 'Try a different search or filter.'
          : 'Press the button above to capture your first thought.'}
      </p>
    </div>
  );
}

export default function NoteList({ notes, isFiltered, onView, onEdit, onDelete, onToggleFavorite }) {
  if (notes.length === 0) return <EmptyState isFiltered={isFiltered} />;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '16px',
    }}>
      {notes.map((note, i) => (
        <div key={note.id} style={{ animationDelay: `${i * 40}ms` }}>
          <NoteItem
            note={note}
            onView={onView}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleFavorite={onToggleFavorite}
          />
        </div>
      ))}
    </div>
  );
}
