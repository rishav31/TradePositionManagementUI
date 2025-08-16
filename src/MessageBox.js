import React from 'react';

export default function MessageBox({ type = 'info', message, onClose }) {
  if (!message) return null;
  return (
    <div className={`msgbox msgbox-${type}`}> 
      <span>{message}</span>
      <button className="msgbox-close" onClick={onClose} aria-label="Close">&times;</button>
    </div>
  );
}
