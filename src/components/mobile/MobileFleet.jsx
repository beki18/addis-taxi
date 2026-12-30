import React from 'react';
const MobileFleet = ({ allBuses, filteredBuses, groups, deployedTrackers, trackerGPS, now, isSuperAdmin, userAssignedRoutes, setTargetBus, setDeleteTarget, setCallTarget, setCommandTarget, handleTrackerUndeploy }) => (
  <div style={{ padding: '16px', color: '#e0e8f0', height: '100%', overflow: 'auto' }}>
    <h2 style={{ color: '#1d8cf8', marginBottom: 12 }}>Fleet</h2>
    {filteredBuses?.length === 0 ? <p>No vehicles</p> : filteredBuses?.map((b, i) => (
      <div key={i} style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', marginBottom: 8, borderRadius: 6 }}>
        <p><strong>{b.plate}</strong></p>
        <p style={{ fontSize: 11, color: '#4a6a8a' }}>{b.status?.label}</p>
        <button onClick={() => setTargetBus(b)} style={{ marginTop: 8, padding: '6px 12px', background: '#00e676', color: '#000', border: 'none', borderRadius: 4, cursor: 'pointer' }}>Details</button>
      </div>
    ))}
  </div>
);
export default MobileFleet;
