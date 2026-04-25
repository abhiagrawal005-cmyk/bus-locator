/**
 * components/MapWrapper.tsx
 * Lazy-loads the BusMap component with a Suspense fallback.
 * Leaflet cannot run in SSR (requires browser DOM), so we defer loading.
 */

import { Suspense, lazy } from "react";
import type { BusStop, LiveLocation, Route } from "../types";
import { LoadingSpinner } from "./LoadingSpinner";

// Lazy import — keeps Leaflet out of the initial JS bundle
const BusMap = lazy(() =>
  import("./BusMap").then((m) => ({ default: m.BusMap })),
);

interface BusWithLocation {
  id: string;
  license_plate: string;
  model: string;
  location?: LiveLocation;
  route?: Route;
}

interface MapWrapperProps {
  buses: BusWithLocation[];
  stops?: BusStop[];
  center?: [number, number];
  zoom?: number;
  height?: string;
}

/**
 * MapWrapper — safe entry point for the Leaflet map.
 * Shows a spinner while the map bundle loads.
 */
export function MapWrapper(props: MapWrapperProps) {
  return (
    <Suspense
      fallback={
        <div
          className="flex h-full min-h-[300px] w-full items-center justify-center rounded-lg bg-muted/30"
          data-ocid="map.loading_state"
        >
          <LoadingSpinner label="Loading map…" size="md" />
        </div>
      }
    >
      <BusMap {...props} />
    </Suspense>
  );
}
