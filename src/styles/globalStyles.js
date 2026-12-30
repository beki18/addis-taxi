export const customStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

  :root {
    --font-ui: 'Inter', sans-serif;
    --font-display: 'Inter', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
    --primary: #00e676;
    --secondary: #1d8cf8;
    --accent: #f59e0b;
    --danger: #f5222d;
    --bg-dark: #020510;
    --bg-gradient: linear-gradient(180deg, #020510 0%, #030a18 50%, #020810 100%);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: var(--font-ui);
    background: var(--bg-gradient);
    color: #e0e8f0;
    overflow: hidden;
  }

  /* Animations */
  @keyframes conn-pulse {
    0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(0,230,118,0.7); }
    50% { opacity: 0.7; box-shadow: 0 0 0 8px rgba(0,230,118,0); }
  }

  @keyframes blink-critical {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  @keyframes breathe {
    0%, 100% { transform: scale(1); opacity: 0.5; }
    50% { transform: scale(1.2); opacity: 1; }
  }

  @keyframes scan-sweep {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); }
  ::-webkit-scrollbar-thumb { background: rgba(29,140,248,0.3); border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(29,140,248,0.5); }

  /* Grid background */
  .grid-bg-animated {
    background-size: 40px 40px;
    background-image:
      linear-gradient(to right, rgba(29,140,248,0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(29,140,248,0.03) 1px, transparent 1px);
    animation: gridMove 20s linear infinite;
  }

  @keyframes gridMove {
    from { background-position: 0 0; }
    to { background-position: 40px 40px; }
  }

  /* Pulse glow */
  @keyframes pulseGlow {
    0%, 100% { transform: scale(1); opacity: 0.5; }
    50% { transform: scale(1.1); opacity: 0.8; }
  }

  /* Status colors */
  .status-on-route { color: #1d8cf8; }
  .status-on-break { color: #00e676; }
  .status-extended { color: #f5a623; }
  .status-late { color: #f5222d; }
  .status-critical { color: #f5222d; }
  .status-no-signal { color: #3d5a7a; }

  /* Toast animations */
  @keyframes toastSlideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }

  /* Button styles */
  .btn-primary {
    background: linear-gradient(135deg, #00e676 0%, #00c853 100%);
    color: #000;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 20px rgba(0,230,118,0.4);
  }

  .btn-danger {
    background: linear-gradient(135deg, #f5222d 0%, #b91c1c 100%);
    color: #fff;
    border: none;
    padding: 10px 20px;
    border-radius: 8px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-danger:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 20px rgba(245,34,45,0.4);
  }

  .btn-secondary {
    background: rgba(29,140,248,0.1);
    border: 1px solid rgba(29,140,248,0.3);
    color: #00e676;
    padding: 10px 20px;
    border-radius: 8px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-secondary:hover {
    background: rgba(29,140,248,0.2);
  }

  /* Card styles */
  .card {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(29,140,248,0.2);
    border-radius: 12px;
    padding: 16px;
    backdrop-filter: blur(10px);
  }

  .card-header {
    font-size: 13px;
    font-weight: 700;
    color: #4a6a8a;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 12px;
    border-bottom: 1px solid rgba(29,140,248,0.1);
    padding-bottom: 8px;
  }

  /* Input styles */
  .input-field {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(29,140,248,0.2);
    color: #fff;
    padding: 10px 14px;
    border-radius: 6px;
    outline: none;
    width: 100%;
    transition: all 0.2s;
  }
  .input-field:focus {
    border-color: #00e676;
    background: rgba(255,255,255,0.08);
  }

  /* Label styles */
  .form-label {
    display: block;
    color: #e0e8f0;
    fontSize: 12px;
    marginBottom: 6px;
    fontWeight: 600;
    letterSpacing: 0.02em;
  }

  /* Badge styles */
  .badge {
    display: inline-flex;
    align-items: center;
    padding: 4px 10px;
    borderRadius: 20px;
    fontSize: 10px;
    fontWeight: 700;
    textTransform: uppercase;
    letterSpacing: 0.05em;
  }
  .badge-success { background: rgba(0,230,118,0.2); color: #00e676; border: 1px solid rgba(0,230,118,0.3); }
  .badge-warning { background: rgba(245,166,35,0.2); color: #fbbf24; border: 1px solid rgba(245,166,35,0.3); }
  .badge-danger { background: rgba(245,34,45,0.2); color: #f87171; border: 1px solid rgba(245,34,45,0.3); }
  .badge-info { background: rgba(29,140,248,0.2); color: #1d8cf8; border: 1px solid rgba(29,140,248,0.3); }

  /* Ethiopian flag colors accent */
  .flag-ribbon {
    height: 4px;
    background: linear-gradient(90deg, #009B3A 0%, #009B3A 33%, #FCDD09 33%, #FCDD09 66%, #DD2E27 66%, #DD2E27 100%);
  }
`;
