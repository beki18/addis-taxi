import React from 'react';
const MobileBottomNav = ({ activeView, setActiveView, criticalCount }) => (
  <div style={{ display: 'flex', justifyContent: 'space-around', padding: '10px', background: '#0a1628', borderTop: '1px solid rgba(29,140,248,0.1)' }}>
    {[{icon:'🏠', label:'Home', view:'dashboard'}, {icon:'🗺️', label:'Map', view:'map'}, {icon:'🚖', label:'Fleet', view:'fleet'}, {icon:'🔍', label:'Deploy', view:'deploy'}, {icon:'⚙️', label:'More', view:'more'}].map(i => (
      <button key={i.view} onClick={() => setActiveView(i.view)} style={{ background: activeView === i.view ? '#00e676' : 'transparent', color: activeView === i.view ? '#000' : '#4a6a8a', border: 'none', padding: '8px 12px', borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
        {i.icon} {i.label}{criticalCount > 0 && i.view === 'fleet' && <span style={{ color: '#f5222d' }}>⚠{criticalCount}</span>}
      </button>
    ))}
  </div>
);
export default MobileBottomNav;
