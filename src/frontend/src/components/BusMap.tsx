/**
 * components/BusMap.tsx
 * Leaflet-based map component for visualising live bus positions.
 * Renders OpenStreetMap tiles, bus markers, stop markers, and route polyline.
 * NOTE: Must be lazy-loaded via MapWrapper — Leaflet requires a browser DOM.
 */

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";
import type { BusStop, LiveLocation, Route } from "../types";

// ─── Fix Leaflet default icon paths (broken by bundlers) ─────────────────────
(L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl =
  undefined;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// ─── Custom bus marker icon (blue circle with bus emoji) ──────────────────────
function createBusIcon(busNumber?: string) {
  return L.divIcon({
    className: "",
    html: `
      <div style="
        width: 36px; height: 36px;
        background: oklch(0.38 0.16 240);
        border: 2.5px solid white;
        border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        box-shadow: 0 2px 8px rgba(56,120,240,0.45);
        font-size: 16px;
        cursor: pointer;
      " title="${busNumber ?? "Bus"}">🚌</div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  });
}

// ─── Custom stop marker (teal dot) ────────────────────────────────────────────
function createStopIcon() {
  return L.divIcon({
    className: "",
    html: `
      <div style="
        width: 14px; height: 14px;
        background: oklch(0.60 0.15 170);
        border: 2px solid white;
        border-radius: 50%;
        box-shadow: 0 1px 4px rgba(0,180,160,0.4);
      "></div>
    `,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    popupAnchor: [0, -10],
  });
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface BusWithLocation {
  id: string;
  license_plate: string;
  model: string;
  location?: LiveLocation;
  route?: Route;
}

interface BusMapProps {
  buses: BusWithLocation[];
  stops?: BusStop[];
  /** Map center coordinates — defaults to Kolkata */
  center?: [number, number];
  zoom?: number;
  height?: string;
}

/**
 * BusMap — Leaflet map with live bus positions.
 * Uses useEffect to imperatively manage the map lifecycle.
 * Markers update smoothly when location data changes.
 */
export function BusMap({
  buses,
  stops = [],
  center = [22.5726, 88.3639], // Kolkata default
  zoom = 13,
  height = "100%",
}: BusMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const stopMarkersRef = useRef<L.LayerGroup | null>(null);

  // ── Initialize map once ───────────────────────────────────────────────────
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center,
      zoom,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© <a href="https://osm.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    mapRef.current = map;
    stopMarkersRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [center, zoom]);

  // ── Update bus markers when locations change ──────────────────────────────
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const activeIds = new Set<string>();

    for (const bus of buses) {
      if (!bus.location) continue;
      const { lat, lng } = bus.location;
      activeIds.add(bus.id);

      const existing = markersRef.current.get(bus.id);
      if (existing) {
        // Smoothly move existing marker
        existing.setLatLng([lat, lng]);
      } else {
        // Create new marker
        const marker = L.marker([lat, lng], {
          icon: createBusIcon(bus.license_plate),
        });

        marker.bindPopup(`
          <div style="font-family: sans-serif; min-width: 160px;">
            <strong style="color: oklch(0.38 0.16 240)">🚌 ${bus.license_plate}</strong><br/>
            <span style="color: #666; font-size: 12px;">${bus.model}</span><br/>
            ${bus.route ? `<span style="font-size: 12px;">Route: ${bus.route.route_number} → ${bus.route.destination}</span><br/>` : ""}
            <span style="font-size: 11px; color: #888;">
              ${lat.toFixed(5)}, ${lng.toFixed(5)}
            </span>
          </div>
        `);

        marker.addTo(map);
        markersRef.current.set(bus.id, marker);
      }
    }

    // Remove markers for buses that no longer have locations
    for (const [id, marker] of markersRef.current) {
      if (!activeIds.has(id)) {
        marker.remove();
        markersRef.current.delete(id);
      }
    }
  }, [buses]);

  // ── Render stop markers ───────────────────────────────────────────────────
  useEffect(() => {
    const group = stopMarkersRef.current;
    if (!group) return;
    group.clearLayers();

    for (const stop of stops) {
      const marker = L.marker([stop.lat, stop.lng], {
        icon: createStopIcon(),
      });
      marker.bindPopup(`
        <div style="font-family: sans-serif;">
          <strong style="color: oklch(0.60 0.15 170)">🛑 ${stop.name}</strong><br/>
          <span style="font-size: 11px; color: #888;">Stop #${stop.order_in_route.toString()}</span>
        </div>
      `);
      marker.addTo(group);
    }
  }, [stops]);

  return (
    <div
      ref={containerRef}
      style={{ height }}
      className="w-full rounded-lg overflow-hidden"
      data-ocid="bus_map.canvas_target"
    />
  );
}
