import React, { useState } from 'react';

const LoginModal = ({ onLogin }) => {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', phone: '', password: '', confirmPassword: '' });
  const [role, setRole] = useState('route_admin');

  const roles = [
    { value: 'super_admin', label: 'Super Admin', desc: 'System-wide control (Government)' },
    { value: 'route_admin', label: 'Route Admin', desc: 'Controls specific routes' },
    { value: 'shufer', label: 'Shufer (Driver)', desc: 'Operates the taxi' },
    { value: 'redat', label: 'Redat (Conductor)', desc: 'Fare collection' },
    { value: 'passenger', label: 'Passenger', desc: 'Regular rider' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'register') {
      if (!form.name || !form.phone || !form.password) {
        alert('Please fill all required fields');
        return;
      }
      if (form.password !== form.confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      onLogin({ ...form, role, firstLogin: true });
    } else {
      if (!form.phone || !form.password) {
        alert('Please fill phone and password');
        return;
      }
      onLogin({ name: 'User', phone: form.phone, role: 'route_admin', firstLogin: false });
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: '9999',
      background: 'linear-gradient(180deg, #020510 0%, #030a18 50%, #020810 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
    }}>
      <style>{`
        .login-glow { animation: pulse-glow 4s ease-in-out infinite; }
        @keyframes pulse-glow { 0%,100%{ box-shadow: 0 0 20px rgba(29,140,248,0.3); } 50%{ box-shadow: 0 0 40px rgba(0,230,118,0.4); } }
        .login-input { background: rgba(255,255,255,0.05); border: 1px solid rgba(29,140,248,0.2); color: #fff; padding: '12px'; border-radius: 6px; outline: none; transition: all 0.2s; }
        .login-input:focus { border-color: #00e676; background: rgba(255,255,255,0.08); }
        .login-btn { background: linear-gradient(135deg, #00e676 0%, #00c853 100%); color: #000; border: none; padding: '14px 24px'; border-radius: 8px; font-weight: 700; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; }
        .login-btn:hover { transform: translateY(-2px); box-shadow: 0 0 20px rgba(0,230,118,0.4); }
        .login-btn:active { transform: translateY(0); }
        .role-card { background: rgba(255,255,255,0.05); border: 2px solid rgba(29,140,248,0.2); border-radius: 8px; padding: '12px'; cursor: pointer; transition: all 0.2s; }
        .role-card:hover { border-color: #00e676; background: rgba(0,230,118,0.1); }
        .role-card.selected { border-color: #00e676; background: rgba(0,230,118,0.2); }
        .login-header { text-align: center; margin-bottom: 24px; }
        .login-title { font-size: 28px; font-weight: 800; color: #fff; margin: 0; letter-spacing: 0.02em; background: linear-gradient(90deg, #00e676, #00c853); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .login-subtitle { color: #4a6a8a; font-size: 14px; margin-top: 8px; }
      `}</style>

      <div style={{ width: '400', padding: '32px', borderRadius: '16', background: 'rgba(6,13,26,0.9)', border: '1px solid rgba(29,140,248,0.2)', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
        {/* Background glow */}
        <div className="login-glow" style={{ position: 'absolute', inset: -40, zIndex: '0', opacity: 0.1, pointerEvents: 'none', background: 'conic-gradient(from 0deg, #00e676, #009B3A, #FCDD09, #DD2E27, #00e676)' }} />

        <div className="login-header" style={{ position: 'relative', zIndex: '1' }}>
          <h1 className="login-title">🚖 AATA TAXI</h1>
          <p className="login-subtitle">Fleet Management System • Addis Ababa</p>
          <p style={{ color: '#7a9bbf', fontSize: '12', marginTop: '4' }}>
            {mode === 'register' ? 'Create your account' : 'Welcome back'}
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ position: 'relative', zIndex: '1' }}>
          {mode === 'register' && (
            <>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', color: '#e0e8f0', fontSize: '12', marginBottom: '6', fontWeight: 600 }}>Full Name</label>
                <input className="login-input" type="text" placeholder="Enter full name" 
                  value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              </div>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', color: '#e0e8f0', fontSize: '12', marginBottom: '6', fontWeight: 600 }}>Role</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {roles.map(r => (
                    <div key={r.value} className={`role-card ${role === r.value ? 'selected' : ''}`} 
                         onClick={() => setRole(r.value)}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 600, color: '#fff' }}>{r.label}</span>
                        <span style={{ color: role === r.value ? '#00e676' : '#00e676', fontSize: '10' }}>
                          {role === r.value ? '✓ Selected' : r.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', color: '#e0e8f0', fontSize: '12', marginBottom: '6', fontWeight: 600 }}>Phone Number</label>
            <input className="login-input" type="tel" placeholder="+251 9xx xxx xxx" 
              value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
          </div>
          <div style={{ marginBottom: '20' }}>
            <label style={{ display: 'block', color: '#e0e8f0', fontSize: '12', marginBottom: '6', fontWeight: 600 }}>Password</label>
            <input className="login-input" type="password" placeholder="••••••••" 
              value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          </div>
          {mode === 'register' && (
            <div style={{ marginBottom: '20' }}>
              <label style={{ display: 'block', color: '#e0e8f0', fontSize: '12', marginBottom: '6', fontWeight: 600 }}>Confirm Password</label>
              <input className="login-input" type="password" placeholder="••••••••" 
                value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})} required />
            </div>
          )}
          <button type="submit" className="login-btn" style={{ width: '100%' }}>
            {mode === 'register' ? 'Register Account' : 'Sign In'}
          </button>
          <button type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')} 
            style={{ width: '100%', marginTop: '12', background: 'transparent', color: '#00e676', border: '1px solid #00e676', padding: '12px', borderRadius: '8'px, cursor: 'pointer', fontWeight: 600 }}
          >
            {mode === 'login' ? 'Create New Account' : 'Already have an account? Sign in'}
          </button>
        </form>

        <div style={{ position: 'absolute', bottom: 16, right: 16, zIndex: '1', fontSize: '10', color: '#4a6a8a' }}>
          AATA Transport Agency • Government System
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
