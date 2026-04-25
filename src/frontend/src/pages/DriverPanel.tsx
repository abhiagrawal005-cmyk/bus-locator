/**
 * pages/DriverPanel.tsx
 * Driver's main dashboard — shows assigned bus info card, live location,
 * a status selector with instant feedback, map with bus position, and
 * a GPS simulation trigger for demo/viva purposes.
 *
 * @module DriverPanel
 */

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bus,
  Clock,
  Cpu,
  Gauge,
  MapPin,
  Navigation,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { ErrorCard } from "../components/ErrorCard";
import { Layout } from "../components/Layout";
import { MapWrapper } from "../components/MapWrapper";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { StatusBadge } from "../components/StatusBadge";
import { toastError, toastSuccess } from "../hooks/use-toast";
import { useBackendActor } from "../hooks/useBackendActor";
import {
  fetchBuses,
  fetchLiveLocations,
  simulateGpsUpdates,
  updateBusStatus,
} from "../services/busService";
import { BusStatus } from "../types";
import type { Bus as BusType, LiveLocation } from "../types";

// ─── Status options for the dropdown ─────────────────────────────────────────

/** Human-readable labels for each BusStatus enum value */
const STATUS_OPTIONS: { value: BusStatus; label: string }[] = [
  { value: BusStatus.OnTime, label: "On Time" },
  { value: BusStatus.Delayed, label: "Delayed" },
  { value: BusStatus.ArrivingSoon, label: "Arriving Soon" },
  { value: BusStatus.OffDuty, label: "Off Duty" },
];

// ─── Helper ───────────────────────────────────────────────────────────────────

/**
 * formatRelativeTime — converts a BigInt nanosecond timestamp to a
 * human-readable relative string (e.g. "3 min ago").
 * @param ts - Nanosecond timestamp as bigint
 */
function formatRelativeTime(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  const diff = Date.now() - ms;
  if (diff < 60_000) return "Just now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} min ago`;
  return new Date(ms).toLocaleTimeString();
}

// ─── Main Page ────────────────────────────────────────────────────────────────

/**
 * DriverPanel — main driver dashboard page.
 *
 * - Loads all buses and live locations on mount via React Query.
 * - Live locations auto-refresh every 3 seconds.
 * - "My bus" is the first non-OffDuty bus (demo assumption).
 * - Status selector calls updateBusStatus immediately with toast feedback.
 * - "Simulate GPS" button triggers backend simulation and invalidates cache.
 */
export default function DriverPanel() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();

  /** Optimistic local copy of current bus (updated after status change) */
  const [localBus, setLocalBus] = useState<BusType | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [simulating, setSimulating] = useState(false);

  // ── Data queries ─────────────────────────────────────────────────────────

  const {
    data: buses = [],
    isLoading: busesLoading,
    error: busesError,
  } = useQuery<BusType[]>({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor!),
    enabled: !!actor && !actorFetching,
  });

  const { data: liveLocations = [] } = useQuery<LiveLocation[]>({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor!),
    enabled: !!actor && !actorFetching,
    /** Auto-refresh every 3 s so the map stays current */
    refetchInterval: 3000,
  });

  // ── Derived data ──────────────────────────────────────────────────────────

  /** Use the first active bus as "my bus"; fall back to first bus overall */
  const activeBus =
    buses.find((b) => b.status !== BusStatus.OffDuty) ?? buses[0];

  /**
   * Display the optimistically-updated local copy when available,
   * otherwise fall back to the query result.
   */
  const myBus: BusType | undefined = localBus ?? activeBus;

  /** Live location record for the current bus */
  const myLocation = myBus
    ? liveLocations.find((l) => l.bus_id === myBus.id)
    : undefined;

  /** Map bus array shape that MapWrapper expects */
  const mapBuses = myBus
    ? [
        {
          id: myBus.id,
          license_plate: myBus.license_plate,
          model: myBus.model,
          location: myLocation,
        },
      ]
    : [];

  /** Default map center: Delhi coords if no live location available */
  const mapCenter: [number, number] = myLocation
    ? [myLocation.lat, myLocation.lng]
    : [28.6139, 77.209];

  // ── Handlers ──────────────────────────────────────────────────────────────

  /**
   * handleStatusChange — updates bus status on the canister immediately.
   * Applies an optimistic update so the UI responds before the round-trip.
   * @param rawValue - String emitted by Select (BusStatus enum key)
   */
  const handleStatusChange = async (rawValue: string) => {
    if (!actor || !myBus) return;
    const newStatus = rawValue as BusStatus;
    setUpdatingStatus(true);

    // Optimistic update: show new status immediately
    setLocalBus({ ...myBus, status: newStatus });

    try {
      const updated = await updateBusStatus(actor, myBus.id, newStatus);
      setLocalBus(updated);
      // Invalidate so other views (admin dashboard) see the new status
      queryClient.invalidateQueries({ queryKey: ["buses"] });
      const label =
        STATUS_OPTIONS.find((o) => o.value === newStatus)?.label ?? newStatus;
      toastSuccess("Status updated", `Bus is now "${label}"`);
    } catch (e) {
      // Revert optimistic update on error
      setLocalBus(null);
      toastError("Failed to update status", String(e));
    } finally {
      setUpdatingStatus(false);
    }
  };

  /**
   * handleSimulate — triggers backend GPS simulation and refreshes locations.
   * Shows the number of location updates applied in the success toast.
   */
  const handleSimulate = async () => {
    if (!actor) return;
    setSimulating(true);
    try {
      const count = await simulateGpsUpdates(actor);
      queryClient.invalidateQueries({ queryKey: ["liveLocations"] });
      toastSuccess(
        "GPS simulation complete",
        `${count} location update${count !== 1n ? "s" : ""} applied`,
      );
    } catch (e) {
      toastError("GPS simulation failed", String(e));
    } finally {
      setSimulating(false);
    }
  };

  // ── Render ────────────────────────────────────────────────────────────────

  const isLoading = busesLoading || (!actor && actorFetching);

  return (
    <ProtectedRoute>
      <Layout title="Driver Panel">
        <div
          className="mx-auto max-w-5xl space-y-6 p-4 lg:p-6"
          data-ocid="driver.page"
        >
          {/* ── Page header ──────────────────────────────────────────────── */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Driver Panel
              </h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Manage your bus status and broadcast your position
              </p>
            </div>

            {/* Simulate GPS button — useful for viva demo */}
            <Button
              variant="outline"
              size="sm"
              className="gap-2 border-accent/40 text-accent hover:bg-accent/10 transition-smooth"
              onClick={handleSimulate}
              disabled={simulating || !actor}
              data-ocid="driver.simulate_gps_button"
            >
              <Cpu className={`h-4 w-4 ${simulating ? "animate-pulse" : ""}`} />
              {simulating ? "Simulating…" : "Simulate GPS"}
            </Button>
          </div>

          {/* ── Error state ──────────────────────────────────────────────── */}
          {busesError && !isLoading && (
            <ErrorCard
              title="Could not load bus data"
              message={
                busesError instanceof Error
                  ? busesError.message
                  : "Unknown error"
              }
              data-ocid="driver.error_state"
            />
          )}

          {/* ── Loading skeleton ─────────────────────────────────────────── */}
          {isLoading && (
            <div
              className="grid gap-4 lg:grid-cols-[1fr_320px]"
              data-ocid="driver.loading_state"
            >
              <Skeleton className="h-[420px] rounded-xl" />
              <div className="space-y-3">
                <Skeleton className="h-44 rounded-xl" />
                <Skeleton className="h-32 rounded-xl" />
                <Skeleton className="h-10 rounded-xl" />
              </div>
            </div>
          )}

          {/* ── Main content ─────────────────────────────────────────────── */}
          {!isLoading && !busesError && myBus && (
            <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
              {/* Map — left / full-width on mobile */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
                data-ocid="driver.map_card"
              >
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <Navigation className="h-4 w-4 text-primary" />
                  <h2 className="font-display text-sm font-semibold text-foreground">
                    Live Position
                  </h2>
                </div>
                <div className="h-[360px]">
                  <MapWrapper
                    buses={mapBuses}
                    center={mapCenter}
                    zoom={14}
                    height="100%"
                  />
                </div>
              </motion.div>

              {/* Right column: bus info + status + location */}
              <div className="space-y-3">
                {/* Bus info card */}
                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 }}
                >
                  <Card
                    className="card-elevated"
                    data-ocid="driver.bus_info_card"
                  >
                    <CardContent className="space-y-3 pb-4 pt-4">
                      {/* Bus icon + plate + model */}
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                          <Bus className="h-5 w-5 text-primary" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-display font-bold text-foreground truncate">
                            {myBus.license_plate}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {myBus.model}
                          </p>
                        </div>
                      </div>

                      {/* Status row */}
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                          Status
                        </span>
                        <StatusBadge status={myBus.status} />
                      </div>

                      {/* Capacity */}
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Capacity</span>
                        <span className="font-medium text-foreground">
                          {myBus.capacity.toString()} seats
                        </span>
                      </div>

                      {/* Route */}
                      {myBus.route_id && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Route</span>
                          <span className="font-mono text-xs text-foreground">
                            {myBus.route_id.slice(0, 8)}…
                          </span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Status selector card */}
                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.13 }}
                >
                  <Card
                    className="card-elevated"
                    data-ocid="driver.status_selector_card"
                  >
                    <CardHeader className="pb-2 pt-4">
                      <CardTitle className="flex items-center gap-2 font-display text-sm">
                        <Gauge className="h-4 w-4 text-primary" />
                        Update Status
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pb-4 space-y-2">
                      <p className="text-xs text-muted-foreground">
                        Changes are instantly visible to passengers.
                      </p>

                      {/* Status dropdown */}
                      <Select
                        value={myBus.status}
                        onValueChange={handleStatusChange}
                        disabled={updatingStatus}
                      >
                        <SelectTrigger
                          data-ocid="driver.status_select"
                          className="w-full text-sm"
                        >
                          <SelectValue placeholder="Select status…" />
                        </SelectTrigger>
                        <SelectContent>
                          {STATUS_OPTIONS.map((opt) => (
                            <SelectItem
                              key={opt.value}
                              value={opt.value}
                              data-ocid={`driver.status_option.${opt.value}`}
                            >
                              {opt.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      {/* Optimistic update indicator */}
                      {updatingStatus && (
                        <p
                          className="text-xs text-muted-foreground animate-pulse"
                          data-ocid="driver.status_update.loading_state"
                        >
                          Saving…
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Current location card */}
                <motion.div
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.18 }}
                >
                  <Card
                    className="card-elevated"
                    data-ocid="driver.location_card"
                  >
                    <CardContent className="space-y-3 pb-4 pt-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-accent" />
                        <p className="font-display text-sm font-semibold text-foreground">
                          Current Location
                        </p>
                      </div>

                      {myLocation ? (
                        <>
                          {/* Coordinate display */}
                          <div className="rounded-lg bg-muted/40 p-2.5 font-mono text-xs space-y-1">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">
                                Latitude
                              </span>
                              <span>{myLocation.lat.toFixed(6)}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">
                                Longitude
                              </span>
                              <span>{myLocation.lng.toFixed(6)}</span>
                            </div>
                            {myLocation.accuracy !== undefined && (
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                  Accuracy
                                </span>
                                <span>±{myLocation.accuracy.toFixed(1)} m</span>
                              </div>
                            )}
                          </div>

                          {/* Last updated timestamp */}
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3 flex-shrink-0" />
                            Updated:{" "}
                            <span className="font-medium text-foreground">
                              {formatRelativeTime(myLocation.updated_at)}
                            </span>
                          </div>
                        </>
                      ) : (
                        <p
                          className="text-xs text-muted-foreground"
                          data-ocid="driver.location_card.empty_state"
                        >
                          No location recorded yet
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Link to manual GPS submission page */}
                <Button className="w-full gap-2 transition-smooth" asChild>
                  <Link
                    to="/driver/location"
                    data-ocid="driver.update_location_button"
                  >
                    <Navigation className="h-4 w-4" />
                    Update Location Manually
                    <ArrowRight className="ml-auto h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          )}
          {!isLoading && !busesError && !myBus && (
            <Card data-ocid="driver.no_bus.empty_state">
              <CardContent className="flex flex-col items-center gap-4 py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <Bus className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    No Bus Assigned
                  </h3>
                  <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                    Contact your administrator to get a bus assigned to your
                    account.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </Layout>
    </ProtectedRoute>
  );
}
