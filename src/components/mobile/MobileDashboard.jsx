import React from 'react';
const MobileDashboard = ({ user, allBuses, deployedTrackers, lateBuses, criticalBuses, groups, visibleGroups, isSuperAdmin, userAssignedRoutes, setActiveView, setTargetBus }) => (
  <div style={{ padding: '16, color: '#e0e8f0', height: '100%', overflow: 'auto' }}>
    <h2 style={{ color: '#00e676', marginBottom: 12 }}>Dashboard</h2>
    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12, borderRadius: 8, marginBottom: 12 }}>
      <p>Active Buses: {allBuses?.length || 0}</p>
      <p>Late: {lateBuses?.length || 0}</p>
      <p>Critical: {criticalBuses?.length || 0}</p>
    </div>
    <button onClick={() => setActiveView('map')} style={{ width: '100%', padding: '12, background: '#1d8cf8', color: '#fff', border: 'none', borderRadius: 6 }}>Open Map</button>
  </div>
);
export default MobileDashboard;
