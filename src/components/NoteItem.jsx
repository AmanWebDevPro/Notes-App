import React, { useState } from 'react';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });
}

export default function NoteItem({ note, onView, onEdit, onDelete, onToggleFavorite }) {
  const [hovered, setHovered] = useState(false);

  const stop = (e, cb) => { e.stopPropagation(); cb(); };

  const snippet = note.description
    ? note.description.slice(0, 110) + (note.description.length > 110 ? '…' : '')
    : null;

  return (
    <div
      onClick={() => onView(note.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'var(--surface-2)' : 'var(--surface)',
        border: note.favorite ? '1px solid rgba(200,169,110,0.4)' : '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding: '20px',
        cursor: 'pointer',
        transition: 'all 200ms ease',
        transform: hovered ? 'translateY(-2px)' : 'none',
        boxShadow: hovered ? 'var(--shadow-md)' : 'none',
        position: 'relative',
        overflow: 'hidden',
        animation: 'fadeUp 300ms ease both',
      }}
    >
      {note.favorite && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '2px',
          background: 'linear-gradient(90deg, var(--accent), transparent)',
        }} />
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '17px', fontWeight: 700,
          color: 'var(--text-primary)',
          lineHeight: 1.35, flex: 1,
          wordBreak: 'break-word',
        }}>
          {note.title}
        </h3>
        <button
          onClick={(e) => stop(e, () => onToggleFavorite(note.id))}
          title={note.favorite ? 'Unfavorite' : 'Favorite'}
          style={{
            fontSize: '18px', lineHeight: 1,
            color: note.favorite ? 'var(--accent)' : 'var(--text-muted)',
            flexShrink: 0,
            transition: 'transform 150ms ease',
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.3)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          {note.favorite ? '★' : '☆'}
        </button>
      </div>

      {snippet ? (
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '10px', lineHeight: 1.6 }}>
          {snippet}
        </p>
      ) : (
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '10px', fontStyle: 'italic' }}>
          No content
        </p>
      )}

      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginTop: '16px', paddingTop: '12px',
        borderTop: '1px solid var(--border)',
      }}>
        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          {formatDate(note.updatedAt)}
        </span>
        <div style={{ display: 'flex', gap: '4px' }}>
          <SmallBtn label="Edit" onClick={(e) => stop(e, () => onEdit(note))} accent="var(--accent)" />
          <SmallBtn label="Delete" onClick={(e) => stop(e, () => onDelete(note.id))} accent="var(--danger)" danger />
        </div>
      </div>
    </div>
  );
}

function SmallBtn({ label, onClick, accent, danger }) {
  const [h, setH] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        fontSize: '12px', fontWeight: 500,
        padding: '4px 10px',
        borderRadius: 'var(--radius-sm)',
        background: h ? (danger ? 'var(--danger-dim)' : 'var(--accent-dim)') : 'transparent',
        color: h ? accent : 'var(--text-secondary)',
        border: '1px solid transparent',
        transition: 'all 150ms ease',
      }}
    >
      {label}
    </button>
  );
}
