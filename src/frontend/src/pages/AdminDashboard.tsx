/**
 * pages/AdminDashboard.tsx
 * Admin overview dashboard — stats cards, live bus map, and quick-action bus grid.
 * Fetches buses, routes, drivers, and live locations; auto-refreshes every 10 s.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  Bus as BusIcon,
  Cpu,
  Database,
  Edit,
  MapPin,
  RefreshCw,
  Route as RouteIcon,
  Trash2,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { ConfirmModal } from "../components/ConfirmModal";
import { ErrorCard } from "../components/ErrorCard";
import { Layout } from "../components/Layout";
import { MapWrapper } from "../components/MapWrapper";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { StatusBadge } from "../components/StatusBadge";
import { toastError, toastSuccess } from "../hooks/use-toast";
import { useBackendActor } from "../hooks/useBackendActor";
import {
  deleteBus,
  fetchBuses,
  fetchDrivers,
  fetchLiveLocations,
  fetchRoutes,
  seedSampleData,
  simulateGpsUpdates,
} from "../services/busService";
import {
  type Bus,
  BusStatus,
  type Driver,
  type Route,
  UserRole,
} from "../types";

// ─── Reusable stat card ───────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ElementType;
  colorClass: string;
  ocid: string;
  isLoading?: boolean;
  delay?: number;
}

/**
 * StatCard — animated metric card used in the stats row.
 */
function StatCard({
  label,
  value,
  icon: Icon,
  colorClass,
  ocid,
  isLoading,
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <Card className="card-elevated border-border" data-ocid={ocid}>
        <CardContent className="flex items-center gap-4 p-5">
          <div
            className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${colorClass}`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">{label}</p>
            {isLoading ? (
              <Skeleton className="mt-1 h-7 w-14" />
            ) : (
              <p className="font-display text-2xl font-bold text-foreground">
                {value}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Bus quick-view card ──────────────────────────────────────────────────────

interface BusQuickCardProps {
  bus: Bus;
  route?: Route;
  driver?: Driver;
  index: number;
  onDelete: (bus: Bus) => void;
}

/**
 * BusQuickCard — compact bus card in the fleet grid.
 * Shows license plate, model, assigned route, driver name, status and action buttons.
 */
function BusQuickCard({
  bus,
  route,
  driver,
  index,
  onDelete,
}: BusQuickCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card
        className="flex flex-col overflow-hidden border-border transition-smooth hover:shadow-md"
        data-ocid={`admin.bus_card.item.${index + 1}`}
      >
        {/* Card header band */}
        <div className="flex items-center justify-between gap-2 bg-muted/30 px-4 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <BusIcon className="h-4 w-4 text-primary" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-sm font-semibold leading-tight text-foreground truncate">
                {bus.license_plate}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {bus.model}
              </p>
            </div>
          </div>
          <StatusBadge status={bus.status} />
        </div>

        {/* Card body */}
        <CardContent className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-center gap-2 text-sm">
            <RouteIcon className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" />
            <span className="text-muted-foreground text-xs">Route:</span>
            {route ? (
              <Badge
                variant="outline"
                className="text-xs truncate max-w-[120px]"
              >
                {route.route_number} — {route.destination}
              </Badge>
            ) : (
              <span className="text-xs text-muted-foreground">Unassigned</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" />
            <span className="text-muted-foreground text-xs">Driver:</span>
            <span className="text-xs font-medium text-foreground truncate">
              {driver ? driver.name : "—"}
            </span>
          </div>

          {/* Actions */}
          <div className="mt-auto flex gap-2 border-t border-border pt-3">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="flex-1 gap-1.5 text-xs"
              data-ocid={`admin.bus_card.edit_button.${index + 1}`}
            >
              <Link to="/admin/buses">
                <Edit className="h-3.5 w-3.5" />
                Edit
              </Link>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 gap-1.5 text-xs text-destructive hover:bg-destructive/10 hover:border-destructive/40 hover:text-destructive"
              onClick={() => onDelete(bus)}
              data-ocid={`admin.bus_card.delete_button.${index + 1}`}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Dashboard page ───────────────────────────────────────────────────────────

const REFETCH_INTERVAL = 10_000; // 10 s for admin

/**
 * AdminDashboard — main admin overview page.
 * Displays system stats, live bus map, and the full fleet quick-view grid.
 */
export default function AdminDashboard() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();
  const [deleteTarget, setDeleteTarget] = useState<Bus | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const enabled = !!actor && !actorFetching;

  // ─── Data queries ────────────────────────────────────────────────────────────

  const {
    data: buses = [],
    isLoading: busesLoading,
    error: busesError,
    refetch: refetchBuses,
  } = useQuery({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor!),
    enabled,
    refetchInterval: REFETCH_INTERVAL,
  });

  const { data: routes = [], isLoading: routesLoading } = useQuery({
    queryKey: ["routes"],
    queryFn: () => fetchRoutes(actor!),
    enabled,
    refetchInterval: REFETCH_INTERVAL,
  });

  const { data: drivers = [], isLoading: driversLoading } = useQuery({
    queryKey: ["drivers"],
    queryFn: () => fetchDrivers(actor!),
    enabled,
    refetchInterval: REFETCH_INTERVAL,
  });

  const { data: liveLocations = [] } = useQuery({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor!),
    enabled,
    refetchInterval: REFETCH_INTERVAL,
  });

  // ─── Derived data ─────────────────────────────────────────────────────────────

  /** Buses not in OffDuty state */
  const activeBusCount = buses.filter(
    (b) => b.status !== BusStatus.OffDuty,
  ).length;

  const routeMap = new Map(routes.map((r) => [r.id, r]));
  const locationMap = new Map(liveLocations.map((l) => [l.bus_id, l]));
  /** Map driver by the bus they're assigned to */
  const driverByBusId = new Map<string, Driver>(
    drivers
      .filter((d) => d.assigned_bus_id !== undefined)
      .map((d) => [d.assigned_bus_id!, d]),
  );

  const mapBuses = buses.map((b) => ({
    id: b.id,
    license_plate: b.license_plate,
    model: b.model,
    location: locationMap.get(b.id),
    route: b.route_id ? routeMap.get(b.route_id) : undefined,
  }));

  // ─── Seed / GPS simulation helpers ───────────────────────────────────────────

  const handleSeed = async () => {
    if (!actor) return;
    try {
      const msg = await seedSampleData(actor);
      toastSuccess("Sample data seeded!", msg);
      queryClient.invalidateQueries();
    } catch (e) {
      toastError("Seed failed", String(e));
    }
  };

  const handleSimulate = async () => {
    if (!actor) return;
    try {
      await simulateGpsUpdates(actor);
      toastSuccess("GPS simulation triggered!", "Buses are moving…");
      queryClient.invalidateQueries({ queryKey: ["liveLocations"] });
    } catch (e) {
      toastError("Simulation failed", String(e));
    }
  };

  // ─── Delete handler ────────────────────────────────────────────────────────────

  const handleConfirmDelete = useCallback(async () => {
    if (!actor || !deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteBus(actor, deleteTarget.id);
      toastSuccess(`Bus ${deleteTarget.license_plate} deleted`);
      queryClient.invalidateQueries({ queryKey: ["buses"] });
    } catch (e) {
      toastError("Delete failed", String(e));
    } finally {
      setIsDeleting(false);
      setDeleteTarget(null);
    }
  }, [actor, deleteTarget, queryClient]);

  const isLoading = busesLoading || routesLoading || driversLoading;

  return (
    <ProtectedRoute requiredRole={UserRole.admin}>
      <Layout title="Admin Dashboard">
        <div className="space-y-6 p-4 lg:p-6" data-ocid="admin.dashboard.page">
          {/* ── Page header ────────────────────────────────────────────────── */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Admin Dashboard
              </h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                System overview · auto-refreshes every 10 s
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={handleSeed}
                data-ocid="admin.seed_button"
              >
                <Database className="h-3.5 w-3.5" />
                Seed Data
              </Button>
              <Button
                size="sm"
                className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={handleSimulate}
                data-ocid="admin.simulate_button"
              >
                <Cpu className="h-3.5 w-3.5" />
                Simulate GPS
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => {
                  queryClient.invalidateQueries();
                  refetchBuses();
                }}
                data-ocid="admin.dashboard.refresh_button"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </Button>
            </div>
          </div>

          {/* ── Stats row ──────────────────────────────────────────────────── */}
          <div
            className="grid grid-cols-2 gap-3 lg:grid-cols-4"
            data-ocid="admin.stats.section"
          >
            <StatCard
              label="Total Buses"
              value={buses.length}
              icon={BusIcon}
              colorClass="bg-primary/10 text-primary"
              ocid="admin.stat.total_buses"
              isLoading={busesLoading}
              delay={0.05}
            />
            <StatCard
              label="Total Routes"
              value={routes.length}
              icon={RouteIcon}
              colorClass="bg-accent/15 text-accent"
              ocid="admin.stat.total_routes"
              isLoading={routesLoading}
              delay={0.1}
            />
            <StatCard
              label="Total Drivers"
              value={drivers.length}
              icon={Users}
              colorClass="bg-muted text-muted-foreground"
              ocid="admin.stat.total_drivers"
              isLoading={driversLoading}
              delay={0.15}
            />
            <StatCard
              label="Active Buses"
              value={activeBusCount}
              icon={Activity}
              colorClass="bg-destructive/10 text-destructive"
              ocid="admin.stat.active_buses"
              isLoading={busesLoading}
              delay={0.2}
            />
          </div>

          {/* ── Live map ───────────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Card
              className="overflow-hidden border-border shadow-sm"
              data-ocid="admin.map.section"
            >
              <CardHeader className="border-b border-border bg-muted/20 px-5 py-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <CardTitle className="font-display text-base font-semibold">
                    Live Bus Positions
                  </CardTitle>
                  <Badge variant="secondary" className="ml-auto text-xs">
                    {liveLocations.length} tracked
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[400px] w-full">
                  <MapWrapper buses={mapBuses} height="400px" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* ── Fleet grid ─────────────────────────────────────────────────── */}
          <section data-ocid="admin.buses.section">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Fleet Overview
                </h2>
                <p className="text-sm text-muted-foreground">
                  All buses — quick view
                </p>
              </div>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="gap-2"
                data-ocid="admin.buses.manage_link"
              >
                <Link to="/admin/buses">Manage Fleet →</Link>
              </Button>
            </div>

            {busesError ? (
              <ErrorCard
                message={
                  busesError instanceof Error
                    ? busesError.message
                    : "Could not load buses"
                }
                onRetry={() => refetchBuses()}
              />
            ) : isLoading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {(["sk1", "sk2", "sk3", "sk4"] as const).map((k) => (
                  <Skeleton key={k} className="h-48 rounded-xl" />
                ))}
              </div>
            ) : buses.length === 0 ? (
              <div
                className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/20 py-16 text-center"
                data-ocid="admin.buses.empty_state"
              >
                <BusIcon className="h-10 w-10 text-muted-foreground/50" />
                <p className="font-display font-semibold text-foreground">
                  No buses yet
                </p>
                <p className="text-sm text-muted-foreground">
                  Add buses via Fleet Management or seed sample data
                </p>
                <Button
                  asChild
                  size="sm"
                  data-ocid="admin.buses.empty_state.add_button"
                >
                  <Link to="/admin/buses">Add Bus</Link>
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {buses.map((bus, i) => (
                  <BusQuickCard
                    key={bus.id}
                    bus={bus}
                    route={
                      bus.route_id ? routeMap.get(bus.route_id) : undefined
                    }
                    driver={driverByBusId.get(bus.id)}
                    index={i}
                    onDelete={setDeleteTarget}
                  />
                ))}
              </div>
            )}
          </section>
        </div>

        {/* ── Delete confirmation ─────────────────────────────────────────── */}
        <ConfirmModal
          open={!!deleteTarget}
          onOpenChange={(open) => !open && setDeleteTarget(null)}
          title="Delete Bus"
          description={
            deleteTarget
              ? `Are you sure you want to delete bus "${deleteTarget.license_plate}"? This cannot be undone.`
              : ""
          }
          confirmLabel={isDeleting ? "Deleting…" : "Delete"}
          destructive
          onConfirm={handleConfirmDelete}
        />
      </Layout>
    </ProtectedRoute>
  );
}
