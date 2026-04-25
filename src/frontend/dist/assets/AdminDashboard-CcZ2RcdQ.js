import { d as useQueryClient, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DjnQsS75.js";
import { c as createLucideIcon, d as useBackendActor, e as useQuery, f as BusStatus, U as UserRole, a as Button, B as Bus, m as motion, b as Badge } from "./useAuth-DZo61qYe.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-BfrGN9SJ.js";
import { h as deleteBus, P as ProtectedRoute, L as Layout, R as Route, U as Users, M as MapPin, a as Skeleton, s as seedSampleData, i as simulateGpsUpdates, f as fetchBuses, b as fetchRoutes, j as fetchDrivers, c as fetchLiveLocations } from "./busService-3V0pOdMT.js";
import { C as ConfirmModal, T as Trash2 } from "./ConfirmModal-DNXBAYfV.js";
import { E as ErrorCard } from "./ErrorCard-Bu1O2ycL.js";
import { M as MapWrapper } from "./MapWrapper-C83bezVq.js";
import { S as StatusBadge } from "./StatusBadge-F48qRAep.js";
import { t as toastSuccess, a as toastError } from "./use-toast-CXWRkZMC.js";
import { C as Cpu } from "./cpu-C7tmAoy_.js";
import { R as RefreshCw } from "./refresh-cw-bus-I7nV.js";
import { A as Activity } from "./activity-BjfZo7tc.js";
import "./index-C_GINp_a.js";
import "./index-Dhh4roSX.js";
import "./index-mW66ZKFh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
];
const SquarePen = createLucideIcon("square-pen", __iconNode);
function StatCard({
  label,
  value,
  icon: Icon,
  colorClass,
  ocid,
  isLoading,
  delay = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated border-border", "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex items-center gap-4 p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${colorClass}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: label }),
          isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mt-1 h-7 w-14" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground", children: value })
        ] })
      ] }) })
    }
  );
}
function BusQuickCard({
  bus,
  route,
  driver,
  index,
  onDelete
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.05 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "flex flex-col overflow-hidden border-border transition-smooth hover:shadow-md",
          "data-ocid": `admin.bus_card.item.${index + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 bg-muted/30 px-4 py-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-4 w-4 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-sm font-semibold leading-tight text-foreground truncate", children: bus.license_plate }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: bus.model })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: bus.status })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-1 flex-col gap-2 p-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { className: "h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "Route:" }),
                route ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-xs truncate max-w-[120px]",
                    children: [
                      route.route_number,
                      " — ",
                      route.destination
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Unassigned" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "Driver:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground truncate", children: driver ? driver.name : "—" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto flex gap-2 border-t border-border pt-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    variant: "outline",
                    size: "sm",
                    className: "flex-1 gap-1.5 text-xs",
                    "data-ocid": `admin.bus_card.edit_button.${index + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin/buses", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "h-3.5 w-3.5" }),
                      "Edit"
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "flex-1 gap-1.5 text-xs text-destructive hover:bg-destructive/10 hover:border-destructive/40 hover:text-destructive",
                    onClick: () => onDelete(bus),
                    "data-ocid": `admin.bus_card.delete_button.${index + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" }),
                      "Delete"
                    ]
                  }
                )
              ] })
            ] })
          ]
        }
      )
    }
  );
}
const REFETCH_INTERVAL = 1e4;
function AdminDashboard() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [isDeleting, setIsDeleting] = reactExports.useState(false);
  const enabled = !!actor && !actorFetching;
  const {
    data: buses = [],
    isLoading: busesLoading,
    error: busesError,
    refetch: refetchBuses
  } = useQuery({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor),
    enabled,
    refetchInterval: REFETCH_INTERVAL
  });
  const { data: routes = [], isLoading: routesLoading } = useQuery({
    queryKey: ["routes"],
    queryFn: () => fetchRoutes(actor),
    enabled,
    refetchInterval: REFETCH_INTERVAL
  });
  const { data: drivers = [], isLoading: driversLoading } = useQuery({
    queryKey: ["drivers"],
    queryFn: () => fetchDrivers(actor),
    enabled,
    refetchInterval: REFETCH_INTERVAL
  });
  const { data: liveLocations = [] } = useQuery({
    queryKey: ["liveLocations"],
    queryFn: () => fetchLiveLocations(actor),
    enabled,
    refetchInterval: REFETCH_INTERVAL
  });
  const activeBusCount = buses.filter(
    (b) => b.status !== BusStatus.OffDuty
  ).length;
  const routeMap = new Map(routes.map((r) => [r.id, r]));
  const locationMap = new Map(liveLocations.map((l) => [l.bus_id, l]));
  const driverByBusId = new Map(
    drivers.filter((d) => d.assigned_bus_id !== void 0).map((d) => [d.assigned_bus_id, d])
  );
  const mapBuses = buses.map((b) => ({
    id: b.id,
    license_plate: b.license_plate,
    model: b.model,
    location: locationMap.get(b.id),
    route: b.route_id ? routeMap.get(b.route_id) : void 0
  }));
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
  const handleConfirmDelete = reactExports.useCallback(async () => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: UserRole.admin, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { title: "Admin Dashboard", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 p-4 lg:p-6", "data-ocid": "admin.dashboard.page", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Admin Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm text-muted-foreground", children: "System overview · auto-refreshes every 10 s" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-2",
              onClick: handleSeed,
              "data-ocid": "admin.seed_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { className: "h-3.5 w-3.5" }),
                "Seed Data"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "gap-2 bg-accent hover:bg-accent/90 text-accent-foreground",
              onClick: handleSimulate,
              "data-ocid": "admin.simulate_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Cpu, { className: "h-3.5 w-3.5" }),
                "Simulate GPS"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              className: "gap-2",
              onClick: () => {
                queryClient.invalidateQueries();
                refetchBuses();
              },
              "data-ocid": "admin.dashboard.refresh_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" }),
                "Refresh"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
          "data-ocid": "admin.stats.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Total Buses",
                value: buses.length,
                icon: Bus,
                colorClass: "bg-primary/10 text-primary",
                ocid: "admin.stat.total_buses",
                isLoading: busesLoading,
                delay: 0.05
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Total Routes",
                value: routes.length,
                icon: Route,
                colorClass: "bg-accent/15 text-accent",
                ocid: "admin.stat.total_routes",
                isLoading: routesLoading,
                delay: 0.1
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Total Drivers",
                value: drivers.length,
                icon: Users,
                colorClass: "bg-muted text-muted-foreground",
                ocid: "admin.stat.total_drivers",
                isLoading: driversLoading,
                delay: 0.15
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              StatCard,
              {
                label: "Active Buses",
                value: activeBusCount,
                icon: Activity,
                colorClass: "bg-destructive/10 text-destructive",
                ocid: "admin.stat.active_buses",
                isLoading: busesLoading,
                delay: 0.2
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.25 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "overflow-hidden border-border shadow-sm",
              "data-ocid": "admin.map.section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "border-b border-border bg-muted/20 px-5 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-primary" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-base font-semibold", children: "Live Bus Positions" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "ml-auto text-xs", children: [
                    liveLocations.length,
                    " tracked"
                  ] })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-[400px] w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapWrapper, { buses: mapBuses, height: "400px" }) }) })
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "admin.buses.section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground", children: "Fleet Overview" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "All buses — quick view" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              size: "sm",
              variant: "outline",
              className: "gap-2",
              "data-ocid": "admin.buses.manage_link",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/buses", children: "Manage Fleet →" })
            }
          )
        ] }),
        busesError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          ErrorCard,
          {
            message: busesError instanceof Error ? busesError.message : "Could not load buses",
            onRetry: () => refetchBuses()
          }
        ) : isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: ["sk1", "sk2", "sk3", "sk4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 rounded-xl" }, k)) }) : buses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border bg-muted/20 py-16 text-center",
            "data-ocid": "admin.buses.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bus, { className: "h-10 w-10 text-muted-foreground/50" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No buses yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Add buses via Fleet Management or seed sample data" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  asChild: true,
                  size: "sm",
                  "data-ocid": "admin.buses.empty_state.add_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin/buses", children: "Add Bus" })
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: buses.map((bus, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          BusQuickCard,
          {
            bus,
            route: bus.route_id ? routeMap.get(bus.route_id) : void 0,
            driver: driverByBusId.get(bus.id),
            index: i,
            onDelete: setDeleteTarget
          },
          bus.id
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmModal,
      {
        open: !!deleteTarget,
        onOpenChange: (open) => !open && setDeleteTarget(null),
        title: "Delete Bus",
        description: deleteTarget ? `Are you sure you want to delete bus "${deleteTarget.license_plate}"? This cannot be undone.` : "",
        confirmLabel: isDeleting ? "Deleting…" : "Delete",
        destructive: true,
        onConfirm: handleConfirmDelete
      }
    )
  ] }) });
}
export {
  AdminDashboard as default
};
