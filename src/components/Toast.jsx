import React from 'react';
const Toast = ({ toast, onDismiss }) => {
  const color = toast.severity >= 3 ? '#f5222d' : toast.severity >= 2 ? '#f5a623' : toast.severity >= 1 ? '#00e676' : '#1d8cf8';
  return (
    <div style={{ background: 'rgba(6,13,26,0.95)', border: `1px solid ${color}`, borderRadius: 8, padding: '12px 16px', marginBottom: 8, boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
      <div style={{ fontWeight: 700, color, fontSize: 12 }}>{toast.plate}</div>
      <div style={{ color: '#e0e8f0', fontSize: 11 }}>{toast.message}</div>
    </div>
  );
};
export default Toast;
