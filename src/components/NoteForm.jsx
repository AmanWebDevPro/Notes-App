import React, { useState, useEffect, useRef } from 'react';

export default function NoteForm({ note, onSave, onCancel }) {
  const [title, setTitle] = useState(note?.title || '');
  const [description, setDescription] = useState(note?.description || '');
  const [focused, setFocused] = useState('');
  const titleRef = useRef(null);

  useEffect(() => { titleRef.current?.focus(); }, []);

  const handleSubmit = () => {
    if (!title.trim()) { titleRef.current?.focus(); return; }
    onSave(title.trim(), description.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onCancel();
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleSubmit();
  };

  const inputStyle = (name) => ({
    width: '100%',
    background: 'var(--surface-2)',
    border: `1px solid ${focused === name ? 'var(--accent)' : 'var(--border)'}`,
    boxShadow: focused === name ? '0 0 0 3px var(--accent-dim)' : 'none',
    borderRadius: 'var(--radius-sm)',
    padding: '11px 14px',
    color: 'var(--text-primary)',
    fontSize: '15px',
    outline: 'none',
    transition: 'border-color var(--transition), box-shadow var(--transition)',
  });

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onCancel()}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.72)',
        backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 100, padding: '16px',
        animation: 'fadeIn 150ms ease',
      }}
    >
      <div
        onKeyDown={handleKeyDown}
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '32px',
          width: '100%', maxWidth: '520px',
          boxShadow: 'var(--shadow-lg)',
          animation: 'scaleIn 200ms ease',
        }}
      >
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, marginBottom: '4px' }}>
          {note ? 'Edit Note' : 'New Note'}
        </p>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>
          {note ? 'Update your note' : 'Capture a thought'} · Ctrl+↵ to save
        </p>

        <label style={{ display: 'block', fontSize: '11px', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Title
        </label>
        <input
          ref={titleRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onFocus={() => setFocused('title')}
          onBlur={() => setFocused('')}
          placeholder="Give your note a title…"
          maxLength={100}
          style={{ ...inputStyle('title'), marginBottom: '16px' }}
        />

        <label style={{ display: 'block', fontSize: '11px', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
          Content
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onFocus={() => setFocused('desc')}
          onBlur={() => setFocused('')}
          placeholder="Write anything…"
          style={{ ...inputStyle('desc'), resize: 'vertical', minHeight: '120px', lineHeight: 1.65 }}
        />
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'right', marginBottom: '24px' }}>
          {description.length} chars
        </p>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button
            onClick={onCancel}
            style={{
              padding: '9px 20px', borderRadius: 'var(--radius-sm)',
              background: 'var(--surface-3)', border: '1px solid var(--border)',
              color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 500,
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!title.trim()}
            style={{
              padding: '9px 20px', borderRadius: 'var(--radius-sm)',
              background: 'var(--accent)', color: '#1a1408',
              fontSize: '14px', fontWeight: 600,
              opacity: title.trim() ? 1 : 0.5,
            }}
          >
            {note ? 'Save Changes' : 'Create Note'}
          </button>
        </div>
      </div>
    </div>
  );
}
