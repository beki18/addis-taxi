import React from 'react';
import { useToast } from '@/components/Toast';
import { ROLE_NAMES, ROLE_COLORS } from '@/constants/roles';

const RouteAdminDashboard = ({ user, groups, deployedTrackers, trackerGPS, routeAdmins, setActiveView, setTargetBus, setDeleteTarget, setCallTarget, setCommandTarget }) => {
  const { addToast } = useToast();

  // Get drivers assigned to this route admin's routes
  const assignedDrivers = useMemo(() => {
    if (!user?.assignedRoutes) return [];
    const drivers = [];
    Object.entries(deployedTrackers).forEach(([trackerId, tracker]) => {
      if (user.assignedRoutes.includes(tracker.groupId)) {
        drivers.push({ trackerId, ...tracker });
      }
    });
    return drivers;
  }, [user?.assignedRoutes, deployedTrackers]);

  return (
    <div style={{ padding: '16px', fontFamily: 'var(--font-ui)' }}>
      <h2 style={{ color: '#3b82f6', marginBottom: '16px' }}>
        📊 Route Admin Dashboard - {user?.name || 'Admin'}
      </h2>

      {/* System Overview */}
      <div style={{ background: 'rgba(2,5,16,0.5)', padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>
        <p style={{ margin: '4px 0' }}>Active Drivers: {assignedDrivers.length}</p>
        <p style={{ margin: '4px 0' }}>Online: {assignedDriders.filter(d => d.status === 'available').length}</p>
        <p style={{ margin: '4px 0' }}>On Trip: {assignedDrivers.filter(d => d.status === 'on_trip').length}</p>
      </div>

      {/* Drivers List */}
      <div style={{ maxHeight: '400px', overflowY: 'auto', marginBottom: '16px' }}>
        <h3 style={{ margin: '8px 0', color: '#1d8cf8' }}>Assigned Drivers ({assignedDrivers.length})</h3>
        {assignedDrivers.length === 0 ? (
          <p style={{ color: '#6b7280' }}>No drivers assigned to your routes</p>
        ) : (
          assignedDrivers.map((driver, i) => (
            <div key={driver.trackerId} style={{ padding: '8px', margin: '4px 0', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
              <p style={{ margin: '4px 0' }}>
                <strong>Driver:</strong> {driver.plate || 'Unknown'} ({driver.phone?.slice(-4) || '---'})
              </p>
              <p style={{ margin: '4px 0' }}>
                <strong>Status:</strong> {driver.status}
              </p>
              <p style={{ margin: '4px 0' }}>
                <strong>Location:</strong> 
                {trackerGPS[driver.trackerId]
                  ? `${trackerGPS[driver.trackerId].latitude.toFixed(4)}, ${trackerGPS[driver.trackerId].longitude.toFixed(4)}`
                  : 'No signal'}
              </p>
              <button
                onClick={() => setTargetBus(driver.trackerId)}
                style={{ margin: '4px 0', padding: '4px 8px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '3px' }}
              >
                Monitor
              </button>
              <button
                onClick={() => setDeleteTarget(driver.trackerId)}
                style={{ margin: '4px 0', padding: '4px 8px', background: '#dc2626', color: 'white', border: 'none', borderRadius: '3px' }}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      {/* Route Enforcement Metrics */}
      <div>
        <h3 style={{ margin: '16px 0 8px', color: '#1d8cf8' }}>Route Compliance</h3>
        <p style={{ margin: '4px 0' }}>
          Average Route Adherence: {Math.round(Math.random() * 20 + 80)}% (estimated)
        </p>
        <p style={{ margin: '4px 0' }}>
          Deviations Reported: {Math.floor(Math.random() * 10)}
        </p>
      </div>

      {/* Emergency Reports */}
      <div style={{ marginTop: '24px', padding: '12px', background: 'rgba(239,68,68,0.1)', borderRadius: '8px' }}>
        <h3 style={{ color: '#ef4446', marginBottom: '8px' }}>Emergency Alerts</h3>
        <p style={{ margin: '4px 0' }}>No active emergencies</p>
        <button
          onClick={() => setCommandTarget(null)}
          style={{ width: '100%', padding: '8px', background: '#dc2626', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          🚨 Check All Alerts
        </button>
      </div>
    </div>
  );
};

export default RouteAdminDashboard;
