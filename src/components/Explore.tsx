import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface MapPinItem {
  id: string;
  name: string;
  type: 'hq' | 'property' | 'landmark';
  description: string;
  stats?: string;
  lat: number;
  lng: number;
}

const MAP_PINS: MapPinItem[] = [
  {
    id: 'hq',
    name: 'Krrish Estate Headquarters',
    type: 'hq',
    description: 'Level 42, Burj Daman, DIFC Corporate District. Our primary office managing sovereign wealth and private portfolios.',
    stats: 'Primary Wealth Desk',
    lat: 25.2132,
    lng: 55.2818,
  },
  {
    id: 'prop-1',
    name: 'The Royal Atlantis Penthouse',
    type: 'property',
    description: 'Sky-high ultra-luxury signature penthouse with a private infinity pool and panoramic gulf views.',
    stats: 'Est. 8.2% Rental Yield',
    lat: 25.1380,
    lng: 55.1272,
  },
  {
    id: 'prop-2',
    name: 'Marina Vista Mansion',
    type: 'property',
    description: 'Hyper-exclusive beachfront villa with custom marble finishings and private superyacht mooring.',
    stats: 'Est. 9.1% ROI Appreciation',
    lat: 25.0937,
    lng: 55.1482,
  },
  {
    id: 'prop-3',
    name: 'DIFC Signature Suite',
    type: 'property',
    description: 'Premium executive residence overlooking the Financial District, tailored for corporate leaders.',
    stats: 'Est. 7.5% Dividend Yield',
    lat: 25.2115,
    lng: 55.2805,
  },
  {
    id: 'landmark-1',
    name: 'Burj Khalifa Core Zone',
    type: 'landmark',
    description: 'The epicenter of Dubai business and tourism. Surrounding parcels command premium capital valuation.',
    stats: 'Global Command Sector',
    lat: 25.1972,
    lng: 55.2744,
  },
  {
    id: 'landmark-2',
    name: 'Palm Jumeirah Marina',
    type: 'landmark',
    description: 'Elite maritime club holding some of the highest real estate square-foot valuations in the world.',
    stats: 'Superyacht Anchorage',
    lat: 25.1120,
    lng: 55.1350,
  }
];

export default function Explore() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize Leaflet map
    const map = L.map(mapContainerRef.current, {
      center: [25.165, 55.21],
      zoom: 12,
      zoomControl: true,
      scrollWheelZoom: false // prevents accidental scroll zooming
    });

    mapInstanceRef.current = map;

    // Premium dark/clean map style from CartoDB (Voyager)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    // Dynamic div icons matching our color theme
    const hqIcon = L.divIcon({
      className: 'custom-leaflet-icon-hq',
      html: `<div class="w-8 h-8 rounded-full bg-[#845400] border-2 border-white flex items-center justify-center shadow-lg text-white animate-bounce"><span class="font-sans font-bold text-xs">K</span></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });

    const propertyIcon = L.divIcon({
      className: 'custom-leaflet-icon-prop',
      html: `<div class="w-7 h-7 rounded-full bg-[#e39720] border-2 border-white flex items-center justify-center shadow-lg text-white"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    const landmarkIcon = L.divIcon({
      className: 'custom-leaflet-icon-landmark',
      html: `<div class="w-7 h-7 rounded-full bg-sky-600 border-2 border-white flex items-center justify-center shadow-lg text-white"><svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });

    // Populate markers
    MAP_PINS.forEach((pin) => {
      let icon = propertyIcon;
      if (pin.type === 'hq') icon = hqIcon;
      if (pin.type === 'landmark') icon = landmarkIcon;

      const marker = L.marker([pin.lat, pin.lng], { icon }).addTo(map);

      const popupContent = `
        <div style="font-family: 'New York', 'Manrope', sans-serif; color: #131b2e; padding: 4px; max-width: 220px; line-height: 1.4;">
          <span style="font-size: 8px; font-weight: bold; letter-spacing: 0.12em; text-transform: uppercase; color: #e39720; display: block; margin-bottom: 2px;">
            ${pin.type === 'hq' ? 'Headquarters' : pin.type === 'property' ? 'Investment Property' : 'Landmark Sector'}
          </span>
          <h3 style="margin: 0 0 4px 0; font-size: 13px; font-weight: 800; color: #131b2e;">${pin.name}</h3>
          <p style="margin: 0 0 6px 0; font-size: 11px; color: #524435;">${pin.description}</p>
          ${pin.stats ? `<div style="font-size: 11px; font-weight: bold; color: #845400;">${pin.stats}</div>` : ''}
        </div>
      `;

      marker.bindPopup(popupContent);
    });

    // Cleanup on unmount
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <section className="relative w-full h-[600px] md:h-[700px] border-b border-outline-variant/30" id="explore">
      {/* Map Target Node */}
      <div ref={mapContainerRef} className="w-full h-full z-10" />
    </section>
  );
}
