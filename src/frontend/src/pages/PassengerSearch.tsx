/**
 * pages/PassengerSearch.tsx
 * Search buses by route number (exact) or destination (partial, case-insensitive).
 * Reads initial query from URL search param `q`.
 * Clicking a result navigates to /passenger/bus/:busId for full detail.
 *
 * @module PassengerSearch
 */

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
  ArrowRight,
  Bus,
  Clock,
  MapPin,
  Navigation,
  Search,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ErrorCard } from "../components/ErrorCard";
import { Layout } from "../components/Layout";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { StatusBadge } from "../components/StatusBadge";
import { useBackendActor } from "../hooks/useBackendActor";
import {
  fetchBuses,
  fetchLiveLocations,
  fetchRoutes,
} from "../services/busService";
import { UserRole } from "../types";
import type { Bus as BusType, LiveLocation, Route } from "../types";

// ─── Search result card ───────────────────────────────────────────────────────

interface ResultCardProps {
  bus: BusType;
  route?: Route;
  location?: LiveLocation;
  index: number;
}

/**
 * ResultCard — a single clickable bus search result.
 * Navigates to /passenger/bus/:busId on click.
 */
function ResultCard({ bus, route, location, index }: ResultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      data-ocid={`search.bus.item.${index + 1}`}
    >
      <Link to="/passenger/bus/$busId" params={{ busId: bus.id }}>
        <Card className="card-elevated border-border hover:border-primary/40 hover:scale-[1.015] transition-all duration-200 cursor-pointer group h-full">
          <CardContent className="pt-4 pb-4 space-y-3">
            {/* Bus ID + status */}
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
                    {bus.model} · Cap: {bus.capacity.toString()}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                <StatusBadge status={bus.status} />
              </div>
            </div>

            {/* Route details */}
            {route ? (
              <div className="space-y-1.5 rounded-lg bg-muted/40 px-3 py-2.5">
                <div className="flex items-center gap-2 text-xs">
                  <Navigation className="h-3 w-3 text-primary flex-shrink-0" />
                  <span className="font-semibold text-foreground">
                    Route {route.route_number}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ArrowRight className="h-3 w-3 flex-shrink-0" />
                  <span className="truncate">{route.destination}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3 flex-shrink-0" />
                  <span>{route.stops.length} stops along route</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground italic">
                No route assigned
              </p>
            )}

            {/* Live location preview */}
            {location ? (
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3 text-accent flex-shrink-0" />
                Live: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
              </p>
            ) : (
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
                <MapPin className="h-3 w-3 flex-shrink-0" />
                Location not broadcasting
              </p>
            )}

            {/* Tap hint */}
            <div className="flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              <span>View details</span>
              <ArrowRight className="h-3 w-3" />
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}

// ─── Skeleton loader ──────────────────────────────────────────────────────────

/** LoadingSkeletons — shows placeholder cards while fetching buses */
function LoadingSkeletons() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((k) => (
        <div key={k} className="space-y-3 rounded-xl border border-border p-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-xl" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-3.5 w-28" />
              <Skeleton className="h-3 w-20" />
            </div>
            <Skeleton className="h-5 w-16 rounded-full" />
          </div>
          <Skeleton className="h-16 w-full rounded-lg" />
          <Skeleton className="h-3 w-32" />
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

/**
 * PassengerSearch — search buses by route number (exact) or destination (partial).
 *
 * Features:
 * - Reads `q` from URL search params for shareable links
 * - Skeleton cards while loading
 * - Empty state illustration when no results
 * - Clickable cards navigate to BusDetail
 * - Live locations auto-refresh every 3s
 */
export default function PassengerSearch() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const navigate = useNavigate();

  // Read initial query from URL ?q= param
  const searchParams = useSearch({ strict: false }) as { q?: string };
  const [query, setQuery] = useState(searchParams?.q ?? "");

  // Sync query to URL param for shareability
  useEffect(() => {
    const trimmed = query.trim();
    navigate({
      to: "/passenger/search",
      search: trimmed ? { q: trimmed } : {},
      replace: true,
    });
  }, [query, navigate]);

  // ── Data queries ─────────────────────────────────────────────────────────

  const {
    data: buses = [],
    isLoading: busesLoading,
    error: busesError,
    refetch,
  } = useQuery<BusType[]>({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor!),
    enabled: !!actor && !actorFetching,
  });

  const { data: routes = [] } = useQuery<Route[]>({
    queryKey: ["routes"],
    queryFn: () => fetchRoutes(actor!),
    enabled: !!actor && !actorFetching,
  });

  const { data: liveLocations = [] } = useQuery<LiveLocation[]>({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor!),
    enabled: !!actor && !actorFetching,
    refetchInterval: 3000,
  });

  // ── Filter logic ─────────────────────────────────────────────────────────

  /**
   * Filter buses by:
   * - route_number: exact match (case-insensitive)
   * - destination: partial match (case-insensitive)
   * - license_plate / model: partial match for convenience
   */
  const lowerQuery = query.toLowerCase().trim();
  const filtered = buses.filter((bus) => {
    if (!lowerQuery) return true;
    const route = routes.find((r) => r.id === bus.route_id);
    return (
      route?.route_number.toLowerCase() === lowerQuery ||
      route?.destination.toLowerCase().includes(lowerQuery) ||
      bus.license_plate.toLowerCase().includes(lowerQuery) ||
      bus.model.toLowerCase().includes(lowerQuery)
    );
  });

  return (
    <ProtectedRoute requiredRole={UserRole.user}>
      <Layout title="Search Buses">
        <div className="p-4 lg:p-6 space-y-6">
          {/* Page header */}
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Search Buses
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Find buses by route number, destination, or license plate
            </p>
          </div>

          {/* Search input */}
          <div className="relative max-w-lg">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <Input
              className="pl-10 h-11 text-base"
              placeholder="Route number (e.g. 42A) or destination…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              data-ocid="search.search_input"
            />
          </div>

          {/* Result count */}
          {!busesLoading && !busesError && (
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {lowerQuery
                ? `${filtered.length} result${filtered.length !== 1 ? "s" : ""} for "${query}"`
                : `${buses.length} bus${buses.length !== 1 ? "es" : ""} available`}
            </p>
          )}

          {/* Results / states */}
          {busesLoading ? (
            <LoadingSkeletons />
          ) : busesError ? (
            <ErrorCard
              message="Failed to load buses. Check your connection and try again."
              onRetry={refetch}
            />
          ) : filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-border bg-muted/20 py-20 text-center"
              data-ocid="search.empty_state"
            >
              {/* Illustration */}
              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-muted/60">
                  <Bus className="h-10 w-10 text-muted-foreground/50" />
                </div>
                <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-background border border-border">
                  <Search className="h-3 w-3 text-muted-foreground" />
                </div>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-foreground">
                  No buses found
                </p>
                <p className="text-sm text-muted-foreground mt-1 max-w-xs">
                  {lowerQuery
                    ? `No results for "${query}". Try a different route number or destination.`
                    : "No buses are currently registered in the system."}
                </p>
              </div>
              {lowerQuery && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-sm text-primary underline underline-offset-2 hover:no-underline"
                  data-ocid="search.clear_query_button"
                >
                  Clear search
                </button>
              )}
            </motion.div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((bus, idx) => (
                <ResultCard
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
      </Layout>
    </ProtectedRoute>
  );
}
