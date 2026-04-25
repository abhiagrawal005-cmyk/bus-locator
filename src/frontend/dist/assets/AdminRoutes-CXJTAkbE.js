import { d as useQueryClient, r as reactExports, j as jsxRuntimeExports } from "./index-DjnQsS75.js";
import { d as useBackendActor, e as useQuery, U as UserRole, a as Button, m as motion, b as Badge } from "./useAuth-DZo61qYe.js";
import { C as Card, a as CardContent } from "./card-BfrGN9SJ.js";
import { P as Plus, a as Pencil, D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle, e as DialogFooter } from "./dialog-B0OcZtPF.js";
import { I as Input } from "./input-Cglj2HCg.js";
import { L as Label } from "./label-w1xLZb-n.js";
import { P as ProtectedRoute, L as Layout, a as Skeleton, R as Route, M as MapPin, o as updateRoute, p as createRoute, q as deleteRoute, b as fetchRoutes } from "./busService-3V0pOdMT.js";
import { T as Trash2, C as ConfirmModal } from "./ConfirmModal-DNXBAYfV.js";
import { E as ErrorCard } from "./ErrorCard-Bu1O2ycL.js";
import { t as toastSuccess, a as toastError } from "./use-toast-CXWRkZMC.js";
import "./index-C_GINp_a.js";
import "./index-Dhh4roSX.js";
import "./index-mW66ZKFh.js";
import "./refresh-cw-bus-I7nV.js";
const DEFAULT_FORM = { route_number: "", destination: "" };
function RouteFormDialog({
  open,
  onClose,
  existing,
  onSave
}) {
  const uid = reactExports.useId();
  const [form, setForm] = reactExports.useState(
    () => existing ? {
      route_number: existing.route_number,
      destination: existing.destination
    } : DEFAULT_FORM
  );
  const [stops, setStops] = reactExports.useState(
    () => existing ? existing.stops.map((s) => ({
      key: s.id,
      name: s.name,
      lat: s.lat.toString(),
      lng: s.lng.toString()
    })) : []
  );
  const [saving, setSaving] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  const setField = (k, v) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    setErrors((prev) => ({ ...prev, [k]: void 0 }));
  };
  const addStop = () => {
    setStops((prev) => [
      ...prev,
      { key: `${Date.now()}`, name: "", lat: "", lng: "" }
    ]);
  };
  const removeStop = (key) => setStops((prev) => prev.filter((s) => s.key !== key));
  const setStopField = (key, field, val) => setStops(
    (prev) => prev.map((s) => s.key === key ? { ...s, [field]: val } : s)
  );
  const validate = () => {
    const next = {};
    if (!form.route_number.trim())
      next.route_number = "Route number is required";
    if (!form.destination.trim()) next.destination = "Destination is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await onSave(form, stops);
      onClose();
    } catch {
    } finally {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "flex max-h-[90vh] flex-col sm:max-w-lg",
      "data-ocid": "route_form.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: existing ? "Edit Route" : "Add New Route" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            id: `route-form-${uid}`,
            onSubmit: handleSubmit,
            className: "flex flex-1 flex-col gap-4 overflow-y-auto pr-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `${uid}-rn`, children: "Route Number *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: `${uid}-rn`,
                    value: form.route_number,
                    onChange: (e) => setField("route_number", e.target.value),
                    placeholder: "e.g. 12A",
                    "aria-invalid": !!errors.route_number,
                    "data-ocid": "route_form.route_number_input"
                  }
                ),
                errors.route_number && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "route_form.route_number_input.field_error",
                    children: errors.route_number
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `${uid}-dest`, children: "Destination *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: `${uid}-dest`,
                    value: form.destination,
                    onChange: (e) => setField("destination", e.target.value),
                    placeholder: "e.g. Esplanade",
                    "aria-invalid": !!errors.destination,
                    "data-ocid": "route_form.destination_input"
                  }
                ),
                errors.destination && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "route_form.destination_input.field_error",
                    children: errors.destination
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                    "Stops (",
                    stops.length,
                    ")"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      variant: "outline",
                      size: "sm",
                      className: "h-7 gap-1.5 text-xs",
                      onClick: addStop,
                      "data-ocid": "route_form.add_stop_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5" }),
                        "Add Stop"
                      ]
                    }
                  )
                ] }),
                stops.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rounded-lg border border-dashed border-border bg-muted/20 py-4 text-center text-xs text-muted-foreground", children: 'No stops yet — click "Add Stop" to build the route' }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "route_form.stops_list", children: stops.map((stop, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: -8 },
                    animate: { opacity: 1, y: 0 },
                    className: "rounded-lg border border-border bg-muted/20 p-3",
                    "data-ocid": `route_form.stop.item.${idx + 1}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2 flex items-center justify-between", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary", children: idx + 1 }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => removeStop(stop.key),
                            className: "text-muted-foreground transition-colors hover:text-destructive",
                            "aria-label": `Remove stop ${idx + 1}`,
                            "data-ocid": `route_form.stop.remove_button.${idx + 1}`,
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Input,
                          {
                            value: stop.name,
                            onChange: (e) => setStopField(stop.key, "name", e.target.value),
                            placeholder: `Stop ${idx + 1} name`,
                            className: "h-8 text-xs",
                            "data-ocid": `route_form.stop.name_input.${idx + 1}`
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              value: stop.lat,
                              onChange: (e) => setStopField(stop.key, "lat", e.target.value),
                              placeholder: "Latitude",
                              type: "number",
                              step: "any",
                              className: "h-8 text-xs font-mono",
                              "data-ocid": `route_form.stop.lat_input.${idx + 1}`
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Input,
                            {
                              value: stop.lng,
                              onChange: (e) => setStopField(stop.key, "lng", e.target.value),
                              placeholder: "Longitude",
                              type: "number",
                              step: "any",
                              className: "h-8 text-xs font-mono",
                              "data-ocid": `route_form.stop.lng_input.${idx + 1}`
                            }
                          )
                        ] })
                      ] })
                    ]
                  },
                  stop.key
                )) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "pt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: onClose,
              "data-ocid": "route_form.cancel_button",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "submit",
              form: `route-form-${uid}`,
              disabled: saving,
              "data-ocid": "route_form.submit_button",
              children: saving ? "Saving…" : existing ? "Save changes" : "Add Route"
            }
          )
        ] })
      ]
    }
  ) });
}
function AdminRoutes() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();
  const [formOpen, setFormOpen] = reactExports.useState(false);
  const [editTarget, setEditTarget] = reactExports.useState();
  const [deleteTarget, setDeleteTarget] = reactExports.useState();
  const enabled = !!actor && !actorFetching;
  const {
    data: routes = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ["routes"],
    queryFn: () => fetchRoutes(actor),
    enabled
  });
  const handleSave = async (form, stopDrafts) => {
    if (!actor) return;
    const stops = stopDrafts.map((s, i) => ({
      id: s.key,
      name: s.name.trim() || `Stop ${i + 1}`,
      lat: Number.isFinite(Number.parseFloat(s.lat)) ? Number.parseFloat(s.lat) : 0,
      lng: Number.isFinite(Number.parseFloat(s.lng)) ? Number.parseFloat(s.lng) : 0,
      order: BigInt(i)
    }));
    try {
      if (editTarget) {
        await updateRoute(actor, {
          id: editTarget.id,
          route_number: form.route_number,
          destination: form.destination,
          stops
        });
        toastSuccess("Route updated successfully");
      } else {
        await createRoute(actor, {
          route_number: form.route_number,
          destination: form.destination,
          stops
        });
        toastSuccess("Route created successfully");
      }
      queryClient.invalidateQueries({ queryKey: ["routes"] });
      setEditTarget(void 0);
    } catch (e) {
      toastError("Failed to save route", String(e));
      throw e;
    }
  };
  const handleDelete = async () => {
    if (!actor || !deleteTarget) return;
    try {
      await deleteRoute(actor, deleteTarget.id);
      toastSuccess(`Route ${deleteTarget.route_number} deleted`);
      queryClient.invalidateQueries({ queryKey: ["routes"] });
    } catch (e) {
      toastError("Failed to delete route", String(e));
    } finally {
      setDeleteTarget(void 0);
    }
  };
  const openAdd = () => {
    setEditTarget(void 0);
    setFormOpen(true);
  };
  const openEdit = (route) => {
    setEditTarget(route);
    setFormOpen(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { requiredRole: UserRole.admin, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { title: "Routes", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5 p-4 lg:p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Route Management" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-0.5 text-sm text-muted-foreground", children: [
            routes.length,
            " route",
            routes.length !== 1 ? "s" : "",
            " configured"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openAdd,
            className: "gap-2",
            "data-ocid": "admin.add_route_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "Add Route"
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: ["r1", "r2", "r3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 rounded-xl" }, k)) }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorCard, { message: "Failed to load routes", onRetry: refetch }) : routes.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": "admin.routes.empty_state", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-col items-center justify-center gap-4 py-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { className: "h-10 w-10 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No routes yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Add your first route to assign buses" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openAdd,
            className: "gap-2",
            "data-ocid": "admin.empty_add_route_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              "Add Route"
            ]
          }
        )
      ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3", children: routes.map((route, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: idx * 0.05 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "card-elevated flex flex-col transition-smooth hover:border-primary/30",
              "data-ocid": `admin.routes.item.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-1 flex-col gap-3 p-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { className: "h-4 w-4 text-accent" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-sm font-semibold text-foreground", children: [
                        "Route ",
                        route.route_number
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "truncate text-xs text-muted-foreground", children: [
                        "→ ",
                        route.destination
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      variant: "secondary",
                      className: "flex-shrink-0 text-xs",
                      children: [
                        route.stops.length,
                        " stop",
                        route.stops.length !== 1 ? "s" : ""
                      ]
                    }
                  )
                ] }),
                route.stops.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 rounded-md bg-muted/30 p-2", children: [
                  route.stops.slice(0, 3).map((stop) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-1.5 text-xs text-muted-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 flex-shrink-0 text-primary/60" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: stop.name })
                      ]
                    },
                    stop.id
                  )),
                  route.stops.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "pl-4 text-xs text-muted-foreground", children: [
                    "+",
                    route.stops.length - 3,
                    " more stop",
                    route.stops.length - 3 !== 1 ? "s" : ""
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto flex items-center gap-1.5 border-t border-border pt-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "h-7 gap-1.5 text-xs",
                      onClick: () => openEdit(route),
                      "data-ocid": `admin.routes.edit_button.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "h-3 w-3" }),
                        "Edit"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      variant: "ghost",
                      size: "sm",
                      className: "h-7 gap-1.5 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive",
                      onClick: () => setDeleteTarget(route),
                      "data-ocid": `admin.routes.delete_button.${idx + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }),
                        "Delete"
                      ]
                    }
                  )
                ] })
              ] })
            }
          )
        },
        route.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      RouteFormDialog,
      {
        open: formOpen,
        onClose: () => {
          setFormOpen(false);
          setEditTarget(void 0);
        },
        existing: editTarget,
        onSave: handleSave
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmModal,
      {
        open: !!deleteTarget,
        onOpenChange: (o) => !o && setDeleteTarget(void 0),
        title: `Delete Route ${(deleteTarget == null ? void 0 : deleteTarget.route_number) ?? ""}?`,
        description: "This will remove the route. Buses assigned to it will need to be reassigned.",
        confirmLabel: "Delete",
        destructive: true,
        onConfirm: handleDelete
      }
    )
  ] }) });
}
export {
  AdminRoutes as default
};
