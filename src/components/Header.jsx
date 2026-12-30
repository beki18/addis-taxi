import React from 'react';

const Header = ({ 
  isMobile, 
  isSuperAdmin, 
  trackedRoute, 
  setTrackedRoute, 
  visibleGroups, 
  time, 
  handleLogout, 
  toasts, 
  setToasts, 
  systemActive, 
  setShowSystemControl 
}) => {
  const routeOptions = Object.entries(visibleGroups).map(([id, route]) => ({
    id,
    name: route.routeName || id
  }));

  return (
    <div style={{
      position: 'relative', zIndex: '10', padding: '10px 14px 8px',
      background: 'linear-gradient(180deg, rgba(6,13,26,0.95), rgba(6,13,26,0.8))',
      borderBottom: '1px solid rgba(29,140,248,0.1)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: '18' }}>🛡</span>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '14', fontWeight: 800, color: '#e0e8f0', letterSpacing: '0.04em' }}>AATA TAXI TRACKER</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9', color: '#4a6a8a' }}>
            {isSuperAdmin ? 'SUPER ADMIN' : 'ROUTE ADMIN'} • {time}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {!isMobile && (
          <div style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(29,140,248,0.2)',
            borderRadius: '8',
            padding: '6px 12px',
            display: 'flex', alignItems: 'center', gap: 8
          }}>
            <span style={{ color: '#4a6a8a', fontSize: '11' }}>Route</span>
            <select
              value={trackedRoute}
              onChange={e => setTrackedRoute(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#e0e8f0',
                fontSize: '11',
                fontFamily: 'var(--font-mono)',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              {routeOptions.map(r => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
              <option value="all">All Routes</option>
            </select>
          </div>
        )}
        <div style={{ width: '8', height: 8, borderRadius: '50%', background: systemActive ? '#00e676' : '#f5222d', boxShadow: `0 0 8px ${systemActive ? '#00e67666' : '#f5222d66'}`, animation: systemActive ? 'conn-pulse 1.5s infinite' : 'none' }} />
        <button
          onClick={handleLogout}
          style={{
            background: 'rgba(245,34,45,0.15)',
            border: '1px solid rgba(245,34,45,0.3)',
            color: '#f5222d',
            padding: '6px 16px',
            borderRadius: '6',
            fontSize: '11',
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Header;
