import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DjnQsS75.js";
import { d as useBackendActor, e as useQuery, f as BusStatus, U as UserRole, b as Badge, a as Button, B as Bus } from "./useAuth-DZo61qYe.js";
import { S as ScrollArea } from "./scroll-area-C7-jpio5.js";
import { P as ProtectedRoute, L as Layout, a as Skeleton, X, d as calculateEta, g as getNearestBusStop, M as MapPin, f as fetchBuses, b as fetchRoutes, c as fetchLiveLocations } from "./busService-3V0pOdMT.js";
import { M as MapWrapper } from "./MapWrapper-C83bezVq.js";
import { S as StatusBadge } from "./StatusBadge-F48qRAep.js";
import { R as RefreshCw } from "./refresh-cw-bus-I7nV.js";
import { N as Navigation } from "./navigation-Fkh2MlaV.js";
import { A as ArrowRight } from "./arrow-right-BWpYdT2C.js";
import { C as Clock } from "./clock-Bt_emuMF.js";
import "./index-C_GINp_a.js";
import "./index-mW66ZKFh.js";
import "./index-DxbnFcJy.js";
function BusListItem({
  bus,
  route,
  location,
  index,
  selected,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      className: [
        "w-full text-left rounded-lg border px-3 py-2.5 transition-smooth",
        selected ? "border-primary/40 bg-primary/8 shadow-sm" : "border-border bg-background hover:bg-muted/40 hover:border-primary/20"
      ].join(" "),
      "data-ocid": `map.bus.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 mb-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-3.5 w-3.5 text-primary flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-xs text-foreground truncate", children: bus.license_plate })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: bus.status, className: "text-[10px]" })
        ] }),
        route && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
          "Route ",
          route.route_number,
          " → ",
          route.destination
        ] }),
        location && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground mt-0.5 flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-2.5 w-2.5 flex-shrink-0" }),
          location.lat.toFixed(4),
          ", ",
          location.lng.toFixed(4)
        ] })
      ]
    }
  );
}
function BusDetailPanel({
  bus,
  route,
  location,
  eta,
  nearestStop,
  onClose
}) {
  const etaMinutes = eta ? Math.max(0, Math.round(Number(eta.eta_seconds) / 60)) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col h-full bg-card border-l border-border",
      "data-ocid": "map.bus_detail_panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-4 w-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground truncate", children: bus.license_plate }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: bus.model })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "h-7 w-7 flex-shrink-0",
              onClick: onClose,
              "aria-label": "Close panel",
              "data-ocid": "map.bus_detail_panel.close_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: bus.status }) }),
          route && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 px-3 py-3 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground uppercase tracking-wide", children: "Route" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "h-3.5 w-3.5 text-primary flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: route.route_number })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: route.destination })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                route.stops.length,
                " stops"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 px-3 py-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground uppercase tracking-wide mb-2", children: "ETA to next stop" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-accent flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl font-bold text-foreground", children: etaMinutes !== null ? `${etaMinutes} min` : "—" })
            ] })
          ] }),
          nearestStop && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 px-3 py-3 space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground uppercase tracking-wide", children: "Nearest Stop" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: nearestStop.stop.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: nearestStop.distance_metres < 1e3 ? `${Math.round(nearestStop.distance_metres)} m away` : `${(nearestStop.distance_metres / 1e3).toFixed(1)} km away` })
          ] }),
          location && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 px-3 py-3 space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground uppercase tracking-wide", children: "Current Position" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-mono text-xs text-muted-foreground", children: [
              location.lat.toFixed(5),
              ", ",
              location.lng.toFixed(5)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              size: "sm",
              variant: "outline",
              className: "w-full gap-2",
              "data-ocid": "map.bus_detail_panel.view_detail_link",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/passenger/bus/$busId", params: { busId: bus.id }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-3.5 w-3.5" }),
                "Full Bus Detail",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3.5 w-3.5 ml-auto" })
              ] })
            }
          )
        ] }) })
      ]
    }
  );
}
function PassengerMap() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const [selectedBusId, setSelectedBusId] = reactExports.useState(null);
  const [busEta, setBusEta] = reactExports.useState(null);
  const [nearestStop, setNearestStop] = reactExports.useState(
    null
  );
  const [etaLoading, setEtaLoading] = reactExports.useState(false);
  const { data: buses = [] } = useQuery({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor),
    enabled: !!actor && !actorFetching,
    refetchInterval: 3e3
  });
  const { data: routes = [] } = useQuery({
    queryKey: ["routes"],
    queryFn: () => fetchRoutes(actor),
    enabled: !!actor && !actorFetching
  });
  const {
    data: liveLocations = [],
    refetch: refetchLocations,
    dataUpdatedAt
  } = useQuery({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor),
    enabled: !!actor && !actorFetching,
    refetchInterval: 3e3
  });
  const activeBuses = buses.filter((b) => b.status !== BusStatus.OffDuty);
  const mapBuses = activeBuses.map((b) => ({
    id: b.id,
    license_plate: b.license_plate,
    model: b.model,
    location: liveLocations.find((l) => l.bus_id === b.id),
    route: routes.find((r) => r.id === b.route_id)
  }));
  const allStops = routes.flatMap(
    (r) => r.stops.map((s) => ({
      id: s.id,
      name: s.name,
      lat: s.lat,
      lng: s.lng,
      route_id: r.id,
      order_in_route: s.order,
      created_at: BigInt(0)
    }))
  );
  const selectedBus = selectedBusId ? buses.find((b) => b.id === selectedBusId) : null;
  const selectedLocation = selectedBusId ? liveLocations.find((l) => l.bus_id === selectedBusId) : null;
  const selectedRoute = selectedBus ? routes.find((r) => r.id === selectedBus.route_id) : null;
  const lastUpdated = dataUpdatedAt ? new Date(dataUpdatedAt).toLocaleTimeString() : "—";
  reactExports.useEffect(() => {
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
          firstStop ? calculateEta(actor, busId, firstStop.id) : Promise.reject("no stop"),
          getNearestBusStop(actor, lat, lng)
        ]);
        if (etaResult.status === "fulfilled") setBusEta(etaResult.value);
        if (stopResult.status === "fulfilled") setNearestStop(stopResult.value);
      } finally {
        setEtaLoading(false);
      }
    }
    loadEtaData();
  }, [selectedBus, selectedLocation, selectedRoute, actor]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: UserRole.user, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Live Map", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-[calc(100vh-3.5rem)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 border-b border-border bg-card px-4 py-2.5 flex-shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-semibold text-foreground", children: "Live Map" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" }),
          activeBuses.length,
          " active"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "hidden sm:inline", children: [
          "Updated ",
          lastUpdated
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-7 w-7",
            onClick: () => refetchLocations(),
            "aria-label": "Refresh live positions",
            "data-ocid": "map.refresh_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "hidden lg:flex w-[240px] flex-shrink-0 flex-col border-r border-border bg-card",
          "data-ocid": "map.bus_list_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-0 bg-card border-b border-border px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-semibold text-foreground", children: "Active Buses" }) }),
            activeBuses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center gap-3 p-8 text-center",
                "data-ocid": "map.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-8 w-8 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "No active buses" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 space-y-1.5", children: activeBuses.map((bus, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              BusListItem,
              {
                bus,
                route: routes.find((r) => r.id === bus.route_id),
                location: liveLocations.find(
                  (l) => l.bus_id === bus.id
                ),
                index: idx,
                selected: selectedBusId === bus.id,
                onClick: () => setSelectedBusId(
                  (prev) => prev === bus.id ? null : bus.id
                )
              },
              bus.id
            )) }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 p-3 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        MapWrapper,
        {
          buses: mapBuses,
          stops: allStops,
          height: "100%",
          zoom: 13
        }
      ) }),
      selectedBus && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:flex w-[280px] flex-shrink-0 flex-col", children: etaLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-lg" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        BusDetailPanel,
        {
          bus: selectedBus,
          route: selectedRoute ?? void 0,
          location: selectedLocation ?? void 0,
          eta: busEta,
          nearestStop,
          onClose: () => setSelectedBusId(null)
        }
      ) })
    ] }),
    selectedBus && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "lg:hidden border-t border-border bg-card px-4 py-3 flex items-center justify-between gap-3",
        "data-ocid": "map.selected_bus_mobile_bar",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-4 w-4 text-primary flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: selectedBus.license_plate }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: selectedBus.status })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { size: "sm", variant: "outline", asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/passenger/bus/$busId",
                params: { busId: selectedBus.id },
                children: "Details"
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "icon",
                variant: "ghost",
                className: "h-8 w-8",
                onClick: () => setSelectedBusId(null),
                "data-ocid": "map.close_mobile_bar_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
              }
            )
          ] })
        ]
      }
    )
  ] }) }) });
}
export {
  PassengerMap as default
};
