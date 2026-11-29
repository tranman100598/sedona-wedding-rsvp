import React from 'react';

export function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="toast-wrap" role="status" aria-live="polite">
      <div className="toast-pill">
        <span className="toast-dot" aria-hidden="true">✓</span>
        <span>{message}</span>
      </div>
    </div>
  );
}
