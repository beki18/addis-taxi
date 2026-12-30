import React from 'react';

const EmergencyBanner = ({ isMobile, criticalBuses }) => {
  if (!criticalBuses || criticalBuses.length === 0) return null;
  return (
    <div style={{ background: 'rgba(245,34,45,0.1)', border: '1px solid rgba(245,34,45,0.3)', padding: '8px 16px', color: '#f5222d', fontSize: 12, fontWeight: 700 }}>
      ⚠ CRITICAL: {criticalBuses.length} vehicle(s) overdue
    </div>
  );
};

export default EmergencyBanner;
