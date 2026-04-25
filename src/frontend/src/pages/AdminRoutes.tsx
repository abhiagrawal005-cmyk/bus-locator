/**
 * pages/AdminRoutes.tsx
 * Full CRUD management for bus routes.
 * AddEditRouteModal includes route number, destination and a dynamic stops list.
 * Each stop has name, latitude, and longitude fields; stops are numbered in order.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { MapPin, Pencil, Plus, Route as RouteIcon, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useId, useState } from "react";
import { ConfirmModal } from "../components/ConfirmModal";
import { ErrorCard } from "../components/ErrorCard";
import { Layout } from "../components/Layout";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { toastError, toastSuccess } from "../hooks/use-toast";
import { useBackendActor } from "../hooks/useBackendActor";
import {
  createRoute,
  deleteRoute,
  fetchRoutes,
  updateRoute,
} from "../services/busService";
import { UserRole } from "../types";
import type { Route, RouteStop } from "../types";

// ─── Form types ───────────────────────────────────────────────────────────────

interface RouteForm {
  route_number: string;
  destination: string;
}

interface StopDraft {
  /** Client-side key for list rendering */
  key: string;
  name: string;
  lat: string;
  lng: string;
}

const DEFAULT_FORM: RouteForm = { route_number: "", destination: "" };

// ─── Route form modal ─────────────────────────────────────────────────────────

/**
 * RouteFormDialog — modal for creating or editing a route.
 * Includes a dynamic stops list where the admin can add/remove stops with lat/lng.
 */
function RouteFormDialog({
  open,
  onClose,
  existing,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  existing?: Route;
  onSave: (form: RouteForm, stops: StopDraft[]) => Promise<void>;
}) {
  const uid = useId();

  const [form, setForm] = useState<RouteForm>(() =>
    existing
      ? {
          route_number: existing.route_number,
          destination: existing.destination,
        }
      : DEFAULT_FORM,
  );

  const [stops, setStops] = useState<StopDraft[]>(() =>
    existing
      ? existing.stops.map((s) => ({
          key: s.id,
          name: s.name,
          lat: s.lat.toString(),
          lng: s.lng.toString(),
        }))
      : [],
  );

  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Partial<RouteForm>>({});

  const setField = (k: keyof RouteForm, v: string) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  // ─── Stop helpers ─────────────────────────────────────────────────────────

  const addStop = () => {
    setStops((prev) => [
      ...prev,
      { key: `${Date.now()}`, name: "", lat: "", lng: "" },
    ]);
  };

  const removeStop = (key: string) =>
    setStops((prev) => prev.filter((s) => s.key !== key));

  const setStopField = (
    key: string,
    field: keyof Omit<StopDraft, "key">,
    val: string,
  ) =>
    setStops((prev) =>
      prev.map((s) => (s.key === key ? { ...s, [field]: val } : s)),
    );

  // ─── Submit ────────────────────────────────────────────────────────────────

  const validate = (): boolean => {
    const next: Partial<RouteForm> = {};
    if (!form.route_number.trim())
      next.route_number = "Route number is required";
    if (!form.destination.trim()) next.destination = "Destination is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await onSave(form, stops);
      onClose();
    } catch {
      // parent handles toast
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="flex max-h-[90vh] flex-col sm:max-w-lg"
        data-ocid="route_form.dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display">
            {existing ? "Edit Route" : "Add New Route"}
          </DialogTitle>
        </DialogHeader>

        <form
          id={`route-form-${uid}`}
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col gap-4 overflow-y-auto pr-1"
        >
          {/* Route number */}
          <div className="space-y-1.5">
            <Label htmlFor={`${uid}-rn`}>Route Number *</Label>
            <Input
              id={`${uid}-rn`}
              value={form.route_number}
              onChange={(e) => setField("route_number", e.target.value)}
              placeholder="e.g. 12A"
              aria-invalid={!!errors.route_number}
              data-ocid="route_form.route_number_input"
            />
            {errors.route_number && (
              <p
                className="text-xs text-destructive"
                data-ocid="route_form.route_number_input.field_error"
              >
                {errors.route_number}
              </p>
            )}
          </div>

          {/* Destination */}
          <div className="space-y-1.5">
            <Label htmlFor={`${uid}-dest`}>Destination *</Label>
            <Input
              id={`${uid}-dest`}
              value={form.destination}
              onChange={(e) => setField("destination", e.target.value)}
              placeholder="e.g. Esplanade"
              aria-invalid={!!errors.destination}
              data-ocid="route_form.destination_input"
            />
            {errors.destination && (
              <p
                className="text-xs text-destructive"
                data-ocid="route_form.destination_input.field_error"
              >
                {errors.destination}
              </p>
            )}
          </div>

          {/* Stops list */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Stops ({stops.length})</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-7 gap-1.5 text-xs"
                onClick={addStop}
                data-ocid="route_form.add_stop_button"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Stop
              </Button>
            </div>

            {stops.length === 0 && (
              <p className="rounded-lg border border-dashed border-border bg-muted/20 py-4 text-center text-xs text-muted-foreground">
                No stops yet — click "Add Stop" to build the route
              </p>
            )}

            <div className="space-y-2" data-ocid="route_form.stops_list">
              {stops.map((stop, idx) => (
                <motion.div
                  key={stop.key}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg border border-border bg-muted/20 p-3"
                  data-ocid={`route_form.stop.item.${idx + 1}`}
                >
                  {/* Stop header */}
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeStop(stop.key)}
                      className="text-muted-foreground transition-colors hover:text-destructive"
                      aria-label={`Remove stop ${idx + 1}`}
                      data-ocid={`route_form.stop.remove_button.${idx + 1}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Stop fields */}
                  <div className="space-y-2">
                    <Input
                      value={stop.name}
                      onChange={(e) =>
                        setStopField(stop.key, "name", e.target.value)
                      }
                      placeholder={`Stop ${idx + 1} name`}
                      className="h-8 text-xs"
                      data-ocid={`route_form.stop.name_input.${idx + 1}`}
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        value={stop.lat}
                        onChange={(e) =>
                          setStopField(stop.key, "lat", e.target.value)
                        }
                        placeholder="Latitude"
                        type="number"
                        step="any"
                        className="h-8 text-xs font-mono"
                        data-ocid={`route_form.stop.lat_input.${idx + 1}`}
                      />
                      <Input
                        value={stop.lng}
                        onChange={(e) =>
                          setStopField(stop.key, "lng", e.target.value)
                        }
                        placeholder="Longitude"
                        type="number"
                        step="any"
                        className="h-8 text-xs font-mono"
                        data-ocid={`route_form.stop.lng_input.${idx + 1}`}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </form>

        <DialogFooter className="pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            data-ocid="route_form.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form={`route-form-${uid}`}
            disabled={saving}
            data-ocid="route_form.submit_button"
          >
            {saving ? "Saving…" : existing ? "Save changes" : "Add Route"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

/**
 * AdminRoutes — route management page.
 * Lists all routes as cards with stop count and assigned bus count.
 */
export default function AdminRoutes() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Route | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Route | undefined>();

  const enabled = !!actor && !actorFetching;

  const {
    data: routes = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["routes"],
    queryFn: () => fetchRoutes(actor!),
    enabled,
  });

  // ─── Save handler ─────────────────────────────────────────────────────────

  const handleSave = async (form: RouteForm, stopDrafts: StopDraft[]) => {
    if (!actor) return;

    // Convert stop drafts to RouteStop records
    const stops: RouteStop[] = stopDrafts.map((s, i) => ({
      id: s.key,
      name: s.name.trim() || `Stop ${i + 1}`,
      lat: Number.isFinite(Number.parseFloat(s.lat))
        ? Number.parseFloat(s.lat)
        : 0,
      lng: Number.isFinite(Number.parseFloat(s.lng))
        ? Number.parseFloat(s.lng)
        : 0,
      order: BigInt(i),
    }));

    try {
      if (editTarget) {
        await updateRoute(actor, {
          id: editTarget.id,
          route_number: form.route_number,
          destination: form.destination,
          stops,
        });
        toastSuccess("Route updated successfully");
      } else {
        await createRoute(actor, {
          route_number: form.route_number,
          destination: form.destination,
          stops,
        });
        toastSuccess("Route created successfully");
      }
      queryClient.invalidateQueries({ queryKey: ["routes"] });
      setEditTarget(undefined);
    } catch (e) {
      toastError("Failed to save route", String(e));
      throw e;
    }
  };

  // ─── Delete handler ────────────────────────────────────────────────────────

  const handleDelete = async () => {
    if (!actor || !deleteTarget) return;
    try {
      await deleteRoute(actor, deleteTarget.id);
      toastSuccess(`Route ${deleteTarget.route_number} deleted`);
      queryClient.invalidateQueries({ queryKey: ["routes"] });
    } catch (e) {
      toastError("Failed to delete route", String(e));
    } finally {
      setDeleteTarget(undefined);
    }
  };

  const openAdd = () => {
    setEditTarget(undefined);
    setFormOpen(true);
  };

  const openEdit = (route: Route) => {
    setEditTarget(route);
    setFormOpen(true);
  };

  return (
    <ProtectedRoute requiredRole={UserRole.admin}>
      <Layout title="Routes">
        <div className="space-y-5 p-4 lg:p-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Route Management
              </h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {routes.length} route{routes.length !== 1 ? "s" : ""} configured
              </p>
            </div>
            <Button
              onClick={openAdd}
              className="gap-2"
              data-ocid="admin.add_route_button"
            >
              <Plus className="h-4 w-4" />
              Add Route
            </Button>
          </div>

          {/* Content */}
          {isLoading ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {(["r1", "r2", "r3"] as const).map((k) => (
                <Skeleton key={k} className="h-36 rounded-xl" />
              ))}
            </div>
          ) : error ? (
            <ErrorCard message="Failed to load routes" onRetry={refetch} />
          ) : routes.length === 0 ? (
            <Card data-ocid="admin.routes.empty_state">
              <CardContent className="flex flex-col items-center justify-center gap-4 py-16">
                <RouteIcon className="h-10 w-10 text-muted-foreground" />
                <div className="text-center">
                  <p className="font-display font-semibold text-foreground">
                    No routes yet
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Add your first route to assign buses
                  </p>
                </div>
                <Button
                  onClick={openAdd}
                  className="gap-2"
                  data-ocid="admin.empty_add_route_button"
                >
                  <Plus className="h-4 w-4" />
                  Add Route
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {routes.map((route, idx) => (
                <motion.div
                  key={route.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card
                    className="card-elevated flex flex-col transition-smooth hover:border-primary/30"
                    data-ocid={`admin.routes.item.${idx + 1}`}
                  >
                    <CardContent className="flex flex-1 flex-col gap-3 p-4">
                      {/* Route header */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10">
                            <RouteIcon className="h-4 w-4 text-accent" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-display text-sm font-semibold text-foreground">
                              Route {route.route_number}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              → {route.destination}
                            </p>
                          </div>
                        </div>
                        <Badge
                          variant="secondary"
                          className="flex-shrink-0 text-xs"
                        >
                          {route.stops.length} stop
                          {route.stops.length !== 1 ? "s" : ""}
                        </Badge>
                      </div>

                      {/* Stops preview (first 3) */}
                      {route.stops.length > 0 && (
                        <div className="space-y-1 rounded-md bg-muted/30 p-2">
                          {route.stops.slice(0, 3).map((stop) => (
                            <div
                              key={stop.id}
                              className="flex items-center gap-1.5 text-xs text-muted-foreground"
                            >
                              <MapPin className="h-3 w-3 flex-shrink-0 text-primary/60" />
                              <span className="truncate">{stop.name}</span>
                            </div>
                          ))}
                          {route.stops.length > 3 && (
                            <p className="pl-4 text-xs text-muted-foreground">
                              +{route.stops.length - 3} more stop
                              {route.stops.length - 3 !== 1 ? "s" : ""}
                            </p>
                          )}
                        </div>
                      )}

                      {/* Actions */}
                      <div className="mt-auto flex items-center gap-1.5 border-t border-border pt-3">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 gap-1.5 text-xs"
                          onClick={() => openEdit(route)}
                          data-ocid={`admin.routes.edit_button.${idx + 1}`}
                        >
                          <Pencil className="h-3 w-3" />
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 gap-1.5 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => setDeleteTarget(route)}
                          data-ocid={`admin.routes.delete_button.${idx + 1}`}
                        >
                          <Trash2 className="h-3 w-3" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Add / Edit dialog */}
        <RouteFormDialog
          open={formOpen}
          onClose={() => {
            setFormOpen(false);
            setEditTarget(undefined);
          }}
          existing={editTarget}
          onSave={handleSave}
        />

        {/* Delete confirm */}
        <ConfirmModal
          open={!!deleteTarget}
          onOpenChange={(o) => !o && setDeleteTarget(undefined)}
          title={`Delete Route ${deleteTarget?.route_number ?? ""}?`}
          description="This will remove the route. Buses assigned to it will need to be reassigned."
          confirmLabel="Delete"
          destructive
          onConfirm={handleDelete}
        />
      </Layout>
    </ProtectedRoute>
  );
}
