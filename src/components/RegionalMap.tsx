import { useEffect, useRef, useState } from 'react';
import type { Map as LeafletMap } from 'leaflet';

const places = [
  { label: 'Taipei · public institutions', coordinates: [25.033, 121.5654] as [number, number] },
  { label: 'Hsinchu · technology research', coordinates: [24.8138, 120.9675] as [number, number] },
  { label: 'Shanghai · industrial research', coordinates: [31.2304, 121.4737] as [number, number] },
  { label: 'Tokyo · research institutions', coordinates: [35.6762, 139.6503] as [number, number] },
  { label: 'Seoul · research institutions', coordinates: [37.5665, 126.978] as [number, number] },
  { label: 'Manila · public institutions', coordinates: [14.5995, 120.9842] as [number, number] },
];

export default function RegionalMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletRef = useRef<LeafletMap | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    let map: LeafletMap | undefined;
    void Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')])
      .then(([leaflet]) => {
        if (!active || !mapRef.current) return;
        map = leaflet.map(mapRef.current, { scrollWheelZoom: false }).setView([27.5, 126], 4);
        leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 18,
        }).addTo(map);
        places.forEach((place) => {
          leaflet.circleMarker(place.coordinates, {
            radius: 6,
            color: '#fff',
            weight: 2,
            fillColor: '#2e6a8a',
            fillOpacity: 1,
          }).addTo(map!).bindPopup(place.label);
        });
        leafletRef.current = map;
        window.setTimeout(() => map?.invalidateSize(), 50);
      })
      .catch(() => {
        if (active) setError('Interactive map could not be loaded. The location list remains available below.');
      });
    return () => {
      active = false;
      map?.remove();
      leafletRef.current = null;
    };
  }, []);

  return (
    <div className="map-wrapper">
      <div ref={mapRef} className="regional-map" aria-label="Map of selected Indo-Pacific research locations" />
      <p aria-live="polite" className="map-note">{error || 'Selected civilian research and industrial locations · OpenStreetMap'}</p>
      <ul className="map-fallback">{places.map((place) => <li key={place.label}>{place.label}</li>)}</ul>
      <style>{`
        .regional-map { height: 390px; width: 100%; background: #e8eef0; border: 1px solid #d8e0e5; }
        .map-note { color: #647384; font-size: .78rem; margin: 7px 0; }
        .map-fallback { display: flex; gap: 8px 18px; flex-wrap: wrap; padding-left: 18px; color: #536472; font-size: .78rem; }
        @media (max-width: 640px) { .regional-map { height: 300px; } }
      `}</style>
    </div>
  );
}
