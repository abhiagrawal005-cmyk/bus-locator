import { u as useNavigate, a as useSearch, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DjnQsS75.js";
import { C as Card, a as CardContent } from "./card-BfrGN9SJ.js";
import { I as Input } from "./input-Cglj2HCg.js";
import { P as ProtectedRoute, L as Layout, S as Search, a as Skeleton, M as MapPin, f as fetchBuses, b as fetchRoutes, c as fetchLiveLocations } from "./busService-3V0pOdMT.js";
import { d as useBackendActor, e as useQuery, U as UserRole, m as motion, B as Bus } from "./useAuth-DZo61qYe.js";
import { E as ErrorCard } from "./ErrorCard-Bu1O2ycL.js";
import { S as StatusBadge } from "./StatusBadge-F48qRAep.js";
import { N as Navigation } from "./navigation-Fkh2MlaV.js";
import { A as ArrowRight } from "./arrow-right-BWpYdT2C.js";
import { C as Clock } from "./clock-Bt_emuMF.js";
import "./refresh-cw-bus-I7nV.js";
function ResultCard({ bus, route, location, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.05, duration: 0.3 },
      "data-ocid": `search.bus.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/passenger/bus/$busId", params: { busId: bus.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated border-border hover:border-primary/40 hover:scale-[1.015] transition-all duration-200 cursor-pointer group h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-5 w-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground truncate", children: bus.license_plate }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
                bus.model,
                " · Cap: ",
                bus.capacity.toString()
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-end gap-1.5 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: bus.status }) })
        ] }),
        route ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 rounded-lg bg-muted/40 px-3 py-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "h-3 w-3 text-primary flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
              "Route ",
              route.route_number
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: route.destination })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              route.stops.length,
              " stops along route"
            ] })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic", children: "No route assigned" }),
        location ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 text-accent flex-shrink-0" }),
          "Live: ",
          location.lat.toFixed(4),
          ", ",
          location.lng.toFixed(4)
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1.5 text-xs text-muted-foreground/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 flex-shrink-0" }),
          "Location not broadcasting"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "View details" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
        ] })
      ] }) }) })
    }
  );
}
function LoadingSkeletons() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: [1, 2, 3, 4, 5, 6].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 rounded-xl border border-border p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-28" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-lg" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32" })
  ] }, k)) });
}
function PassengerSearch() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const navigate = useNavigate();
  const searchParams = useSearch({ strict: false });
  const [query, setQuery] = reactExports.useState((searchParams == null ? void 0 : searchParams.q) ?? "");
  reactExports.useEffect(() => {
    const trimmed = query.trim();
    navigate({
      to: "/passenger/search",
      search: trimmed ? { q: trimmed } : {},
      replace: true
    });
  }, [query, navigate]);
  const {
    data: buses = [],
    isLoading: busesLoading,
    error: busesError,
    refetch
  } = useQuery({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor),
    enabled: !!actor && !actorFetching
  });
  const { data: routes = [] } = useQuery({
    queryKey: ["routes"],
    queryFn: () => fetchRoutes(actor),
    enabled: !!actor && !actorFetching
  });
  const { data: liveLocations = [] } = useQuery({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor),
    enabled: !!actor && !actorFetching,
    refetchInterval: 3e3
  });
  const lowerQuery = query.toLowerCase().trim();
  const filtered = buses.filter((bus) => {
    if (!lowerQuery) return true;
    const route = routes.find((r) => r.id === bus.route_id);
    return (route == null ? void 0 : route.route_number.toLowerCase()) === lowerQuery || (route == null ? void 0 : route.destination.toLowerCase().includes(lowerQuery)) || bus.license_plate.toLowerCase().includes(lowerQuery) || bus.model.toLowerCase().includes(lowerQuery);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: UserRole.user, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Search Buses", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Search Buses" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Find buses by route number, destination, or license plate" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-lg", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          className: "pl-10 h-11 text-base",
          placeholder: "Route number (e.g. 42A) or destination…",
          value: query,
          onChange: (e) => setQuery(e.target.value),
          autoFocus: true,
          "data-ocid": "search.search_input"
        }
      )
    ] }),
    !busesLoading && !busesError && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", "aria-live": "polite", children: lowerQuery ? `${filtered.length} result${filtered.length !== 1 ? "s" : ""} for "${query}"` : `${buses.length} bus${buses.length !== 1 ? "es" : ""} available` }),
    busesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeletons, {}) : busesError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      ErrorCard,
      {
        message: "Failed to load buses. Check your connection and try again.",
        onRetry: refetch
      }
    ) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        className: "flex flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-border bg-muted/20 py-20 text-center",
        "data-ocid": "search.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-20 w-20 items-center justify-center rounded-2xl bg-muted/60", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-10 w-10 text-muted-foreground/50" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-background border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-3 w-3 text-muted-foreground" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-semibold text-foreground", children: "No buses found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 max-w-xs", children: lowerQuery ? `No results for "${query}". Try a different route number or destination.` : "No buses are currently registered in the system." })
          ] }),
          lowerQuery && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setQuery(""),
              className: "text-sm text-primary underline underline-offset-2 hover:no-underline",
              "data-ocid": "search.clear_query_button",
              children: "Clear search"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: filtered.map((bus, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ResultCard,
      {
        bus,
        route: routes.find((r) => r.id === bus.route_id),
        location: liveLocations.find((l) => l.bus_id === bus.id),
        index: idx
      },
      bus.id
    )) })
  ] }) }) });
}
export {
  PassengerSearch as default
};
