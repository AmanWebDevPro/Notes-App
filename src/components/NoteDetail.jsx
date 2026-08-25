import React from 'react';

function formatDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  }) + ' at ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export default function NoteDetail({ note, onBack, onEdit, onDelete, onToggleFavorite }) {
  if (!note) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex',
        flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: '16px', padding: '32px',
      }}>
        <div style={{ fontSize: '52px' }}>📭</div>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: 'var(--text-secondary)' }}>
          Note not found
        </p>
        <button
          onClick={onBack}
          style={{
            marginTop: '8px', padding: '10px 24px',
            background: 'var(--accent)', color: '#1a1408',
            borderRadius: 'var(--radius-sm)',
            fontSize: '14px', fontWeight: 600,
          }}
        >
          Back to Notes
        </button>
      </div>
    );
  }

  const wordCount = note.description
    ? note.description.trim().split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        borderBottom: '1px solid var(--border)',
        padding: '0 24px',
        position: 'sticky', top: 0,
        background: 'rgba(14,14,16,0.88)',
        backdropFilter: 'blur(16px)',
        zIndex: 50,
      }}>
        <div style={{
          maxWidth: '760px', margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: '64px', gap: '12px',
        }}>
          <button
            onClick={onBack}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 500,
              padding: '6px 10px', borderRadius: 'var(--radius-sm)',
              border: '1px solid transparent', transition: 'all var(--transition)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--text-primary)';
              e.currentTarget.style.borderColor = 'var(--border)';
              e.currentTarget.style.background = 'var(--surface-2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.borderColor = 'transparent';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            ← All Notes
          </button>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              onClick={() => onToggleFavorite(note.id)}
              style={{
                fontSize: '20px', padding: '6px',
                borderRadius: 'var(--radius-sm)',
                background: note.favorite ? 'var(--accent-dim)' : 'transparent',
                border: `1px solid ${note.favorite ? 'rgba(200,169,110,0.3)' : 'transparent'}`,
                color: note.favorite ? 'var(--accent)' : 'var(--text-muted)',
                transition: 'all var(--transition)',
              }}
            >
              {note.favorite ? '★' : '☆'}
            </button>
            <button
              onClick={() => onEdit(note)}
              style={{
                padding: '7px 14px', borderRadius: 'var(--radius-sm)',
                background: 'var(--surface-2)', border: '1px solid var(--border)',
                color: 'var(--text-secondary)', fontSize: '13px', fontWeight: 500,
              }}
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(note.id)}
              style={{
                padding: '7px 14px', borderRadius: 'var(--radius-sm)',
                background: 'transparent', border: '1px solid transparent',
                color: 'var(--text-muted)', fontSize: '13px', fontWeight: 500,
                transition: 'all var(--transition)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--danger)';
                e.currentTarget.style.background = 'var(--danger-dim)';
                e.currentTarget.style.borderColor = 'rgba(224,92,92,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              Delete
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main style={{
        flex: 1,
        maxWidth: '760px', width: '100%',
        margin: '0 auto', padding: '48px 24px 80px',
        animation: 'fadeUp 300ms ease',
      }}>
        {note.favorite && (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '4px 12px',
            background: 'var(--accent-dim)',
            border: '1px solid rgba(200,169,110,0.25)',
            borderRadius: '100px',
            fontSize: '12px', fontWeight: 500,
            color: 'var(--accent)', marginBottom: '20px',
          }}>
            ★ Favorite
          </div>
        )}

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(28px, 5vw, 42px)',
          fontWeight: 700, lineHeight: 1.2,
          color: 'var(--text-primary)',
          marginBottom: '16px', wordBreak: 'break-word',
        }}>
          {note.title}
        </h1>

        <div style={{
          display: 'flex', gap: '16px', flexWrap: 'wrap',
          marginBottom: '40px', paddingBottom: '24px',
          borderBottom: '1px solid var(--border)',
        }}>
          <Meta label="Created" value={formatDateTime(note.createdAt)} />
          {note.updatedAt !== note.createdAt && (
            <Meta label="Updated" value={formatDateTime(note.updatedAt)} />
          )}
          {wordCount > 0 && <Meta label="Words" value={String(wordCount)} />}
        </div>

        {note.description ? (
          <p style={{
            fontSize: '17px', lineHeight: 1.8,
            color: 'var(--text-secondary)',
            whiteSpace: 'pre-wrap', wordBreak: 'break-word',
          }}>
            {note.description}
          </p>
        ) : (
          <div style={{
            padding: '40px', textAlign: 'center',
            color: 'var(--text-muted)', fontSize: '15px', fontStyle: 'italic',
            background: 'var(--surface)',
            border: '1px dashed var(--border)',
            borderRadius: 'var(--radius-md)',
          }}>
            No content yet.
          </div>
        )}
      </main>
    </div>
  );
}

function Meta({ label, value }) {
  return (
    <div style={{ fontSize: '12px' }}>
      <span style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>
        {label}{' '}
      </span>
      <span style={{ color: 'var(--text-secondary)' }}>{value}</span>
    </div>
  );
}
