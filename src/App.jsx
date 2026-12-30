import React, { useState, useEffect, useRef, useMemo } from 'react';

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
import { ROLE_NAMES, ROLE_COLORS } from './constants/roles';

// Components
import ErrorBoundary from './ErrorBoundary';
import LoginModal from './components/login/LoginModal';
import LoadingState from './components/LoadingState';
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import DriverPanel from './components/driver/DriverPanel';
import RouteAdminDashboard from './components/route/RouteAdminDashboard';
import Toast from './components/Toast';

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
  const [loading, setLoading] = useState(true);
  const [time, setTime] = useState(getLiveTime());
  const [date, setDate] = useState(getLiveDate());

  // ── Mobile Detection ──
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [mobileView, setMobileView] = useState('dashboard');
  useEffect(() => {
    const handleResize = () => { setIsMobile(window.innerWidth <= 768); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ── UI State ──
  const [activeTab, setActiveTab] = useState('DASHBOARD');
  const [searchQuery, setSearchQuery] = useState('');
  const [showRegister, setShowRegister] = useState(false);
  const [showChangePw, setShowChangePw] = useState(false);
  const [showResetGroup, setShowResetGroup] = useState(false);
  const [showStationPicker, setShowStationPicker] = useState(false);
  const [stationPickerMode, setStationPickerMode] = useState('existing');
  const [stationPickerGroup, setStationPickerGroup] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [callTarget, setCallTarget] = useState(null);
  const [commandTarget, setCommandTarget] = useState(null);
  const [targetBus, setTargetBus] = useState(null);
  const [crashError, setCrashError] = useState('');

  // ── System Control State ──
  const [systemActive, setSystemActive] = useState(true);
  const [showSystemControl, setShowSystemControl] = useState(false);

  // ── Role & Route Information ──
  const isSuperAdmin = user?.role === 'super_admin';
  const isRouteAdmin = user?.role === 'route_admin';
  const isShufer = user?.role === 'shufer';
  const isRedat = user?.role === 'redat';
  const isPassenger = user?.role === 'passenger';
  const userAssignedRoutes = user?.assignedRoutes || [];

  // ── Route State ──
  const [trackedRoute, setTrackedRoute] = useState('all');
  const [now, setNow] = useState(Date.now());

  // ── GPS Tracker State ──
  const [deployedTrackers, setDeployedTrackers] = useState({});
  const [trackerGPS, setTrackerGPS] = useState({});
  const [newTrackerId, setNewTrackerId] = useState('');
  const [newPlate, setNewPlate] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [trackerEntryTimes, setTrackerEntryTimes] = useState({});

  // Auto-fill phone from bus node when tracker ID changes
  const [autoFilled, setAutoFilled] = useState(false);
  const [phoneLoading, setPhoneLoading] = useState(false);
  useEffect(() => {
    if (!newTrackerId || newTrackerId.trim() === '') return;
    const trackerId = newTrackerId.trim();
    setNewPlate(trackerId);
    setAutoFilled(false);
    setPhoneLoading(true);
    const fetchPhone = async () => {
      try {
        const snap = await get(ref(db, `/${trackerId}/phone`));
        const phone = snap.val();
        if (phone && String(phone).trim()) {
          setNewPhone(String(phone).trim());
          setAutoFilled(true);
        } else {
          setAutoFilled(false);
        }
      } catch (e) { /* silent */ }
      setPhoneLoading(false);
    };
    fetchPhone();
  }, [newTrackerId]);

  // ── Uptime State ──
  const [uptime, setUptime] = useState(0);
  const mountTime = useRef(Date.now());

  // ── Clock ──
  useEffect(() => {
    const iv = setInterval(() => { setTime(getLiveTime()); setDate(getLiveDate()); }, 1000);
    return () => clearInterval(iv);
  }, []);

  // ── Uptime Counter ──
  useEffect(() => {
    const iv = setInterval(() => {
      setUptime(Math.floor((Date.now() - mountTime.current) / 1000));
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  // ── Live minutes counter ──
  useEffect(() => { const iv = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(iv); }, []);

  // ── System Stop / Restart Handlers ──
  const handleStopSystem = async (clearDeployments = false) => {
    const targetRoutes = isSuperAdmin ? Object.keys(groups) : userAssignedRoutes;
    for (const gid of targetRoutes) {
      try {
        await update(ref(db, `groups/${gid}`), {
          systemStopped: true,
          stoppedBy: user?.name || user?.phone,
          stoppedAt: Date.now()
        });
      } catch (e) { console.warn('Stop route error:', e); }
    }
    if (isSuperAdmin) { setSystemActive(false); }
    addToast('System', `Routes stopped by ${user?.name || 'admin'}`, 2);
    if (clearDeployments && isSuperAdmin) {
      try {
        await remove(ref(db, 'trackers'));
        for (const gid of Object.keys(groups)) {
          await set(ref(db, `groups/${gid}/buses`), {});
        }
        setDeployedTrackers({});
        setTrackerGPS({});
        setTrackerEntryTimes({});
        setBuses({});
      } catch (e) { console.warn('Clear deployments error:', e); }
    }
  };

  const handleRestartSystem = async () => {
    const targetRoutes = isSuperAdmin ? Object.keys(groups) : userAssignedRoutes;
    for (const gid of targetRoutes) {
      try {
        await update(ref(db, `groups/${gid}`), {
          systemStopped: false,
          stoppedBy: null,
          stoppedAt: null
        });
      } catch (e) { console.warn('Restart route error:', e); }
    }
    if (isSuperAdmin) {
      setSystemActive(true);
      setGroups({});
      setBuses({});
      setEmployees({});
      setDeployedTrackers({});
      setTrackerGPS({});
      setTrackerEntryTimes({});
      mountTime.current = Date.now();
      setUptime(0);
    }
    addToast('System', `Routes restarted by ${user?.name || 'admin'}`, 0);
  };

  // ── Firebase Listeners ──
  useEffect(() => {
    if (!user || !systemActive) return;
    const unsubGroups = onValue(ref(db, 'groups'), snap => {
      try { setGroups(snap.val() || {}); } catch (e) { setCrashError('Groups load: ' + e.message); }
    });
    const unsubBuses = onValue(ref(db, 'groups'), snap => {
      try {
        const g = snap.val() || {};
        const all = {};
        Object.entries(g).forEach(([gid, group]) => {
          const busList = group.buses || {};
          Object.entries(busList).forEach(([plate, busData]) => {
            all[plate] = { ...busData, _groupId: gid, plate };
          });
        });
        setBuses(all);
      } catch (e) { setCrashError('Buses load: ' + e.message); }
    });
    const unsubEmployees = onValue(ref(db, 'employees'), snap => {
      try { setEmployees(snap.val() || {}); } catch (e) { setCrashError('Employees load: ' + e.message); }
    });
    const unsubTrackers = onValue(ref(db, 'trackers'), snap => {
      try { setDeployedTrackers(snap.val() || {}); } catch (e) { setCrashError('Trackers load: ' + e.message); }
    });
    setLoading(false);
    return () => { unsubGroups(); unsubBuses(); unsubEmployees(); unsubTrackers(); };
  }, [user, systemActive]);

  // ── GPS Polling ──
  useEffect(() => {
    if (!user || !systemActive) return;
    const pollGPS = async () => {
      try {
        const snap = await get(ref(db, '/'));
        const root = snap.val() || {};
        const gps = {};
        Object.keys(root).forEach(key => {
          if (/^bus\d+$/i.test(key) && root[key]) {
            const busNode = root[key];
            if (busNode.latitude && busNode.longitude) {
              gps[key] = { latitude: String(busNode.latitude), longitude: String(busNode.longitude) };
            }
          }
        });
        setTrackerGPS(gps);
      } catch (e) { console.warn('GPS poll error:', e); }
    };
    pollGPS();
    const iv = setInterval(pollGPS, 5000);
    return () => clearInterval(iv);
  }, [user, systemActive]);

  // ── Toast helper ──
  const addToast = (plate, message, severity = 0) => {
    const id = Date.now() + Math.random();
    setToasts(p => [...p, { id, plate, message, severity }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 6000);
  };

  // ── Handlers ──
  const handleLogin = (emp) => {
    setUser(emp);
    if (emp.firstLogin) setShowChangePw(true);
  };
  const handleLogout = () => setUser(null);

  const handleRegister = async ({ name, phone, password, role, assignedRoutes }) => {
    try {
      const snap = await get(ref(db, 'employees'));
      const existing = snap.val() || {};
      if (Object.values(existing).some(e => e.phone === phone)) { addToast('Error', 'Phone already registered', 3); return; }
      const newRef = push(ref(db, 'employees'));
      await set(newRef, { name, phone, password, role, assignedRoutes: assignedRoutes || [], firstLogin: true, createdAt: Date.now() });
      addToast('Success', `${name} registered as ${role} (${(assignedRoutes || []).length} routes)`, 0);
    } catch (e) { addToast('Error', e.message, 3); }
  };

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
  if (loading) return <LoadingState />;

  // ── MOBILE LAYOUT ──
  if (isMobile) {
    return (
      <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-ui)', overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg, #020510 0%, #030a18 50%, #020810 100%)' }}>
        <style>{customStyles}</style>

        {/* Mobile Flag Ribbon */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, zIndex: '100', background: 'linear-gradient(90deg, #009B3A 0%, #009B3A 33%, #FCDD09 33%, #FCDD09 66%, #DD2E27 66%, #DD2E27 100%)' }} />

        {/* Mobile Header */}
        <div style={{
          position: 'relative', zIndex: '10', padding: '10px 14px 8px',
          background: 'linear-gradient(180deg, rgba(6,13,26,0.95), rgba(6,13,26,0.8))',
          borderBottom: '1px solid rgba(29,140,248,0.1)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: '16' }}>🛡</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '13', fontWeight: 800, color: '#e0e8f0', letterSpacing: '0.04em' }}>AATA TRACKER</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '8', color: '#4a6a8a' }}>{isSuperAdmin ? 'SUPER ADMIN' : isRouteAdmin ? 'ROUTE ADMIN' : isShufer ? 'SHUFER' : isRedat ? 'REDATE' : isPassenger ? 'PASSENGER' : 'USER'} • {time}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: '8', height: 8, borderRadius: '50%', background: systemActive ? '#00e676' : '#f5222d', boxShadow: `0 0 8px ${systemActive ? '#00e67666' : '#f5222d66'}`, animation: systemActive ? 'conn-pulse 1.5s infinite' : 'none' }} />
          </div>
        </div>

        <EmergencyBanner isMobile={true} />

        {/* Mobile View Content */}
        <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {mobileView === 'dashboard' && (
            <MobileDashboard user={user} allBuses={allBuses} deployedTrackers={deployedTrackers} lateBuses={lateBuses} criticalBuses={criticalBuses} groups={groups} visibleGroups={visibleGroups} isSuperAdmin={isSuperAdmin} userAssignedRoutes={userAssignedRoutes} setActiveView={setMobileView} setTargetBus={setTargetBus} />
          )}
          {mobileView === 'map' && (
            <MapView fullMap={true} setFullMap={() => {}} mapMode={mapMode} setMapMode={setMapMode} tileUrl={tileUrl} visibleGroups={visibleGroups} filteredBuses={filteredBuses} deployedTrackers={deployedTrackers} trackerGPS={trackerGPS} targetBus={targetBus} groups={groups} criticalBuses={criticalBuses} />
          )}
          {mobileView === 'fleet' && (
            <MobileFleet allBuses={allBuses} filteredBuses={allBuses} groups={groups} deployedTrackers={deployedTrackers} trackerGPS={trackerGPS} now={now} isSuperAdmin={isSuperAdmin} userAssignedRoutes={userAssignedRoutes} setTargetBus={setTargetBus} setDeleteTarget={setDeleteTarget} setCallTarget={setCallTarget} setCommandTarget={setCommandTarget} handleTrackerUndeploy={handleTrackerUndeploy} />
          )}
          {mobileView === 'deploy' && (
            <MobileDeploy newTrackerId={newTrackerId} setNewTrackerId={setNewTrackerId} newPlate={newPlate} setNewPlate={setNewPlate} newPhone={newPhone} setNewPhone={setNewPhone} gpsHasSignal={gpsHasSignal} autoFilled={autoFilled} phoneLoading={phoneLoading} handleTrackerDeploy={handleTrackerDeploy} visibleGroups={visibleGroups} trackedRoute={trackedRoute} setTrackedRoute={setTrackedRoute} isSuperAdmin={isSuperAdmin} userAssignedRoutes={userAssignedRoutes} />
          )}
          {mobileView === 'more' && (
            <MobileMore user={user} isSuperAdmin={isSuperAdmin} groups={groups} systemActive={systemActive} setShowChangePw={setShowChangePw} setShowResetGroup={setShowResetGroup} setShowStationPicker={setShowStationPicker} setStationPickerMode={setStationPickerMode} setStationPickerGroup={setStationPickerGroup} setShowRegister={setShowRegister} setShowSystemControl={setShowSystemControl} handleLogout={handleLogout} handleRestartSystem={handleRestartSystem} userAssignedRoutes={userAssignedRoutes} />
          )}
        </div>

        <MobileBottomNav activeView={mobileView} setActiveView={setMobileView} criticalCount={criticalBuses.length} />

        {/* Mobile Toasts */}
        <div style={{ position: 'fixed', top: 50, left: 8, right: 8, zIndex: '9999', display: 'flex', flexDirection: 'column', maxWidth: 'calc(100vw - 16px)' }}>
          {toasts.map(t => <Toast key={t.id} toast={t} onDismiss={(id) => setToasts(p => p.filter(x => x.id !== id))} />)}
        </div>

        {/* Modals */}
        {showRegister && <RegisterEmployeeModal onClose={() => setShowRegister(false)} onRegister={handleRegister} groups={groups} employees={employees} />}
        {showChangePw && <ChangePasswordModal onClose={() => setShowChangePw(false)} onChange={handleChangePassword} forced={user?.firstLogin} />}
        {showResetGroup && <ResetGroupModal onClose={() => setShowResetGroup(false)} onReset={handleResetGroup} groups={groups} employees={employees} currentUser={user} />}
        {showStationPicker && <StationPickerModal onClose={() => setShowStationPicker(false)} onSave={handleSaveStations} mode={stationPickerMode} initialData={stationPickerMode === 'existing' ? (() => { const g = groups[stationPickerGroup]; return g ? { s1: g.station_lat ? { lat: g.station_lat, lng: g.station_lng } : null, s2: g.station2_lat ? { lat: g.station2_lat, lng: g.station2_lng } : null, radius: g.radius || 200, routeName: g.routeName, s1Polygon: g.station1_polygon || [], s2Polygon: g.station2_polygon || [] } : {}; })() : null} mapMode={mapMode} />}
        {deleteTarget && <DeleteConfirmModal bus={deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDeleteBus} />}
        {callTarget && <CallDriverModal bus={callTarget} onClose={() => setCallTarget(null)} />}
        {commandTarget && <CommandModal bus={commandTarget} onClose={() => setCommandTarget(null)} userName={user?.name} />}
        {showSystemControl && <SystemControlModal onClose={() => setShowSystemControl(false)} onStop={handleStopSystem} onRestart={handleRestartSystem} isActive={systemActive} isSuperAdmin={isSuperAdmin} />}
      </div>
    );
  }

  // ── DESKTOP LAYOUT ──
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'var(--font-ui)', overflow: 'hidden', position: 'relative', background: 'linear-gradient(180deg, #020510 0%, #030a18 50%, #020810 100%)' }}>
      <style>{customStyles}</style>

      {/* Ethiopian Flag Ribbon */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 5, zIndex: '100', background: 'linear-gradient(90deg, #009B3A 0%, #009B3A 33%, #FCDD09 33%, #FCDD09 66%, #DD2E27 66%, #DD2E27 100%)', boxShadow: '0 2px 25px rgba(252,221,9,0.3)' }} />

      {/* Header */}
      <div style={{ position: 'relative', zIndex: '10', padding: '10px 14px 8px', background: 'linear-gradient(180deg, rgba(6,13,26,0.95), rgba(6,13,26,0.8))', borderBottom: '1px solid rgba(29,140,248,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '16' }}>🛡</span>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '13', fontWeight: 800, color: '#e0e8f0', letterSpacing: '0.04em' }}>AATA TRACKER</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '8', color: '#4a6a8a' }}>{isSuperAdmin ? 'SUPER ADMIN' : isRouteAdmin ? 'ROUTE ADMIN' : isShufer ? 'SHUFER' : isRedat ? 'REDATE' : isPassenger ? 'PASSENGER' : 'USER'} • {time}</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* Role-based view rendering */}
        {isSuperAdmin && (
          <RouteAdminDashboard 
            user={user} 
            groups={groups} 
            deployedTrackers={deployedTrackers} 
            trackerGPS={trackerGPS} 
            routeAdmins={routeAdmins} 
            setActiveView={setActiveTab} 
            setTargetBus={setTargetBus} 
            setDeleteTarget={setDeleteTarget} 
            setCallTarget={setCallTarget} 
            setCommandTarget={setCommandTarget} 
          />
        )}
        {isRouteAdmin && (
          <RouteAdminDashboard 
            user={user} 
            groups={groups} 
            deployedTrackers={deployedTrackers} 
            trackerGPS={trackerGPS} 
            routeAdmins={routeAdmins} 
            setActiveView={setActiveTab} 
            setTargetBus={setTargetBus} 
            setDeleteTarget={setDeleteTarget} 
            setCallTarget={setCallTarget} 
            setCommandTarget={setCommandTarget} 
          />
        )}
        {isShufer && (
          <DriverPanel 
            user={user} 
            deployedTrackers={deployedTrackers} 
            trackerGPS={trackerGPS} 
            groups={groups} 
            setTargetBus={setTargetBus} 
            setDeleteTarget={setDeleteTarget} 
            setCallTarget={setCallTarget} 
            setCommandTracker={setCommandTarget} 
          />
        )}
        {isRedat && (
          <DriverPanel 
            user={user} 
            deployedTrackers={deployedTrackers} 
            trackerGPS={trackerGPS} 
            groups={groups} 
            setTargetBus={setTargetBus} 
            setDeleteTarget={setDeleteTarget} 
            setCallTarget={setCallTarget} 
            setCommandTracker={setCommandTarget} 
          />
        )}
        {isPassenger && (
          <div style={{ padding: '24px', textAlign: 'center', color: '#e0e8f0' }}>
            <h2>Passenger Dashboard</h2>
            <p>Track your taxi and pay per kilometer</p>
          </div>
        )}
      </div>

      {/* Toasts */}
      <div style={{ position: 'fixed', top: 60, right: 16, zIndex: '9999', display: 'flex', flexDirection: 'column', maxWidth: 360 }}>
        {toasts.map(t => <Toast key={t.id} toast={t} onDismiss={(id) => setToasts(p => p.filter(x => x.id !== id))} />)}
      </div>

      {/* Modals */}
      {showRegister && <RegisterEmployeeModal onClose={() => setShowRegister(false)} onRegister={handleRegister} groups={groups} employees={employees} />}
      {showChangePw && <ChangePasswordModal onClose={() => setShowChangePw(false)} onChange={handleChangePassword} forced={user?.firstLogin} />}
      {showResetGroup && <ResetGroupModal onClose={() => setShowResetGroup(false)} onReset={handleResetGroup} groups={groups} employees={employees} currentUser={user} />}
      {showStationPicker && <StationPickerModal onClose={() => setShowStationPicker(false)} onSave={handleSaveStations} mode={stationPickerMode} initialData={stationPickerMode === 'existing' ? (() => { const g = groups[stationPickerGroup]; return g ? { s1: g.station_lat ? { lat: g.station_lat, lng: g.station_lng } : null, s2: g.station2_lat ? { lat: g.station2_lat, lng: g.station2_lng } : null, radius: g.radius || 200, routeName: g.routeName, s1Polygon: g.station1_polygon || [], s2Polygon: g.station2_polygon || [] } : {}; })() : null} mapMode={mapMode} />}
      {deleteTarget && <DeleteConfirmModal bus={deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDeleteBus} />}
      {callTarget && <CallDriverModal bus={callTarget} onClose={() => setCallTarget(null)} />}
      {commandTarget && <CommandModal bus={commandTarget} onClose={() => setCommandTarget(null)} userName={user?.name} />}
      {showSystemControl && <SystemControlModal onClose={() => setShowSystemControl(false)} onStop={handleStopSystem} onRestart={handleRestartSystem} isActive={systemActive} isSuperAdmin={isSuperAdmin} />}
    </div>
  );
}

export default (props) => (
  <ErrorBoundary>
    <App {...props} />
  </ErrorBoundary>
);
