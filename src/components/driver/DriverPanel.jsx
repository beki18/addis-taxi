import React from 'react';
import { useToast } from '@/components/Toast';
import { ROLE_NAMES, ROLE_COLORS } from '@/constants/roles';

const DriverPanel = ({ user, deployedTrackers, trackerGPS, groups, setTargetBus, setDeleteTarget, setCallTarget, setCommandTracker }) => {
  const { addToast } = useToast();

  return (
    <div style={{ padding: '16px', fontFamily: 'var(--font-ui)' }}>
      <h2 style={{ color: '#1d8cf8', marginBottom: '16px' }}>
        🚖 Shufer Dashboard - {user?.name || 'Driver'}
      </h2>

      {/* Status Overview */}
      <div style={{ background: 'rgba(2,5,16,0.5)', padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>
        <p style={{ margin: '8px 0' }}>
          <strong>Route:</strong> {user?.assignedRoutes?.[0] || 'No route assigned'}
        </p>
        <p style={{ margin: '8px 0' }}>
          <strong>Status:</strong> {deployedTrackers?.[user?.trackerId]?.status || 'Available'}
        </p>
        <p style={{ margin: '8px 0' }}>
          <strong>Current Fare:</strong> {trackerGPS?.[user?.trackerId]?.fare || 0} ETB
        </p>
      </div>

      {/* GPS Location Display */}
      <div>
        <p style={{ margin: '8px 0' }}>
          <strong>Current Location:</strong> 
          {trackerGPS?.[user?.trackerId] 
            ? `${trackerGPS[user.trackerId].latitude}, ${trackerGPS[user.trackerId].longitude}`
            : 'No GPS signal'}
        </p>
        <button 
          onClick={() => setTargetBus(user?.trackerId)}
          style={{
            marginTop: '8px', padding: '8px 16px', background: '#3b82f6',
            color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'
          }}
        >
          Request Admin Check
        </button>
      </div>

      {/* Payment Collection - Redat Interface */}
      {user?.role === 'redat' && (
        <div style={{ marginTop: '16px', padding: '16px', background: 'rgba(245,158,11,0.1)', borderRadius: '8px' }}>
          <h3 style={{ color: '#f59e0b', marginBottom: '12px' }}>💰 Fare Collection</h3>
          <p style={{ margin: '8px 0' }}>
            Distance Traveled: <span id="distance-display">0</span> km
          </p>
          <p style={{ margin: '8px 0' }}>
            Current Fare: <span id="fare-display">0</span> ETB
          </p>
          <button
            onClick={() => setDeleteTarget(user?.trackerId)}
            style={{
              marginTop: '8px', padding: '8px 16px', background: '#dc2626',
              color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer'
            }}
          >
            End Trip
          </button>
        </div>
      )}

      {/* Emergency Protocol */}
      <div style={{ marginTop: '24px', padding: '12px', background: 'rgba(239,68,68,0.1)', borderRadius: '8px', border: '1px solid #f87171' }}>
        <h3 style={{ color: '#ef4444', marginBottom: '8px' }}'>⚠ Emergency</h3>
        <p style={{ margin: '4px 0' }}>Press and hold for 3 seconds to trigger emergency alert</p>
        <button
          onClick={() => setCommandTracker(user?.trackerId)}
          style={{
            width: '100%', padding: '8px', background: '#dc2626',
            color: 'white', border: 'none', borderRadius: '4px', marginTop: '8px'
          }}
        >
          🚨 EMERGENCY ALERT
        </button>
      </div>
    </div>
  );
};

export default DriverPanel;
