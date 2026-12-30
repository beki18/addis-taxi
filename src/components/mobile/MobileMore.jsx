import React from 'react';
const MobileMore = ({ user, isSuperAdmin, groups, systemActive, setShowChangePw, setShowResetGroup, setShowStationPicker, setStationPickerMode, setStationPickerGroup, setShowRegister, setShowSystemControl, handleLogout, handleRestartSystem, userAssignedRoutes }) => (
  <div style={{ padding: '16px', color: '#e0e8f0', height: '100%', overflow: 'auto' }}>
    <h2 style={{ color: '#f5a623', marginBottom: 12 }}>Settings</h2>
    <button onClick={() => setShowRegister(true)} style={{ width: '100%', padding: '12px', marginBottom: 8, background: '#1d8cf8', color: '#fff', border: 'none', borderRadius: 4 }}>Register Employee</button>
    <button onClick={() => setShowChangePw(true)} style={{ width: '100%', padding: '12px', marginBottom: 8, background: '#f5a623', color: '#000', border: 'none', borderRadius: 4 }}>Change Password</button>
    <button onClick={() => setShowSystemControl(true)} style={{ width: '100%', padding: '12px', marginBottom: 8, background: '#f5222d', color: '#fff', border: 'none', borderRadius: 4 }}>System Control</button>
    <button onClick={handleLogout} style={{ width: '100%', padding: '12px', background: 'rgba(245,34,45,0.2)', color: '#f5222d', border: '1px solid #f5222d', borderRadius: 4 }}>Logout</button>
  </div>
);
export default MobileMore;
