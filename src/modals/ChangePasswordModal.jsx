import React from 'react';
const ChangePasswordModal = ({ onClose, onChange, forced }) => (
  <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: '9999' }}>
    <div style={{ background: '#0a1628', padding: '24, borderRadius: '12', color: '#fff', width: '400' }}>
      <h3 style={{ marginBottom: '16' }}>{forced ? 'Change Password Required' : 'Change Password'}</h3>
      <form onSubmit={(e) => { e.preventDefault(); const current = e.target.current.value; const newPw = e.target.new.value; onChange(current, newPw); onClose(); }}>
        <input name="current" placeholder="Current Password" type="password" style={{ width: '100%', padding: '10, marginBottom: '8', background: 'rgba(255,255,255,0.05)', border: '1px solid #1d8cf8', borderRadius: '4', color: '#fff' }} />
        <input name="new" placeholder="New Password" type="password" style={{ width: '100%', padding: '10, marginBottom: '16', background: 'rgba(255,255,255,0.05)', border: '1px solid #1d8cf8', borderRadius: '4', color: '#fff' }} />
        <button type="submit" style={{ width: '100%', padding: '10, background: '#00e676', color: '#000', border: 'none', borderRadius: '4' }}>Update</button>
        <button type="button" onClick={onClose} style={{ width: '100%', marginTop: '8', padding: '10, background: 'rgba(255,255,255,0.1)', color: '#fff', border: 'none', borderRadius: '4' }}>Cancel</button>
      </form>
    </div>
  </div>
);
export default ChangePasswordModal;
