/**
 * pages/BusDetail.tsx
 * Full detail view for a single bus, accessible at /passenger/bus/:busId.
 *
 * Layout (desktop):
 *   - Breadcrumb: Home > Search > <busId>
 *   - Left 50%: MapWrapper centered on this bus
 *   - Right 50%: Detail panel (bus info, route stops, ETA, nearest stop)
 *
 * Auto-refreshes live location + ETA every 3 seconds.
 *
 * @module BusDetail
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowRight,
  Bus,
  ChevronRight,
  Clock,
  Compass,
  Home,
  MapPin,
  Navigation,
  RefreshCw,
  Search,
  Users,
  Wrench,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ErrorCard } from "../components/ErrorCard";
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
import { UserRole } from "../types";
import type {
  Bus as BusType,
  EtaResult,
  LiveLocation,
  NearestStopResult,
  Route,
  RouteStop,
} from "../types";

// ─── Compass direction helper ─────────────────────────────────────────────────

/**
 * getCompassDirection — converts bearing degrees to 8-point compass label.
 * e.g. 45° → "NE", 180° → "S"
 */
function getCompassDirection(bearing: number): string {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round((((bearing % 360) + 360) % 360) / 45) % 8];
}

/**
 * haversineBearing — bearing (degrees) from point A to point B.
 */
function haversineBearing(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLng = toRad(lng2 - lng1);
  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const y = Math.sin(dLng) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(dLng);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

// ─── Stop list item ───────────────────────────────────────────────────────────

interface StopItemProps {
  stop: RouteStop;
  index: number;
  isFirst: boolean;
  isLast: boolean;
}

/** StopItem — a single stop row in the route stops list. */
function StopItem({ stop, index, isFirst, isLast }: StopItemProps) {
  return (
    <div className="flex gap-3" data-ocid={`bus_detail.stop.item.${index + 1}`}>
      {/* Timeline dot + line */}
      <div className="flex flex-col items-center gap-0 flex-shrink-0 w-5">
        <div
          className={[
            "h-2.5 w-2.5 rounded-full border-2 mt-1.5 flex-shrink-0",
            isFirst || isLast
              ? "border-primary bg-primary"
              : "border-accent bg-background",
          ].join(" ")}
        />
        {!isLast && <div className="w-0.5 flex-1 bg-border mt-0.5" />}
      </div>
      {/* Stop info */}
      <div className="pb-3 min-w-0">
        <p className="text-sm font-medium text-foreground leading-tight">
          {stop.name}
        </p>
        <p className="text-xs text-muted-foreground">
          {stop.lat.toFixed(4)}, {stop.lng.toFixed(4)}
        </p>
      </div>
    </div>
  );
}

// ─── Info row helper ──────────────────────────────────────────────────────────

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string | React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-2">
      <div className="flex items-center gap-2 text-sm text-muted-foreground min-w-0">
        <Icon className="h-3.5 w-3.5 flex-shrink-0" />
        <span>{label}</span>
      </div>
      <div className="text-sm font-medium text-foreground text-right max-w-[60%] truncate">
        {value}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

/**
 * BusDetail — full detail view for a single bus.
 *
 * Features:
 * - Breadcrumb navigation: Home > Search > BusID
 * - Two-column layout (map left, detail right) on desktop
 * - Bus metadata: ID, license plate, capacity, model, year
 * - Route information and full ordered stop list
 * - Current location coordinates
 * - Current status badge
 * - ETA to next stop in minutes
 * - Nearest stop name + distance + compass direction
 * - Auto-refresh every 3 seconds
 */
export default function BusDetail() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const params = useParams({ strict: false }) as { busId?: string };
  const busId = params.busId ?? "";

  const [eta, setEta] = useState<EtaResult | null>(null);
  const [nearestStop, setNearestStop] = useState<NearestStopResult | null>(
    null,
  );
  const [etaLoading, setEtaLoading] = useState(false);

  // ── Data queries ─────────────────────────────────────────────────────────

  const {
    data: buses = [],
    isLoading: busesLoading,
    error: busesError,
    refetch: refetchBuses,
  } = useQuery<BusType[]>({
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

  const { data: liveLocations = [], refetch: refetchLocations } = useQuery<
    LiveLocation[]
  >({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor!),
    enabled: !!actor && !actorFetching,
    refetchInterval: 3000,
  });

  // ── Derived values ────────────────────────────────────────────────────────

  const bus = buses.find((b) => b.id === busId);
  const route = bus ? routes.find((r) => r.id === bus.route_id) : undefined;
  const location = liveLocations.find((l) => l.bus_id === busId);

  /** Sorted stops for the route */
  const sortedStops = route
    ? [...route.stops].sort((a, b) => Number(a.order) - Number(b.order))
    : [];

  /** Single-bus array for MapWrapper */
  const mapBuses = bus
    ? [
        {
          id: bus.id,
          license_plate: bus.license_plate,
          model: bus.model,
          location,
          route,
        },
      ]
    : [];

  /** Map center: bus location or Kolkata default */
  const mapCenter: [number, number] = location
    ? [location.lat, location.lng]
    : [22.5726, 88.3639];

  // ── Load ETA + nearest stop when location is available ────────────────────

  useEffect(() => {
    if (!actor || !bus || !location || !route) {
      setEta(null);
      setNearestStop(null);
      return;
    }

    const busId = bus.id;
    const lat = location.lat;
    const lng = location.lng;
    const firstStop = route.stops[0];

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
        if (etaResult.status === "fulfilled") setEta(etaResult.value);
        if (stopResult.status === "fulfilled") setNearestStop(stopResult.value);
      } finally {
        setEtaLoading(false);
      }
    }

    loadEtaData();
  }, [bus, location, route, actor]);

  // ── Computed ETA display ──────────────────────────────────────────────────
  const etaMinutes = eta
    ? Math.max(0, Math.round(Number(eta.eta_seconds) / 60))
    : null;

  /** Compass direction from bus to nearest stop */
  const compassDir =
    location && nearestStop
      ? getCompassDirection(
          haversineBearing(
            location.lat,
            location.lng,
            nearestStop.stop.lat,
            nearestStop.stop.lng,
          ),
        )
      : null;

  // ── Loading / error states ────────────────────────────────────────────────

  if (busesLoading) {
    return (
      <ProtectedRoute requiredRole={UserRole.user}>
        <Layout title="Bus Detail">
          <div
            className="p-4 lg:p-6 space-y-4"
            data-ocid="bus_detail.loading_state"
          >
            <Skeleton className="h-7 w-64 rounded-md" />
            <div className="grid gap-4 lg:grid-cols-2">
              <Skeleton className="h-80 w-full rounded-xl" />
              <div className="space-y-3">
                <Skeleton className="h-40 w-full rounded-xl" />
                <Skeleton className="h-32 w-full rounded-xl" />
              </div>
            </div>
          </div>
        </Layout>
      </ProtectedRoute>
    );
  }

  if (busesError || !bus) {
    return (
      <ProtectedRoute requiredRole={UserRole.user}>
        <Layout title="Bus Detail">
          <div className="p-4 lg:p-6">
            <ErrorCard
              title={!bus ? "Bus not found" : "Failed to load bus"}
              message={
                !bus
                  ? `No bus with ID "${busId}" exists in the system.`
                  : "Could not load bus data. Please try again."
              }
              onRetry={refetchBuses}
            />
          </div>
        </Layout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute requiredRole={UserRole.user}>
      <Layout title={`Bus ${bus.license_plate}`}>
        <div className="p-4 lg:p-6 space-y-5">
          {/* ── Breadcrumb ────────────────────────────────────────────────── */}
          <nav
            className="flex items-center gap-1.5 text-sm text-muted-foreground"
            aria-label="Breadcrumb"
            data-ocid="bus_detail.breadcrumb"
          >
            <Link
              to="/passenger"
              className="flex items-center gap-1 hover:text-foreground transition-colors"
              data-ocid="bus_detail.breadcrumb.home_link"
            >
              <Home className="h-3.5 w-3.5" />
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              to="/passenger/search"
              className="flex items-center gap-1 hover:text-foreground transition-colors"
              data-ocid="bus_detail.breadcrumb.search_link"
            >
              <Search className="h-3.5 w-3.5" />
              Search
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">
              {bus.license_plate}
            </span>
          </nav>

          {/* ── Refresh controls ─────────────────────────────────────────── */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Bus className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="font-display text-xl font-bold text-foreground">
                  {bus.license_plate}
                </h1>
                <p className="text-xs text-muted-foreground">{bus.model}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={bus.status} />
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => {
                  refetchBuses();
                  refetchLocations();
                }}
                aria-label="Refresh bus data"
                data-ocid="bus_detail.refresh_button"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* ── Two-column layout ─────────────────────────────────────────── */}
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Left: Map */}
            <div
              className="rounded-xl border border-border bg-card p-3 shadow-sm"
              data-ocid="bus_detail.map_panel"
            >
              <div className="mb-2 flex items-center justify-between">
                <p className="font-display text-sm font-semibold text-foreground">
                  Live Position
                </p>
                {location ? (
                  <Badge variant="secondary" className="text-xs gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                    Live
                  </Badge>
                ) : (
                  <Badge
                    variant="outline"
                    className="text-xs text-muted-foreground"
                  >
                    No GPS
                  </Badge>
                )}
              </div>
              <div className="h-[340px] lg:h-[420px]">
                <MapWrapper
                  buses={mapBuses}
                  center={mapCenter}
                  zoom={15}
                  height="100%"
                />
              </div>
              {location && (
                <p className="mt-2 text-center text-xs text-muted-foreground font-mono">
                  {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
                </p>
              )}
            </div>

            {/* Right: Detail panel */}
            <div className="space-y-4" data-ocid="bus_detail.info_panel">
              {/* Bus metadata card */}
              <Card className="card-elevated">
                <CardHeader className="pb-3">
                  <CardTitle className="font-display text-sm text-foreground">
                    Bus Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="divide-y divide-border">
                    <InfoRow
                      icon={Bus}
                      label="Bus ID"
                      value={`${bus.id.slice(0, 12)}…`}
                    />
                    <InfoRow
                      icon={Navigation}
                      label="License Plate"
                      value={bus.license_plate}
                    />
                    <InfoRow icon={Wrench} label="Model" value={bus.model} />
                    <InfoRow
                      icon={Users}
                      label="Capacity"
                      value={`${bus.capacity.toString()} passengers`}
                    />
                    <InfoRow
                      icon={Clock}
                      label="Year"
                      value={bus.manufacture_year.toString()}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Route card */}
              {route ? (
                <Card className="card-elevated">
                  <CardHeader className="pb-3">
                    <CardTitle className="font-display text-sm text-foreground flex items-center justify-between">
                      <span>Route {route.route_number}</span>
                      <Badge
                        variant="secondary"
                        className="text-xs font-normal"
                      >
                        {route.stops.length} stops
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ArrowRight className="h-3.5 w-3.5 text-primary" />
                      <span className="font-medium text-foreground">
                        {route.destination}
                      </span>
                    </div>
                    <Separator />
                    {/* Stops timeline */}
                    <ScrollArea className="max-h-[220px] pr-2">
                      <div className="pr-1">
                        {sortedStops.map((stop, idx) => (
                          <StopItem
                            key={stop.id}
                            stop={stop}
                            index={idx}
                            isFirst={idx === 0}
                            isLast={idx === sortedStops.length - 1}
                          />
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              ) : (
                <Card className="card-elevated border-dashed">
                  <CardContent className="pt-4 pb-4 text-center text-sm text-muted-foreground">
                    No route assigned to this bus
                  </CardContent>
                </Card>
              )}

              {/* ETA + Nearest Stop card */}
              <Card className="card-elevated">
                <CardHeader className="pb-3">
                  <CardTitle className="font-display text-sm text-foreground">
                    Live Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  {etaLoading ? (
                    <div className="space-y-2">
                      <Skeleton className="h-10 w-full rounded-lg" />
                      <Skeleton className="h-14 w-full rounded-lg" />
                    </div>
                  ) : (
                    <>
                      {/* ETA */}
                      <div className="flex items-center justify-between rounded-lg bg-muted/40 px-4 py-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 text-accent" />
                          ETA to next stop
                        </div>
                        <span className="font-display text-xl font-bold text-foreground">
                          {etaMinutes !== null ? `${etaMinutes} min` : "—"}
                        </span>
                      </div>

                      {/* Nearest stop */}
                      {nearestStop ? (
                        <div className="rounded-lg bg-muted/40 px-4 py-3 space-y-1">
                          <p className="text-xs font-semibold text-foreground uppercase tracking-wide flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-accent" />
                            Nearest Stop
                          </p>
                          <p className="text-sm font-medium text-foreground">
                            {nearestStop.stop.name}
                          </p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span>
                              {nearestStop.distance_metres < 1000
                                ? `${Math.round(nearestStop.distance_metres)} m`
                                : `${(nearestStop.distance_metres / 1000).toFixed(1)} km`}
                            </span>
                            {compassDir && (
                              <span className="flex items-center gap-1">
                                <Compass className="h-3 w-3" />
                                {compassDir}
                              </span>
                            )}
                          </div>
                        </div>
                      ) : location ? (
                        <p className="text-sm text-muted-foreground text-center py-2">
                          Nearest stop data unavailable
                        </p>
                      ) : (
                        <p className="text-sm text-muted-foreground text-center py-2">
                          Bus location not broadcasting
                        </p>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </Layout>
    </ProtectedRoute>
  );
}
