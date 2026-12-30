import React from 'react';

const LoadingState = () => (
  <div style={{
    height: '100vh', display: 'flex', flexDirection: 'column',
    alignItems: 'center', justifyContent: 'center',
    background: 'linear-gradient(180deg, #020510 0%, #030a18 50%, #020810 100%)'
  }}>
    <div style={{ fontSize: 48, marginBottom: 16 }}>🚖</div>
    <div style={{ color: '#00e676', fontSize: 18, fontWeight: 700 }}>AATA TAXI TRACKER</div>
    <div style={{ color: '#4a6a8a', fontSize: 12, marginTop: 8 }}>Loading system...</div>
    <div style={{ marginTop: 24, width: 200, height: 2, background: 'rgba(29,140,248,0.1)', borderRadius: 2, overflow: 'hidden' }}>
      <div style={{ width: '50%', height: '100%', background: '#00e676', animation: 'scan-sweep 2s linear infinite' }} />
    </div>
  </div>
);

export default LoadingState;
