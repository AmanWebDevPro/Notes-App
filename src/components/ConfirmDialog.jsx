import React from 'react';

export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onCancel()}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 200, padding: '16px',
        animation: 'fadeIn 150ms ease',
      }}
    >
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '28px 32px',
        maxWidth: '360px', width: '100%',
        boxShadow: 'var(--shadow-lg)',
        animation: 'scaleIn 200ms ease',
      }}>
        <div style={{ fontSize: '28px', marginBottom: '12px' }}>🗑️</div>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>
          Delete Note?
        </p>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '24px' }}>
          {message || 'This action cannot be undone.'}
        </p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={onCancel}
            style={{
              flex: 1, padding: '9px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--surface-3)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
              fontSize: '14px', fontWeight: 500,
            }}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            style={{
              flex: 1, padding: '9px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--danger)',
              color: '#fff',
              fontSize: '14px', fontWeight: 500,
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
