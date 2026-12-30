import React from 'react';

const StatsBar = ({ isMobile, allBuses, deployedTrackers, lateBuses, criticalBuses }) => (
  <div style={{ display: 'flex', gap: 16, padding: '8px 20px', background: 'rgba(6,13,26,0.5)', borderBottom: '1px solid rgba(29,140,248,0.1)' }}>
    <div style={{ color: '#1d8cf8', fontSize: 11 }}><strong>Fleet:</strong> {allBuses?.length || 0}</div>
    <div style={{ color: '#00e676', fontSize: 11 }}><strong>Active:</strong> {Object.keys(deployedTrackers || {}).length}</div>
    <div style={{ color: '#f5a623', fontSize: 11 }}><strong>Late:</strong> {lateBuses?.length || 0}</div>
    <div style={{ color: '#f5222d', fontSize: 11 }}><strong>Critical:</strong> {criticalBuses?.length || 0}</div>
  </div>
);

export default StatsBar;
