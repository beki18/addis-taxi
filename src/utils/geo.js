export function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000; // Earth radius in meters
  const toRad = d => d * Math.PI / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function isInRect(lat, lng, centerLat, centerLng, radius) {
  if (!lat || !lng || !centerLat || !centerLng || !radius) return false;
  const dlat = (radius / 111320);
  const dlng = (radius / (111320 * Math.cos(centerLat * Math.PI / 180)));
  return lat >= (centerLat - dlat) && lat <= (centerLat + dlat) &&
         lng >= (centerLng - dlng) && lng <= (centerLng + dlng);
}

export function getRectBounds(lat, lng, radius) {
  const dlat = radius / 111320;
  const dlng = radius / (111320 * Math.cos(lat * Math.PI / 180));
  return [[lat - dlat, lng - dlng], [lat + dlat, lng + dlng]];
}

export function isInPolygon(lat, lng, polygon) {
  if (!polygon || polygon.length < 3 || !lat || !lng) return false;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0], yi = polygon[i][1];
    const xj = polygon[j][0], yj = polygon[j][1];
    const intersect = ((yi > lng) !== (yj > lng)) &&
      (lat < (xj - xi) * (lng - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

export function isInGeofence(lat, lng, group, stationKey) {
  if (!lat || !lng || !group) return false;
  const polyKey = stationKey === 's2' ? 'station2_polygon' : 'station1_polygon';
  const poly = group[polyKey];
  if (poly && poly.length >= 3) return isInPolygon(lat, lng, poly);
  const cLat = stationKey === 's2' ? group.station2_lat : group.station_lat;
  const cLng = stationKey === 's2' ? group.station2_lng : group.station_lng;
  const r = group.radius || 200;
  return isInRect(lat, lng, cLat, cLng, r);
}

export function getGeofenceBounds(group, stationKey) {
  const polyKey = stationKey === 's2' ? 'station2_polygon' : 'station1_polygon';
  const poly = group?.[polyKey];
  if (poly && poly.length >= 3) return poly;
  const cLat = stationKey === 's2' ? group?.station2_lat : group?.station_lat;
  const cLng = stationKey === 's2' ? group?.station2_lng : group?.station_lng;
  const r = group?.radius || 200;
  return getRectBounds(cLat, cLng, r);
}

export function getPolygonCenter(polygon) {
  if (!polygon || polygon.length === 0) return null;
  let lat = 0, lng = 0;
  polygon.forEach(p => { lat += p[0]; lng += p[1]; });
  return { lat: lat / polygon.length, lng: lng / polygon.length };
}

export function calculateFare(distanceKm, fareRatePerKm) {
  return Math.round(distanceKm * fareRatePerKm * 100) / 100;
}

export function generateQRCode(data) {
  return `QR_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function validateQRCode(qrCode) {
  return qrCode && qrCode.startsWith('QR_');
}
