import { isInGeofence } from './geo';

export const getStatus = (group, bus) => {
  try {
    if (!group || typeof group !== 'object' || !bus || typeof bus !== 'object') {
      return { label:'ON ROUTE', hex:'#1d8cf8', blink:false, severity:0, bg:'rgba(29,140,248,0.08)', border:'rgba(29,140,248,0.3)', text:'#1d8cf8' };
    }
    if (!bus.lat || !group.station_lat) return { label:'ON ROUTE', hex:'#1d8cf8', blink:false, severity:0, bg:'rgba(29,140,248,0.08)', border:'rgba(29,140,248,0.3)', text:'#1d8cf8' };
    const atStation1 = isInGeofence(bus.lat, bus.lng, group, 's1');
    const atStation2 = group.station2_lat ? isInGeofence(bus.lat, bus.lng, group, 's2') : false;
    const atStation = atStation1 || atStation2;
    if (atStation) {
      const mins = (Date.now() - (bus.entryTime || Date.now())) / 60000;
      if (mins > 30) return { label:'CRITICAL', hex:'#f5222d', blink:true, severity:4, bg:'rgba(245,34,45,0.12)', border:'rgba(245,34,45,0.5)', text:'#f87171', minutes:Math.floor(mins) };
      if (mins > 15) return { label:'LATE', hex:'#f5222d', blink:true, severity:3, bg:'rgba(245,34,45,0.08)', border:'rgba(245,34,45,0.4)', text:'#f87171', minutes:Math.floor(mins) };
      if (mins > 8) return { label:'EXTENDED', hex:'#f5a623', blink:false, severity:2, bg:'rgba(245,166,35,0.08)', border:'rgba(245,166,35,0.35)', text:'#fbbf24', minutes:Math.floor(mins) };
      return { label:'ON BREAK', hex:'#00e676', blink:false, severity:1, bg:'rgba(0,230,118,0.06)', border:'rgba(0,230,118,0.3)', text:'#4ade80', minutes:Math.floor(mins) };
    }
    return { label:'ON ROUTE', hex:'#1d8cf8', blink:false, severity:0, bg:'rgba(29,140,248,0.08)', border:'rgba(29,140,248,0.3)', text:'#1d8cf8' };
  } catch(e) {
    console.error('getStatus error:', e);
    return { label:'ON ROUTE', hex:'#1d8cf8', blink:false, severity:0, bg:'rgba(29,140,248,0.08)', border:'rgba(29,140,248,0.3)', text:'#1d8cf8' };
  }
};

export const getFareStatus = (fare) => {
  if (fare === 0) return { label:'IDLE', hex:'#6b7280' };
  if (fare > 0 && fare < 50) return { label:'ACTIVE', hex:'#10b981' };
  if (fare >= 50) return { label:'BUSY', hex:'#f59e0b' };
  return { label:'UNKNOWN', hex:'#6b7280' };
};
