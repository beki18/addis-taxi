import React, { useState, useEffect } from 'react';

// ── Ensure viewport meta tag exists for mobile ──
if (typeof document !== 'undefined') {
  let viewport = document.querySelector('meta[name="viewport"]');
  if (!viewport) {
    viewport = document.createElement('meta');
    viewport.name = 'viewport';
    document.head.appendChild(viewport);
  }
  viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
}

import 'leaflet/dist/leaflet.css';
import { customStyles } from './styles/globalStyles';
import { getLiveTime, getLiveDate } from './utils/time';

// Components
import ErrorBoundary from './ErrorBoundary';
import LoginModal from './components/login/LoginModal';
import LoadingState from './components/LoadingState';
import Toast from './components/Toast';

// ── FATAL ERROR HANDLERS (kept at top-level) ─────────────────────────────────
window.onerror = function(msg, url, line, col, error) {
  const el = document.getElementById('fatal-error');
  if (el) { el.textContent = msg + ' (line ' + line + ')'; el.style.display = 'block'; }
  else {
    const d = document.createElement('div');
    d.id = 'fatal-error';
    d.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:999999;background:#7f1d1d;color:#fca5a5;padding:20px;font-family:monospace;font-size:14px;border-bottom:3px solid #f5222d;';
    d.textContent = 'FATAL: ' + msg + ' (line ' + line + ')';
    document.body.prepend(d);
  }
};
window.addEventListener('unhandledrejection', function(e) {
  const msg = e.reason ? (e.reason.message || String(e.reason)) : 'Unknown';
  const el = document.getElementById('fatal-error');
  if (el) { el.textContent = 'PROMISE: ' + msg; el.style.display = 'block'; }
  else {
    const d = document.createElement('div');
    d.id = 'fatal-error';
    d.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:999999;background:#7f1d1d;color:#fca5a5;padding:20px;font-family:monospace;font-size:14px;border-bottom:3px solid #f5222d;';
    d.textContent = 'PROMISE: ' + msg;
    document.body.prepend(d);
  }
  e.preventDefault();
});

// ─── MAIN APP COMPONENT ───────────────────────────────────────────────────────

function App() {
  const [user, setUser] = useState(null);
  const [time, setTime] = useState(getLiveTime());
  const [date, setDate] = useState(getLiveDate());
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => { setIsMobile(window.innerWidth <= 768); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => { setTime(getLiveTime()); setDate(getLiveDate()); }, 1000);
    return () => clearInterval(iv);
  }, []);

  const [toasts, setToasts] = useState([]);
  const addToast = (plate, message, severity = 0) => {
    const id = Date.now() + Math.random();
    setToasts(p => [...p, { id, plate, message, severity }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 6000);
  };

  const handleLogin = (emp) => { setUser(emp); };
  const handleLogout = () => { setUser(null); };

  // ── Render: Login ──
  if (!user) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-ui)', overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg, #020510 0%, #030a18 50%, #020810 100%)' }}>
        <style>{customStyles}</style>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, zIndex: 100, background: 'linear-gradient(90deg, #009B3A 0%, #009B3A 33%, #FCDD09 33%, #FCDD09 66%, #DD2E27 66%, #DD2E27 100%)' }} />
        <LoginModal onLogin={handleLogin} />
        <div style={{ position: 'fixed', top: 60, right: 16, zIndex: 9999, display: 'flex', flexDirection: 'column', maxWidth: 360 }}>
          {toasts.map(t => <Toast key={t.id} toast={t} onDismiss={(id) => setToasts(p => p.filter(x => x.id !== id))} />)}
        </div>
      </div>
    );
  }

  // ── Signed-in layout ──
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-ui)', overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg, #020510 0%, #030a18 50%, #020810 100%)' }}>
      <style>{customStyles}</style>

      {/* Ethiopian Flag Ribbon */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 5, zIndex: 100, background: 'linear-gradient(90deg, #009B3A 0%, #009B3A 33%, #FCDD09 33%, #FCDD09 66%, #DD2E27 66%, #DD2E27 100%)', boxShadow: '0 2px 25px rgba(252,221,9,0.3)' }} />

      <div style={{ position: 'relative', zIndex: 10, padding: '10px 14px 8px', background: 'linear-gradient(180deg, rgba(6,13,26,0.95), rgba(6,13,26,0.8))', borderBottom: '1px solid rgba(29,140,248,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>🛡</span>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 800, color: '#e0e8f0', letterSpacing: '0.04em' }}>AATA TAXI TRACKER</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#4a6a8a' }}>USER • {time}</div>
          </div>
        </div>
        <button onClick={handleLogout} style={{ background: 'rgba(245,34,45,0.15)', border: '1px solid rgba(245,34,45,0.3)', color: '#f5222d', padding: '6px 16px', borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '40px', textAlign: 'center', color: '#e0e8f0' }}>
          <h1 style={{ fontSize: 28, marginBottom: 12, color: '#00e676' }}>🚖 Welcome to AATA Taxi Tracker</h1>
          <p style={{ fontSize: 16, marginBottom: 8 }}>Signed in as {user.name || 'User'}</p>
          <p style={{ fontSize: 14, color: '#4a6a8a' }}>System ready for deployment</p>
        </div>
      </div>

      <div style={{ position: 'fixed', top: 60, right: 16, zIndex: 9999, display: 'flex', flexDirection: 'column', maxWidth: 360 }}>
        {toasts.map(t => <Toast key={t.id} toast={t} onDismiss={(id) => setToasts(p => p.filter(x => x.id !== id))} />)}
      </div>
    </div>
  );
}

export default (props) => (
  <ErrorBoundary>
    <App {...props} />
  </ErrorBoundary>
);
