/**
 * pages/PassengerMap.tsx
 * Full-page live map for passengers.
 * Shows all active buses and bus stops on a Leaflet map.
 * Sidebar panel shows selected bus detail when a marker is clicked.
 * Auto-refreshes live locations every 3 seconds.
 *
 * @module PassengerMap
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bus,
  Clock,
  MapPin,
  Navigation,
  RefreshCw,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Layout } from "../components/Layout";
import { MapWrapper } from "../components/MapWrapper";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { StatusBadge } from "../components/StatusBadge";
import { useBackendActor } from "../hooks/useBackendActor";
import {
  calculateEta,
  fetchBuses,
  fetchLiveLocations,
  fetchRoutes,
  getNearestBusStop,
} from "../services/busService";
import { BusStatus, UserRole } from "../types";
import type {
  Bus as BusType,
  EtaResult,
  LiveLocation,
  NearestStopResult,
  Route,
} from "../types";

// ─── Bus list item (sidebar) ──────────────────────────────────────────────────

interface BusListItemProps {
  bus: BusType;
  route?: Route;
  location?: LiveLocation;
  index: number;
  selected: boolean;
  onClick: () => void;
}

/**
 * BusListItem — compact sidebar row for a single active bus.
 * Highlights when selected.
 */
function BusListItem({
  bus,
  route,
  location,
  index,
  selected,
  onClick,
}: BusListItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "w-full text-left rounded-lg border px-3 py-2.5 transition-smooth",
        selected
          ? "border-primary/40 bg-primary/8 shadow-sm"
          : "border-border bg-background hover:bg-muted/40 hover:border-primary/20",
      ].join(" ")}
      data-ocid={`map.bus.item.${index + 1}`}
    >
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <Bus className="h-3.5 w-3.5 text-primary flex-shrink-0" />
          <span className="font-medium text-xs text-foreground truncate">
            {bus.license_plate}
          </span>
        </div>
        <StatusBadge status={bus.status} className="text-[10px]" />
      </div>
      {route && (
        <p className="text-xs text-muted-foreground truncate">
          Route {route.route_number} → {route.destination}
        </p>
      )}
      {location && (
        <p className="text-[10px] text-muted-foreground mt-0.5 flex items-center gap-1">
          <MapPin className="h-2.5 w-2.5 flex-shrink-0" />
          {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
        </p>
      )}
    </button>
  );
}

// ─── Bus detail panel ─────────────────────────────────────────────────────────

interface BusDetailPanelProps {
  bus: BusType;
  route?: Route;
  location?: LiveLocation;
  eta?: EtaResult | null;
  nearestStop?: NearestStopResult | null;
  onClose: () => void;
}

/**
 * BusDetailPanel — right-side panel showing detailed info for the selected bus.
 * Displays ETA to next stop, nearest stop name + distance.
 */
function BusDetailPanel({
  bus,
  route,
  location,
  eta,
  nearestStop,
  onClose,
}: BusDetailPanelProps) {
  const etaMinutes = eta
    ? Math.max(0, Math.round(Number(eta.eta_seconds) / 60))
    : null;

  return (
    <div
      className="flex flex-col h-full bg-card border-l border-border"
      data-ocid="map.bus_detail_panel"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Bus className="h-4 w-4 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="font-display font-semibold text-sm text-foreground truncate">
              {bus.license_plate}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {bus.model}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 flex-shrink-0"
          onClick={onClose}
          aria-label="Close panel"
          data-ocid="map.bus_detail_panel.close_button"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {/* Status */}
          <div className="flex items-center gap-2">
            <StatusBadge status={bus.status} />
          </div>

          {/* Route */}
          {route && (
            <div className="rounded-lg bg-muted/40 px-3 py-3 space-y-2">
              <p className="text-xs font-semibold text-foreground uppercase tracking-wide">
                Route
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Navigation className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                <span className="font-medium">{route.route_number}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ArrowRight className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">{route.destination}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3 flex-shrink-0" />
                <span>{route.stops.length} stops</span>
              </div>
            </div>
          )}

          {/* ETA */}
          <div className="rounded-lg bg-muted/40 px-3 py-3">
            <p className="text-xs font-semibold text-foreground uppercase tracking-wide mb-2">
              ETA to next stop
            </p>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-accent flex-shrink-0" />
              <span className="font-display text-xl font-bold text-foreground">
                {etaMinutes !== null ? `${etaMinutes} min` : "—"}
              </span>
            </div>
          </div>

          {/* Nearest stop */}
          {nearestStop && (
            <div className="rounded-lg bg-muted/40 px-3 py-3 space-y-1.5">
              <p className="text-xs font-semibold text-foreground uppercase tracking-wide">
                Nearest Stop
              </p>
              <p className="text-sm font-medium text-foreground">
                {nearestStop.stop.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {nearestStop.distance_metres < 1000
                  ? `${Math.round(nearestStop.distance_metres)} m away`
                  : `${(nearestStop.distance_metres / 1000).toFixed(1)} km away`}
              </p>
            </div>
          )}

          {/* Current location */}
          {location && (
            <div className="rounded-lg bg-muted/40 px-3 py-3 space-y-1.5">
              <p className="text-xs font-semibold text-foreground uppercase tracking-wide">
                Current Position
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
              </p>
            </div>
          )}

          {/* Full detail link */}
          <Button
            asChild
            size="sm"
            variant="outline"
            className="w-full gap-2"
            data-ocid="map.bus_detail_panel.view_detail_link"
          >
            <Link to="/passenger/bus/$busId" params={{ busId: bus.id }}>
              <Bus className="h-3.5 w-3.5" />
              Full Bus Detail
              <ArrowRight className="h-3.5 w-3.5 ml-auto" />
            </Link>
          </Button>
        </div>
      </ScrollArea>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

/**
 * PassengerMap — full-page live map view.
 *
 * Features:
 * - All active buses shown as markers on Leaflet map
 * - Route stops rendered as teal dots
 * - Click marker or sidebar item to open bus detail panel
 * - ETA and nearest stop calculated for selected bus
 * - Auto-refresh every 3 seconds via refetchInterval
 * - Manual refresh button in toolbar
 */
export default function PassengerMap() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const [selectedBusId, setSelectedBusId] = useState<string | null>(null);
  const [busEta, setBusEta] = useState<EtaResult | null>(null);
  const [nearestStop, setNearestStop] = useState<NearestStopResult | null>(
    null,
  );
  const [etaLoading, setEtaLoading] = useState(false);

  // ── Data queries ─────────────────────────────────────────────────────────

  const { data: buses = [] } = useQuery<BusType[]>({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor!),
    enabled: !!actor && !actorFetching,
    refetchInterval: 3000,
  });

  const { data: routes = [] } = useQuery<Route[]>({
    queryKey: ["routes"],
    queryFn: () => fetchRoutes(actor!),
    enabled: !!actor && !actorFetching,
  });

  const {
    data: liveLocations = [],
    refetch: refetchLocations,
    dataUpdatedAt,
  } = useQuery<LiveLocation[]>({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor!),
    enabled: !!actor && !actorFetching,
    refetchInterval: 3000,
  });

  // ── Derived / merged data ─────────────────────────────────────────────────

  const activeBuses = buses.filter((b) => b.status !== BusStatus.OffDuty);

  /** Map-ready buses — merged with live location and route */
  const mapBuses = activeBuses.map((b) => ({
    id: b.id,
    license_plate: b.license_plate,
    model: b.model,
    location: liveLocations.find((l) => l.bus_id === b.id),
    route: routes.find((r) => r.id === b.route_id),
  }));

  /** Collect all stops from all routes for the map */
  const allStops = routes.flatMap((r) =>
    r.stops.map((s) => ({
      id: s.id,
      name: s.name,
      lat: s.lat,
      lng: s.lng,
      route_id: r.id,
      order_in_route: s.order,
      created_at: BigInt(0),
    })),
  );

  const selectedBus = selectedBusId
    ? buses.find((b) => b.id === selectedBusId)
    : null;
  const selectedLocation = selectedBusId
    ? liveLocations.find((l) => l.bus_id === selectedBusId)
    : null;
  const selectedRoute = selectedBus
    ? routes.find((r) => r.id === selectedBus.route_id)
    : null;

  const lastUpdated = dataUpdatedAt
    ? new Date(dataUpdatedAt).toLocaleTimeString()
    : "—";

  // ── Load ETA + nearest stop when a bus is selected ────────────────────────
  useEffect(() => {
    if (!actor || !selectedBus || !selectedLocation || !selectedRoute) {
      setBusEta(null);
      setNearestStop(null);
      return;
    }

    const busId = selectedBus.id;
    const lat = selectedLocation.lat;
    const lng = selectedLocation.lng;
    const firstStop = selectedRoute.stops[0];

    async function loadEtaData() {
      if (!actor) return;
      setEtaLoading(true);
      try {
        const [etaResult, stopResult] = await Promise.allSettled([
          firstStop
            ? calculateEta(actor, busId, firstStop.id)
            : Promise.reject("no stop"),
          getNearestBusStop(actor, lat, lng),
        ]);
        if (etaResult.status === "fulfilled") setBusEta(etaResult.value);
        if (stopResult.status === "fulfilled") setNearestStop(stopResult.value);
      } finally {
        setEtaLoading(false);
      }
    }

    loadEtaData();
  }, [selectedBus, selectedLocation, selectedRoute, actor]);

  return (
    <ProtectedRoute requiredRole={UserRole.user}>
      <Layout title="Live Map">
        <div className="flex flex-col h-[calc(100vh-3.5rem)]">
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-3 border-b border-border bg-card px-4 py-2.5 flex-shrink-0">
            <div className="flex items-center gap-3">
              <h1 className="font-display font-semibold text-foreground">
                Live Map
              </h1>
              <Badge variant="secondary" className="text-xs gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                {activeBuses.length} active
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="hidden sm:inline">Updated {lastUpdated}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => refetchLocations()}
                aria-label="Refresh live positions"
                data-ocid="map.refresh_button"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* Main area: map + side panels */}
          <div className="flex flex-1 overflow-hidden">
            {/* Bus list sidebar (left) */}
            <div
              className="hidden lg:flex w-[240px] flex-shrink-0 flex-col border-r border-border bg-card"
              data-ocid="map.bus_list_panel"
            >
              <div className="sticky top-0 bg-card border-b border-border px-4 py-3">
                <p className="font-display text-sm font-semibold text-foreground">
                  Active Buses
                </p>
              </div>

              {activeBuses.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center gap-3 p-8 text-center"
                  data-ocid="map.empty_state"
                >
                  <Bus className="h-8 w-8 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">
                    No active buses
                  </p>
                </div>
              ) : (
                <ScrollArea className="flex-1">
                  <div className="p-2 space-y-1.5">
                    {activeBuses.map((bus, idx) => (
                      <BusListItem
                        key={bus.id}
                        bus={bus}
                        route={routes.find((r) => r.id === bus.route_id)}
                        location={liveLocations.find(
                          (l) => l.bus_id === bus.id,
                        )}
                        index={idx}
                        selected={selectedBusId === bus.id}
                        onClick={() =>
                          setSelectedBusId((prev) =>
                            prev === bus.id ? null : bus.id,
                          )
                        }
                      />
                    ))}
                  </div>
                </ScrollArea>
              )}
            </div>

            {/* Map */}
            <div className="flex-1 p-3 min-w-0">
              <MapWrapper
                buses={mapBuses}
                stops={allStops}
                height="100%"
                zoom={13}
              />
            </div>

            {/* Bus detail panel (right) — only when a bus is selected */}
            {selectedBus && (
              <div className="hidden lg:flex w-[280px] flex-shrink-0 flex-col">
                {etaLoading ? (
                  <div className="p-4 space-y-3">
                    <Skeleton className="h-12 w-full rounded-lg" />
                    <Skeleton className="h-20 w-full rounded-lg" />
                    <Skeleton className="h-16 w-full rounded-lg" />
                  </div>
                ) : (
                  <BusDetailPanel
                    bus={selectedBus}
                    route={selectedRoute ?? undefined}
                    location={selectedLocation ?? undefined}
                    eta={busEta}
                    nearestStop={nearestStop}
                    onClose={() => setSelectedBusId(null)}
                  />
                )}
              </div>
            )}
          </div>

          {/* Mobile bottom bar — selected bus summary */}
          {selectedBus && (
            <div
              className="lg:hidden border-t border-border bg-card px-4 py-3 flex items-center justify-between gap-3"
              data-ocid="map.selected_bus_mobile_bar"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Bus className="h-4 w-4 text-primary flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {selectedBus.license_plate}
                  </p>
                  <StatusBadge status={selectedBus.status} />
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Button size="sm" variant="outline" asChild>
                  <Link
                    to="/passenger/bus/$busId"
                    params={{ busId: selectedBus.id }}
                  >
                    Details
                  </Link>
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8"
                  onClick={() => setSelectedBusId(null)}
                  data-ocid="map.close_mobile_bar_button"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </Layout>
    </ProtectedRoute>
  );
}
