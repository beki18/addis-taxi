import React, { useState, useEffect, useMemo } from 'react';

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
import { db } from './firebase';
import { ref, onValue, set, remove, get, push, update } from 'firebase/database';
import { customStyles } from './styles/globalStyles';
import { getLiveTime, getLiveDate } from './utils/time';
import { getStatus } from './utils/status';
import { isInGeofence } from './utils/geo';

// Components
import ErrorBoundary from './ErrorBoundary';
import LoginModal from './components/login/LoginModal';
import LoadingState from './components/LoadingState';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import Toast from './components/Toast';
import EmergencyBanner from './components/EmergencyBanner';

// Role-based Panels
import DriverPanel from './components/driver/DriverPanel';
import RouteAdminDashboard from './components/route/RouteAdminDashboard';

// Modals
import RegisterEmployeeModal from './modals/RegisterEmployeeModal';
import ChangePasswordModal from './modals/ChangePasswordModal';
import ResetGroupModal from './modals/ResetGroupModal';
import DeleteConfirmModal from './modals/DeleteConfirmModal';
import CallDriverModal from './modals/CallDriverModal';
import CommandModal from './modals/CommandModal';
import SystemControlModal from './modals/SystemControlModal';

// ─── FATAL ERROR HANDLERS (kept at top-level) ─────────────────────────────────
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
  // ── Core State ──
  const [user, setUser] = useState(null);
  const [groups, setGroups] = useState({});
  const [buses, setBuses] = useState({});
  const [employees, setEmployees] = useState({});
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState(getLiveTime());
  const [date, setDate] = useState(getLiveDate());

  // ── Mobile Detection ──
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  useEffect(() => {
    const handleResize = () => { setIsMobile(window.innerWidth <= 768); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ── UI State ──
  const [toasts, setToasts] = useState([]);
  const [systemActive, setSystemActive] = useState(true);
  const [showSystemControl, setShowSystemControl] = useState(false);

  // ── Role & Route Information ──
  const isSuperAdmin = user?.role === 'super_admin';
  const isRouteAdmin = user?.role === 'route_admin';
  const isShufer = user?.role === 'shufer';
  const isRedat = user?.role === 'redat';
  const isPassenger = user?.role === 'passenger';

  // ── Clock ──
  useEffect(() => {
    const iv = setInterval(() => { setTime(getLiveTime()); setDate(getLiveDate()); }, 1000);
    return () => clearInterval(iv);
  }, []);

  // ── Toast helper ──
  const addToast = (plate, message, severity = 0) => {
    const id = Date.now() + Math.random();
    setToasts(p => [...p, { id, plate, message, severity }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 6000);
  };

  // ── Handlers ──
  const handleLogin = (emp) => {
    setUser(emp);
    if (emp.firstLogin) setShowSystemControl(true);
  };
  const handleLogout = () => setUser(null);

  const handleChangePassword = async (currentPw, newPw) => {
    try {
      const snap = await get(ref(db, 'employees'));
      const employees = snap.val() || {};
      const empEntry = Object.entries(employees).find(([_, e]) => e.phone === user.phone && e.password === currentPw);
      if (!empEntry) { addToast('Error', 'Current password incorrect', 3); return; }
      await update(ref(db, `employees/${empEntry[0]}`), { password: newPw, firstLogin: false });
      addToast('Success', 'Password updated', 0);
      setUser({ ...user, firstLogin: false });
    } catch (e) { addToast('Error', e.message, 3); }
  };

  // ── Render: Login ──
  if (!user) return <LoginModal onLogin={handleLogin} />;

  // ── MOBILE LAYOUT ──
  if (isMobile) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-ui)', overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg, #020510 0%, #030a18 50%, #020810 100%)' }}>
        <style>{customStyles}</style>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, zIndex: 100, background: 'linear-gradient(90deg, #009B3A 0%, #009B3A 33%, #FCDD09 33%, #FCDD09 66%, #DD2E27 66%, #DD2E27 100%)' }} />
        <div style={{ position: 'relative', zIndex: 10, padding: '10px 14px 8px', background: 'linear-gradient(180deg, rgba(6,13,26,0.95), rgba(6,13,26,0.8))', borderBottom: '1px solid rgba(29,140,248,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>🛡</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 800, color: '#e0e8f0', letterSpacing: '0.04em' }}>AATA TAXI TRACKER</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: '#4a6a8a' }}>{isSuperAdmin ? 'SUPER ADMIN' : isRouteAdmin ? 'ROUTE ADMIN' : isShufer ? 'SHUFER' : isRedat ? 'REDATE' : isPassenger ? 'PASSENGER' : 'USER'} • {time}</div>
            </div>
          </div>
          <button onClick={handleLogout} style={{ background: 'rgba(245,34,45,0.15)', border: '1px solid rgba(245,34,45,0.3)', color: '#f5222d', padding: '6px 16px', borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
            Logout
          </button>
        </div>
        <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {isSuperAdmin || isRouteAdmin ? (
            <RouteAdminDashboard
              user={user}
              groups={groups}
              deployedTrackers={buses}
              trackerGPS={buses}
              routeAdmins={employees}
              setActiveView={null}
              setTargetBus={null}
              setDeleteTarget={null}
              setCallTarget={null}
              setCommandTarget={null}
            />
          ) : isShufer || isRedat ? (
            <DriverPanel
              user={user}
              deployedTrackers={buses}
              trackerGPS={buses}
              groups={groups}
              setTargetBus={null}
              setDeleteTarget={null}
              setCallTarget={null}
              setCommandTracker={null}
            />
          ) : (
            <div style={{ padding: 24, textAlign: 'center', color: '#e0e8f0' }}>
              <h2 style={{ color: '#00e676', marginBottom: 12 }}>🚖 Passenger Dashboard</h2>
              <p style={{ margin: 8 }}>Welcome, {user.name || 'Passenger'}!</p>
              <p style={{ color: '#4a6a8a', margin: 8 }}>Track your taxi and pay per kilometer</p>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', padding: '10px', background: '#0a1628', borderTop: '1px solid rgba(29,140,248,0.1)' }}>
          <button style={{ background: 'transparent', color: '#4a6a8a', border: 'none', padding: '8px 12px', fontSize: 11 }}>🏠 Home</button>
          <button style={{ background: 'transparent', color: '#4a6a8a', border: 'none', padding: '8px 12px', fontSize: 11 }}>🗺️ Map</button>
          <button style={{ background: 'transparent', color: '#4a6a8a', border: 'none', padding: '8px 12px', fontSize: 11 }}>🚖 Fleet</button>
          <button style={{ background: 'transparent', color: '#4a6a8a', border: 'none', padding: '8px 12px', fontSize: 11 }}>⚙️ Settings</button>
        </div>
      </div>
    );
  }

  // ── DESKTOP LAYOUT ──
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-ui)', overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg, #020510 0%, #030a18 50%, #020810 100%)' }}>
      <style>{customStyles}</style>

      {/* Ethiopian Flag Ribbon */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 5, zIndex: 100, background: 'linear-gradient(90deg, #009B3A 0%, #009B3A 33%, #FCDD09 33%, #FCDD09 66%, #DD2E27 66%, #DD2E27 100%)', boxShadow: '0 2px 25px rgba(252,221,9,0.3)' }} />

      {/* Header */}
      <div style={{ position: 'relative', zIndex: 10, padding: '10px 14px 8px', background: 'linear-gradient(180deg, rgba(6,13,26,0.95), rgba(6,13,26,0.8))', borderBottom: '1px solid rgba(29,140,248,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>🛡</span>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 800, color: '#e0e8f0', letterSpacing: '0.04em' }}>AATA TAXI TRACKER</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: '#4a6a8a' }}>{isSuperAdmin ? 'SUPER ADMIN' : isRouteAdmin ? 'ROUTE ADMIN' : isShufer ? 'SHUFER' : isRedat ? 'REDATE' : isPassenger ? 'PASSENGER' : 'USER'} • {time}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: systemActive ? '#00e676' : '#f5222d', boxShadow: `0 0 8px ${systemActive ? '#00e67666' : '#f5222d66'}`, animation: systemActive ? 'conn-pulse 1.5s infinite' : 'none' }} />
          <button onClick={handleLogout} style={{ background: 'rgba(245,34,45,0.15)', border: '1px solid rgba(245,34,45,0.3)', color: '#f5222d', padding: '6px 16px', borderRadius: 6, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {isSuperAdmin || isRouteAdmin ? (
          <RouteAdminDashboard
            user={user}
            groups={groups}
            deployedTrackers={buses}
            trackerGPS={buses}
            routeAdmins={employees}
            setActiveView={null}
            setTargetBus={null}
            setDeleteTarget={null}
            setCallTarget={null}
            setCommandTarget={null}
          />
        ) : isShufer || isRedat ? (
          <DriverPanel
            user={user}
            deployedTrackers={buses}
            trackerGPS={buses}
            groups={groups}
            setTargetBus={null}
            setDeleteTarget={null}
            setCallTarget={null}
            setCommandTracker={null}
          />
        ) : (
          <div style={{ padding: '40px', textAlign: 'center', color: '#e0e8f0' }}>
            <h1 style={{ fontSize: 28, marginBottom: 12, color: '#00e676' }}>🚖 Passenger Dashboard</h1>
            <p style={{ fontSize: 16, marginBottom: 8 }}>Welcome, {user.name || 'Passenger'}!</p>
            <p style={{ fontSize: 14, color: '#4a6a8a' }}>Track your taxi and pay per kilometer</p>
          </div>
        )}
      </div>

      {/* Toasts */}
      <div style={{ position: 'fixed', top: 60, right: 16, zIndex: 9999, display: 'flex', flexDirection: 'column', maxWidth: 360 }}>
        {toasts.map(t => <Toast key={t.id} toast={t} onDismiss={(id) => setToasts(p => p.filter(x => x.id !== id))} />)}
      </div>

      {/* Modals */}
      {showSystemControl && <SystemControlModal onClose={() => setShowSystemControl(false)} onStop={() => {}} onRestart={() => {}} isActive={systemActive} isSuperAdmin={isSuperAdmin} />}
    </div>
  );
}

export default (props) => (
  <ErrorBoundary>
    <App {...props} />
  </ErrorBoundary>
);
