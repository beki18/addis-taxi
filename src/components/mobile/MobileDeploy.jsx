import React from 'react';
const MobileDeploy = ({ newTrackerId, setNewTrackerId, newPlate, setNewPlate, newPhone, setNewPhone, gpsHasSignal, autoFilled, phoneLoading, handleTrackerDeploy, visibleGroups, trackedRoute, setTrackedRoute, isSuperAdmin, userAssignedRoutes }) => (
  <div style={{ padding: '16px', color: '#e0e8f0', height: '100%', overflow: 'auto' }}>
    <h2 style={{ color: '#00e676', marginBottom: 12 }}>Deploy Tracker</h2>
    <input value={newTrackerId} onChange={e => setNewTrackerId(e.target.value)} placeholder="Tracker ID" style={{ width: '100%', padding: '10px', marginBottom: 8, background: 'rgba(255,255,255,0.05)', border: '1px solid #1d8cf8', borderRadius: 4, color: '#fff' }} />
    <input value={newPhone} onChange={e => setNewPhone(e.target.value)} placeholder="Phone" style={{ width: '100%', padding: '10px', marginBottom: 8, background: 'rgba(255,255,255,0.05)', border: '1px solid #1d8cf8', borderRadius: 4, color: '#fff' }} />
    <button onClick={handleTrackerDeploy} style={{ width: '100%', padding: '12px', background: '#00e676', color: '#000', border: 'none', borderRadius: 4, fontWeight: 700, cursor: 'pointer' }}>Deploy</button>
  </div>
);
export default MobileDeploy;
