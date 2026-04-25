import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DjnQsS75.js";
import { c as createLucideIcon, d as useBackendActor, u as useAuth, e as useQuery, f as BusStatus, U as UserRole, m as motion, b as Badge, a as Button, B as Bus } from "./useAuth-DZo61qYe.js";
import { C as Card, a as CardContent } from "./card-BfrGN9SJ.js";
import { I as Input } from "./input-Cglj2HCg.js";
import { P as ProtectedRoute, L as Layout, S as Search, M as MapPin, R as Route, a as Skeleton, s as seedSampleData, u as ue, f as fetchBuses, b as fetchRoutes, c as fetchLiveLocations } from "./busService-3V0pOdMT.js";
import { E as ErrorCard } from "./ErrorCard-Bu1O2ycL.js";
import { S as StatusBadge } from "./StatusBadge-F48qRAep.js";
import { A as Activity } from "./activity-BjfZo7tc.js";
import { R as RefreshCw } from "./refresh-cw-bus-I7nV.js";
import { N as Navigation } from "./navigation-Fkh2MlaV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$1);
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function StatCard({ title, value, icon: Icon, iconBg, delay }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 18 },
      animate: { opacity: 1, y: 0 },
      transition: { delay, duration: 0.4, ease: "easeOut" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated border-border hover:border-primary/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex items-center gap-4 pt-6 pb-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${iconBg}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-6 w-6" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: value })
        ] })
      ] }) })
    }
  );
}
function FeaturedBusCard({
  bus,
  route,
  location,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.96 },
      animate: { opacity: 1, scale: 1 },
      transition: { delay: index * 0.07, duration: 0.35 },
      "data-ocid": `dashboard.bus.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/passenger/bus/$busId", params: { busId: bus.id }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated border-border hover:border-primary/40 hover:scale-[1.02] transition-all duration-200 cursor-pointer group h-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 pb-4 space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-5 w-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground truncate", children: bus.license_plate }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: bus.model })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: bus.status })
        ] }),
        route ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 px-3 py-2 space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs font-medium text-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "h-3 w-3 text-primary flex-shrink-0" }),
            "Route ",
            route.route_number
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: route.destination })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic", children: "No route assigned" }),
        location && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3 w-3 text-accent flex-shrink-0" }),
          location.lat.toFixed(4),
          ", ",
          location.lng.toFixed(4)
        ] })
      ] }) }) })
    }
  );
}
function PassengerDashboard() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const { roleLabel } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const [seeding, setSeeding] = reactExports.useState(false);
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
  const { data: routes = [], refetch: refetchRoutes } = useQuery({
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
  const activeBuses = buses.filter((b) => b.status !== BusStatus.OffDuty);
  const featuredBuses = buses.slice(0, 6);
  function handleSearch(e) {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate({ to: "/passenger/search", search: q ? { q } : {} });
  }
  async function handleSeedData() {
    if (!actor) return;
    setSeeding(true);
    try {
      const msg = await seedSampleData(actor);
      ue.success("Sample data loaded!", {
        description: msg,
        duration: 5e3
      });
      refetchBuses();
      refetchRoutes();
      refetchLocations();
    } catch (err) {
      ue.error("Failed to seed data", {
        description: err instanceof Error ? err.message : "Unknown error"
      });
    } finally {
      setSeeding(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: UserRole.user, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        className: "relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/90 to-accent/70 px-6 py-8 lg:px-10 lg:py-10 shadow-lg",
        "data-ocid": "dashboard.hero_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pointer-events-none absolute inset-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-12 -top-10 h-48 w-48 rounded-full bg-primary-foreground/5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-8 right-20 h-32 w-32 rounded-full bg-primary-foreground/5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-1/2 top-4 h-1.5 w-24 rounded-full bg-primary-foreground/10" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 space-y-4 max-w-xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-primary-foreground leading-tight", children: "Bus Locator" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "secondary",
                  className: "bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 text-xs",
                  "data-ocid": "dashboard.role_badge",
                  children: roleLabel
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-sm lg:text-base", children: "Track live bus locations, check ETAs, and find your nearest stop — all in one place." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                onSubmit: handleSearch,
                className: "flex gap-2 max-w-md",
                "data-ocid": "dashboard.search_form",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        className: "pl-10 bg-background/90 border-primary-foreground/20 placeholder:text-muted-foreground focus-visible:bg-background",
                        placeholder: "Route number or destination…",
                        value: searchQuery,
                        onChange: (e) => setSearchQuery(e.target.value),
                        "data-ocid": "dashboard.search_input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "submit",
                      variant: "secondary",
                      className: "gap-1.5 shrink-0 bg-primary-foreground/15 text-primary-foreground border border-primary-foreground/20 hover:bg-primary-foreground/25",
                      "data-ocid": "dashboard.search_submit_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-3.5 w-3.5" }),
                        "Search"
                      ]
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  asChild: true,
                  size: "sm",
                  className: "bg-primary-foreground/20 text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/30 gap-1.5",
                  variant: "outline",
                  "data-ocid": "dashboard.view_all_buses_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/passenger/search", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-3.5 w-3.5" }),
                    "View All Buses"
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  asChild: true,
                  size: "sm",
                  className: "bg-primary-foreground/20 text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/30 gap-1.5",
                  variant: "outline",
                  "data-ocid": "dashboard.live_map_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/passenger/map", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5" }),
                    "Live Map"
                  ] })
                }
              )
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 lg:grid-cols-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Total Buses",
          value: busesLoading ? "—" : buses.length,
          icon: Bus,
          iconBg: "bg-primary/10 text-primary",
          delay: 0.05
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Active Buses",
          value: busesLoading ? "—" : activeBuses.length,
          icon: Activity,
          iconBg: "bg-accent/10 text-accent",
          delay: 0.1
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Total Routes",
          value: routes.length,
          icon: Route,
          iconBg: "bg-primary/10 text-primary",
          delay: 0.15
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Live Tracked",
          value: liveLocations.length,
          icon: MapPin,
          iconBg: "bg-accent/10 text-accent",
          delay: 0.2
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold text-foreground", children: "Featured Buses" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Click a card to see full details and live map" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => {
                refetchBuses();
                refetchLocations();
              },
              className: "gap-1.5 text-muted-foreground hover:text-foreground",
              "data-ocid": "dashboard.refresh_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" }),
                "Refresh"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              asChild: true,
              "data-ocid": "dashboard.view_all_link",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/passenger/search", children: "View all →" })
            }
          )
        ] })
      ] }),
      busesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: [1, 2, 3, 4, 5, 6].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 w-full rounded-xl" }, k)) }) : busesError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        ErrorCard,
        {
          message: "Could not load buses from canister",
          onRetry: refetchBuses
        }
      ) : featuredBuses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border py-16 text-center bg-muted/20",
          "data-ocid": "dashboard.buses.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-12 w-12 text-muted-foreground/50" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No buses yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Seed sample data to see buses here" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                onClick: handleSeedData,
                disabled: seeding || !actor,
                className: "gap-2",
                "data-ocid": "dashboard.seed_button_empty",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3.5 w-3.5" }),
                  seeding ? "Seeding…" : "Load Sample Data"
                ]
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: featuredBuses.map((bus, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        FeaturedBusCard,
        {
          bus,
          route: routes.find((r) => r.id === bus.route_id),
          location: liveLocations.find((l) => l.bus_id === bus.id),
          index: idx
        },
        bus.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.4 },
        className: "flex items-center justify-between rounded-xl border border-dashed border-primary/30 bg-primary/5 px-5 py-4",
        "data-ocid": "dashboard.demo_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Demo / Viva Mode" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: "Seed sample buses, routes, drivers and live GPS data" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: handleSeedData,
              disabled: seeding || !actor,
              className: "gap-2 shrink-0 ml-4 border-primary/30 text-primary hover:bg-primary/10",
              "data-ocid": "dashboard.seed_data_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-3.5 w-3.5" }),
                seeding ? "Seeding…" : "Seed Data"
              ]
            }
          )
        ]
      }
    )
  ] }) }) });
}
export {
  PassengerDashboard as default
};
