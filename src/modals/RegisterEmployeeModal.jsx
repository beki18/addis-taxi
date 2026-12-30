import React from 'react';
const RegisterEmployeeModal = ({ onClose, ...props }) => (
  <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: '9999' }}>
    <div style={{ background: '#0a1628', padding: '24, borderRadius: '12', color: '#fff', width: '400' }}>
      <h3 style={{ marginBottom: '16' }}>RegisterEmployeeModal</h3>
      <button onClick={onClose} style={{ width: '100%', padding: '10, background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', borderRadius: '4' }}>Close</button>
    </div>
  </div>
);
export default RegisterEmployeeModal;
