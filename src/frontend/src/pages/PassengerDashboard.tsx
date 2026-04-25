/**
 * pages/PassengerDashboard.tsx
 * Passenger home — welcome hero, quick search, featured buses grid, stats.
 * Auto-refreshes live locations every 3 seconds via TanStack Query.
 *
 * @module PassengerDashboard
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Activity,
  Bus,
  MapPin,
  Navigation,
  RefreshCw,
  Route,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { ErrorCard } from "../components/ErrorCard";
import { Layout } from "../components/Layout";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { StatusBadge } from "../components/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import { useBackendActor } from "../hooks/useBackendActor";
import {
  fetchBuses,
  fetchLiveLocations,
  fetchRoutes,
  seedSampleData,
} from "../services/busService";
import { BusStatus, UserRole } from "../types";
import type {
  Bus as BusType,
  LiveLocation,
  Route as RouteType,
} from "../types";

// ─── Stat Card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  iconBg: string;
  delay: number;
}

/**
 * StatCard — animated stat tile with icon, value, and label.
 */
function StatCard({ title, value, icon: Icon, iconBg, delay }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: "easeOut" }}
    >
      <Card className="card-elevated border-border hover:border-primary/30">
        <CardContent className="flex items-center gap-4 pt-6 pb-5">
          <div
            className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${iconBg}`}
          >
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="font-display text-2xl font-bold text-foreground">
              {value}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Featured Bus Card ────────────────────────────────────────────────────────

interface FeaturedBusCardProps {
  bus: BusType;
  route?: RouteType;
  location?: LiveLocation;
  index: number;
}

/**
 * FeaturedBusCard — clickable bus tile linking to the bus detail page.
 * Shown in the featured buses grid on the dashboard.
 */
function FeaturedBusCard({
  bus,
  route,
  location,
  index,
}: FeaturedBusCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
      data-ocid={`dashboard.bus.item.${index + 1}`}
    >
      <Link to="/passenger/bus/$busId" params={{ busId: bus.id }}>
        <Card className="card-elevated border-border hover:border-primary/40 hover:scale-[1.02] transition-all duration-200 cursor-pointer group h-full">
          <CardContent className="pt-4 pb-4 space-y-3">
            {/* Header row */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Bus className="h-5 w-5 text-primary" />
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
              <StatusBadge status={bus.status} />
            </div>

            {/* Route info */}
            {route ? (
              <div className="rounded-lg bg-muted/40 px-3 py-2 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <Navigation className="h-3 w-3 text-primary flex-shrink-0" />
                  Route {route.route_number}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3 flex-shrink-0" />
                  <span className="truncate">{route.destination}</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground italic">
                No route assigned
              </p>
            )}

            {/* Live location */}
            {location && (
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Zap className="h-3 w-3 text-accent flex-shrink-0" />
                {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
              </p>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

/**
 * PassengerDashboard — home screen for authenticated passengers.
 *
 * Features:
 * - Hero banner with quick search bar
 * - Overview stats (total buses, active buses, total routes)
 * - Featured buses grid (first 6 buses)
 * - Sample data seeder button for demo / viva
 * - Auto-refresh live locations every 3 seconds
 */
export default function PassengerDashboard() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const { roleLabel } = useAuth();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [seeding, setSeeding] = useState(false);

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

  const { data: routes = [], refetch: refetchRoutes } = useQuery<RouteType[]>({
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
  const activeBuses = buses.filter((b) => b.status !== BusStatus.OffDuty);
  const featuredBuses = buses.slice(0, 6);

  /** Handle quick search form submission — navigates to /passenger/search */
  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate({ to: "/passenger/search", search: q ? { q } : {} });
  }

  /** Seed sample data for demo — calls backend seed_sample_data */
  async function handleSeedData() {
    if (!actor) return;
    setSeeding(true);
    try {
      const msg = await seedSampleData(actor);
      toast.success("Sample data loaded!", {
        description: msg,
        duration: 5000,
      });
      refetchBuses();
      refetchRoutes();
      refetchLocations();
    } catch (err) {
      toast.error("Failed to seed data", {
        description: err instanceof Error ? err.message : "Unknown error",
      });
    } finally {
      setSeeding(false);
    }
  }

  return (
    <ProtectedRoute requiredRole={UserRole.user}>
      <Layout title="Dashboard">
        <div className="p-4 lg:p-6 space-y-8">
          {/* ── Hero banner ──────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/90 to-accent/70 px-6 py-8 lg:px-10 lg:py-10 shadow-lg"
            data-ocid="dashboard.hero_section"
          >
            {/* Background decoration */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -right-12 -top-10 h-48 w-48 rounded-full bg-primary-foreground/5" />
              <div className="absolute -bottom-8 right-20 h-32 w-32 rounded-full bg-primary-foreground/5" />
              <div className="absolute left-1/2 top-4 h-1.5 w-24 rounded-full bg-primary-foreground/10" />
            </div>

            <div className="relative z-10 space-y-4 max-w-xl">
              {/* Title + role badge */}
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-3xl font-bold text-primary-foreground leading-tight">
                  Bus Locator
                </h1>
                <Badge
                  variant="secondary"
                  className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 text-xs"
                  data-ocid="dashboard.role_badge"
                >
                  {roleLabel}
                </Badge>
              </div>
              <p className="text-primary-foreground/80 text-sm lg:text-base">
                Track live bus locations, check ETAs, and find your nearest stop
                — all in one place.
              </p>

              {/* Quick search bar */}
              <form
                onSubmit={handleSearch}
                className="flex gap-2 max-w-md"
                data-ocid="dashboard.search_form"
              >
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    className="pl-10 bg-background/90 border-primary-foreground/20 placeholder:text-muted-foreground focus-visible:bg-background"
                    placeholder="Route number or destination…"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    data-ocid="dashboard.search_input"
                  />
                </div>
                <Button
                  type="submit"
                  variant="secondary"
                  className="gap-1.5 shrink-0 bg-primary-foreground/15 text-primary-foreground border border-primary-foreground/20 hover:bg-primary-foreground/25"
                  data-ocid="dashboard.search_submit_button"
                >
                  <Search className="h-3.5 w-3.5" />
                  Search
                </Button>
              </form>

              {/* CTAs */}
              <div className="flex flex-wrap gap-2 pt-1">
                <Button
                  asChild
                  size="sm"
                  className="bg-primary-foreground/20 text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/30 gap-1.5"
                  variant="outline"
                  data-ocid="dashboard.view_all_buses_button"
                >
                  <Link to="/passenger/search">
                    <Bus className="h-3.5 w-3.5" />
                    View All Buses
                  </Link>
                </Button>
                <Button
                  asChild
                  size="sm"
                  className="bg-primary-foreground/20 text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/30 gap-1.5"
                  variant="outline"
                  data-ocid="dashboard.live_map_button"
                >
                  <Link to="/passenger/map">
                    <MapPin className="h-3.5 w-3.5" />
                    Live Map
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* ── Stats row ─────────────────────────────────────────────────── */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard
              title="Total Buses"
              value={busesLoading ? "—" : buses.length}
              icon={Bus}
              iconBg="bg-primary/10 text-primary"
              delay={0.05}
            />
            <StatCard
              title="Active Buses"
              value={busesLoading ? "—" : activeBuses.length}
              icon={Activity}
              iconBg="bg-accent/10 text-accent"
              delay={0.1}
            />
            <StatCard
              title="Total Routes"
              value={routes.length}
              icon={Route}
              iconBg="bg-primary/10 text-primary"
              delay={0.15}
            />
            <StatCard
              title="Live Tracked"
              value={liveLocations.length}
              icon={MapPin}
              iconBg="bg-accent/10 text-accent"
              delay={0.2}
            />
          </div>

          {/* ── Featured Buses grid ───────────────────────────────────────── */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  Featured Buses
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Click a card to see full details and live map
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    refetchBuses();
                    refetchLocations();
                  }}
                  className="gap-1.5 text-muted-foreground hover:text-foreground"
                  data-ocid="dashboard.refresh_button"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Refresh
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  data-ocid="dashboard.view_all_link"
                >
                  <Link to="/passenger/search">View all →</Link>
                </Button>
              </div>
            </div>

            {/* Loading skeletons */}
            {busesLoading ? (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((k) => (
                  <Skeleton key={k} className="h-36 w-full rounded-xl" />
                ))}
              </div>
            ) : busesError ? (
              <ErrorCard
                message="Could not load buses from canister"
                onRetry={refetchBuses}
              />
            ) : featuredBuses.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border py-16 text-center bg-muted/20"
                data-ocid="dashboard.buses.empty_state"
              >
                <Bus className="h-12 w-12 text-muted-foreground/50" />
                <div>
                  <p className="font-display font-semibold text-foreground">
                    No buses yet
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Seed sample data to see buses here
                  </p>
                </div>
                <Button
                  size="sm"
                  onClick={handleSeedData}
                  disabled={seeding || !actor}
                  className="gap-2"
                  data-ocid="dashboard.seed_button_empty"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {seeding ? "Seeding…" : "Load Sample Data"}
                </Button>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {featuredBuses.map((bus, idx) => (
                  <FeaturedBusCard
                    key={bus.id}
                    bus={bus}
                    route={routes.find((r) => r.id === bus.route_id)}
                    location={liveLocations.find((l) => l.bus_id === bus.id)}
                    index={idx}
                  />
                ))}
              </div>
            )}
          </div>

          {/* ── Demo seeder ───────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-between rounded-xl border border-dashed border-primary/30 bg-primary/5 px-5 py-4"
            data-ocid="dashboard.demo_section"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">
                  Demo / Viva Mode
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  Seed sample buses, routes, drivers and live GPS data
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={handleSeedData}
              disabled={seeding || !actor}
              className="gap-2 shrink-0 ml-4 border-primary/30 text-primary hover:bg-primary/10"
              data-ocid="dashboard.seed_data_button"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {seeding ? "Seeding…" : "Seed Data"}
            </Button>
          </motion.div>
        </div>
      </Layout>
    </ProtectedRoute>
  );
}
