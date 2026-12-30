import React from 'react';
const SystemControlModal = ({ onClose, onStop, onRestart, isActive, isSuperAdmin }) => (
  <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
    <div style={{ background: '#0a1628', padding: '24px', borderRadius: 12, color: '#fff', width: 400 }}>
      <h3 style={{ marginBottom: 16 }}>System Control</h3>
      <p>Status: {isActive ? 'ACTIVE' : 'OFFLINE'}</p>
      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <button onClick={() => { onStop(); onClose(); }} style={{ flex: 1, padding: '10px', background: '#f5222d', color: '#fff', border: 'none', borderRadius: 4 }}>Stop</button>
        <button onClick={() => { onRestart(); onClose(); }} style={{ flex: 1, padding: '10px', background: '#00e676', color: '#000', border: 'none', borderRadius: 4 }}>Restart</button>
      </div>
      <button onClick={onClose} style={{ width: '100%', marginTop: 12, padding: '10px', background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', borderRadius: 4 }}>Close</button>
    </div>
  </div>
);
export default SystemControlModal;
