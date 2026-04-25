import { b as useParams, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DjnQsS75.js";
import { c as createLucideIcon, d as useBackendActor, e as useQuery, U as UserRole, B as Bus, a as Button, b as Badge } from "./useAuth-DZo61qYe.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-BfrGN9SJ.js";
import { S as ScrollArea } from "./scroll-area-C7-jpio5.js";
import { P as ProtectedRoute, L as Layout, a as Skeleton, C as ChevronRight, S as Search, U as Users, e as Separator, M as MapPin, d as calculateEta, g as getNearestBusStop, f as fetchBuses, b as fetchRoutes, c as fetchLiveLocations } from "./busService-3V0pOdMT.js";
import { E as ErrorCard } from "./ErrorCard-Bu1O2ycL.js";
import { M as MapWrapper } from "./MapWrapper-C83bezVq.js";
import { S as StatusBadge } from "./StatusBadge-F48qRAep.js";
import { R as RefreshCw } from "./refresh-cw-bus-I7nV.js";
import { N as Navigation } from "./navigation-Fkh2MlaV.js";
import { C as Clock } from "./clock-Bt_emuMF.js";
import { A as ArrowRight } from "./arrow-right-BWpYdT2C.js";
import "./index-C_GINp_a.js";
import "./index-mW66ZKFh.js";
import "./index-DxbnFcJy.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
      key: "9ktpf1"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
];
const Compass = createLucideIcon("compass", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
];
const House = createLucideIcon("house", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
      key: "cbrjhi"
    }
  ]
];
const Wrench = createLucideIcon("wrench", __iconNode);
function getCompassDirection(bearing) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round((bearing % 360 + 360) % 360 / 45) % 8];
}
function haversineBearing(lat1, lng1, lat2, lng2) {
  const toRad = (d) => d * Math.PI / 180;
  const dLng = toRad(lng2 - lng1);
  const φ1 = toRad(lat1);
  const φ2 = toRad(lat2);
  const y = Math.sin(dLng) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(dLng);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
function StopItem({ stop, index, isFirst, isLast }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", "data-ocid": `bus_detail.stop.item.${index + 1}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-0 flex-shrink-0 w-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: [
            "h-2.5 w-2.5 rounded-full border-2 mt-1.5 flex-shrink-0",
            isFirst || isLast ? "border-primary bg-primary" : "border-accent bg-background"
          ].join(" ")
        }
      ),
      !isLast && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-0.5 flex-1 bg-border mt-0.5" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-3 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground leading-tight", children: stop.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
        stop.lat.toFixed(4),
        ", ",
        stop.lng.toFixed(4)
      ] })
    ] })
  ] });
}
function InfoRow({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 py-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5 flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-foreground text-right max-w-[60%] truncate", children: value })
  ] });
}
function BusDetail() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const params = useParams({ strict: false });
  const busId = params.busId ?? "";
  const [eta, setEta] = reactExports.useState(null);
  const [nearestStop, setNearestStop] = reactExports.useState(
    null
  );
  const [etaLoading, setEtaLoading] = reactExports.useState(false);
  const {
    data: buses = [],
    isLoading: busesLoading,
    error: busesError,
    refetch: refetchBuses
  } = useQuery({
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
  const { data: liveLocations = [], refetch: refetchLocations } = useQuery({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor),
    enabled: !!actor && !actorFetching,
    refetchInterval: 3e3
  });
  const bus = buses.find((b) => b.id === busId);
  const route = bus ? routes.find((r) => r.id === bus.route_id) : void 0;
  const location = liveLocations.find((l) => l.bus_id === busId);
  const sortedStops = route ? [...route.stops].sort((a, b) => Number(a.order) - Number(b.order)) : [];
  const mapBuses = bus ? [
    {
      id: bus.id,
      license_plate: bus.license_plate,
      model: bus.model,
      location,
      route
    }
  ] : [];
  const mapCenter = location ? [location.lat, location.lng] : [22.5726, 88.3639];
  reactExports.useEffect(() => {
    if (!actor || !bus || !location || !route) {
      setEta(null);
      setNearestStop(null);
      return;
    }
    const busId2 = bus.id;
    const lat = location.lat;
    const lng = location.lng;
    const firstStop = route.stops[0];
    async function loadEtaData() {
      if (!actor) return;
      setEtaLoading(true);
      try {
        const [etaResult, stopResult] = await Promise.allSettled([
          firstStop ? calculateEta(actor, busId2, firstStop.id) : Promise.reject("no stop"),
          getNearestBusStop(actor, lat, lng)
        ]);
        if (etaResult.status === "fulfilled") setEta(etaResult.value);
        if (stopResult.status === "fulfilled") setNearestStop(stopResult.value);
      } finally {
        setEtaLoading(false);
      }
    }
    loadEtaData();
  }, [bus, location, route, actor]);
  const etaMinutes = eta ? Math.max(0, Math.round(Number(eta.eta_seconds) / 60)) : null;
  const compassDir = location && nearestStop ? getCompassDirection(
    haversineBearing(
      location.lat,
      location.lng,
      nearestStop.stop.lat,
      nearestStop.stop.lng
    )
  ) : null;
  if (busesLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: UserRole.user, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Bus Detail", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-4 lg:p-6 space-y-4",
        "data-ocid": "bus_detail.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-64 rounded-md" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-4 lg:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-80 w-full rounded-xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-xl" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full rounded-xl" })
            ] })
          ] })
        ]
      }
    ) }) });
  }
  if (busesError || !bus) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: UserRole.user, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Bus Detail", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 lg:p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      ErrorCard,
      {
        title: !bus ? "Bus not found" : "Failed to load bus",
        message: !bus ? `No bus with ID "${busId}" exists in the system.` : "Could not load bus data. Please try again.",
        onRetry: refetchBuses
      }
    ) }) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: UserRole.user, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: `Bus ${bus.license_plate}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "nav",
      {
        className: "flex items-center gap-1.5 text-sm text-muted-foreground",
        "aria-label": "Breadcrumb",
        "data-ocid": "bus_detail.breadcrumb",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/passenger",
              className: "flex items-center gap-1 hover:text-foreground transition-colors",
              "data-ocid": "bus_detail.breadcrumb.home_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "h-3.5 w-3.5" }),
                "Home"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/passenger/search",
              className: "flex items-center gap-1 hover:text-foreground transition-colors",
              "data-ocid": "bus_detail.breadcrumb.search_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-3.5 w-3.5" }),
                "Search"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: bus.license_plate })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: bus.license_plate }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: bus.model })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: bus.status }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "ghost",
            size: "icon",
            className: "h-8 w-8",
            onClick: () => {
              refetchBuses();
              refetchLocations();
            },
            "aria-label": "Refresh bus data",
            "data-ocid": "bus_detail.refresh_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-5 lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl border border-border bg-card p-3 shadow-sm",
          "data-ocid": "bus_detail.map_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-semibold text-foreground", children: "Live Position" }),
              location ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" }),
                "Live"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs text-muted-foreground",
                  children: "No GPS"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[340px] lg:h-[420px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              MapWrapper,
              {
                buses: mapBuses,
                center: mapCenter,
                zoom: 15,
                height: "100%"
              }
            ) }),
            location && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-2 text-center text-xs text-muted-foreground font-mono", children: [
              location.lat.toFixed(5),
              ", ",
              location.lng.toFixed(5)
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "bus_detail.info_panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-sm text-foreground", children: "Bus Information" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              InfoRow,
              {
                icon: Bus,
                label: "Bus ID",
                value: `${bus.id.slice(0, 12)}…`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              InfoRow,
              {
                icon: Navigation,
                label: "License Plate",
                value: bus.license_plate
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(InfoRow, { icon: Wrench, label: "Model", value: bus.model }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              InfoRow,
              {
                icon: Users,
                label: "Capacity",
                value: `${bus.capacity.toString()} passengers`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              InfoRow,
              {
                icon: Clock,
                label: "Year",
                value: bus.manufacture_year.toString()
              }
            )
          ] }) })
        ] }),
        route ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-sm text-foreground flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Route ",
              route.route_number
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "text-xs font-normal",
                children: [
                  route.stops.length,
                  " stops"
                ]
              }
            )
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3.5 w-3.5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: route.destination })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollArea, { className: "max-h-[220px] pr-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pr-1", children: sortedStops.map((stop, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              StopItem,
              {
                stop,
                index: idx,
                isFirst: idx === 0,
                isLast: idx === sortedStops.length - 1
              },
              stop.id
            )) }) })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated border-dashed", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-4 pb-4 text-center text-sm text-muted-foreground", children: "No route assigned to this bus" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-sm text-foreground", children: "Live Status" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 space-y-3", children: etaLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between rounded-lg bg-muted/40 px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-accent" }),
                "ETA to next stop"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl font-bold text-foreground", children: etaMinutes !== null ? `${etaMinutes} min` : "—" })
            ] }),
            nearestStop ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 px-4 py-3 space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground uppercase tracking-wide flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 text-accent" }),
                "Nearest Stop"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: nearestStop.stop.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: nearestStop.distance_metres < 1e3 ? `${Math.round(nearestStop.distance_metres)} m` : `${(nearestStop.distance_metres / 1e3).toFixed(1)} km` }),
                compassDir && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Compass, { className: "h-3 w-3" }),
                  compassDir
                ] })
              ] })
            ] }) : location ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-2", children: "Nearest stop data unavailable" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center py-2", children: "Bus location not broadcasting" })
          ] }) })
        ] })
      ] })
    ] })
  ] }) }) });
}
export {
  BusDetail as default
};
