/**
 * pages/AdminBuses.tsx
 * Full CRUD management for buses — list, add, edit, delete, assign routes.
 * AddEditBusModal includes all bus fields + route assignment.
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Bus as BusIcon, Pencil, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { ConfirmModal } from "../components/ConfirmModal";
import { ErrorCard } from "../components/ErrorCard";
import { Layout } from "../components/Layout";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { StatusBadge } from "../components/StatusBadge";
import { toastError, toastSuccess } from "../hooks/use-toast";
import { useBackendActor } from "../hooks/useBackendActor";
import {
  assignBusToRoute,
  createBus,
  deleteBus,
  fetchBuses,
  fetchRoutes,
  updateBus,
  updateBusStatus,
} from "../services/busService";
import { BusStatus, UserRole } from "../types";
import type { Bus, Route } from "../types";

// ─── Form state ───────────────────────────────────────────────────────────────

interface BusForm {
  license_plate: string;
  model: string;
  capacity: string;
  manufacture_year: string;
  status: BusStatus;
  route_id: string;
}

const DEFAULT_FORM: BusForm = {
  license_plate: "",
  model: "",
  capacity: "40",
  manufacture_year: "2020",
  status: BusStatus.OffDuty,
  route_id: "",
};

// ─── Add / Edit bus modal ─────────────────────────────────────────────────────

/**
 * BusFormDialog — modal for creating or editing a bus record.
 * Includes all fields: license plate, model, capacity, year, status, route.
 */
function BusFormDialog({
  open,
  onClose,
  existing,
  routes,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  existing?: Bus;
  routes: Route[];
  onSave: (form: BusForm) => Promise<void>;
}) {
  const [form, setForm] = useState<BusForm>(() =>
    existing
      ? {
          license_plate: existing.license_plate,
          model: existing.model,
          capacity: existing.capacity.toString(),
          manufacture_year: existing.manufacture_year.toString(),
          status: existing.status,
          route_id: existing.route_id ?? "",
        }
      : DEFAULT_FORM,
  );
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof BusForm, string>>>(
    {},
  );

  const set = (k: keyof BusForm, v: string) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof BusForm, string>> = {};
    if (!form.license_plate.trim())
      next.license_plate = "License plate is required";
    if (!form.model.trim()) next.model = "Model is required";
    if (!form.capacity || Number(form.capacity) < 1)
      next.capacity = "Enter a valid capacity";
    if (!form.manufacture_year || Number(form.manufacture_year) < 2000)
      next.manufacture_year = "Enter a year ≥ 2000";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch {
      // parent handles error toast
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-ocid="bus_form.dialog">
        <DialogHeader>
          <DialogTitle className="font-display">
            {existing ? "Edit Bus" : "Add New Bus"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row: plate + model */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="bf-plate">License Plate *</Label>
              <Input
                id="bf-plate"
                value={form.license_plate}
                onChange={(e) => set("license_plate", e.target.value)}
                placeholder="WB 01 AB 1234"
                aria-invalid={!!errors.license_plate}
                data-ocid="bus_form.plate_input"
              />
              {errors.license_plate && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="bus_form.plate_input.field_error"
                >
                  {errors.license_plate}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="bf-model">Model *</Label>
              <Input
                id="bf-model"
                value={form.model}
                onChange={(e) => set("model", e.target.value)}
                placeholder="Tata Starbus"
                aria-invalid={!!errors.model}
                data-ocid="bus_form.model_input"
              />
              {errors.model && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="bus_form.model_input.field_error"
                >
                  {errors.model}
                </p>
              )}
            </div>
          </div>

          {/* Row: capacity + year */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="bf-cap">Capacity *</Label>
              <Input
                id="bf-cap"
                type="number"
                min={1}
                value={form.capacity}
                onChange={(e) => set("capacity", e.target.value)}
                aria-invalid={!!errors.capacity}
                data-ocid="bus_form.capacity_input"
              />
              {errors.capacity && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="bus_form.capacity_input.field_error"
                >
                  {errors.capacity}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="bf-year">Year *</Label>
              <Input
                id="bf-year"
                type="number"
                min={2000}
                max={new Date().getFullYear() + 1}
                value={form.manufacture_year}
                onChange={(e) => set("manufacture_year", e.target.value)}
                aria-invalid={!!errors.manufacture_year}
                data-ocid="bus_form.year_input"
              />
              {errors.manufacture_year && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="bus_form.year_input.field_error"
                >
                  {errors.manufacture_year}
                </p>
              )}
            </div>
          </div>

          {/* Status */}
          <div className="space-y-1.5">
            <Label>Status</Label>
            <Select value={form.status} onValueChange={(v) => set("status", v)}>
              <SelectTrigger data-ocid="bus_form.status_select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.values(BusStatus).map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Assign route */}
          <div className="space-y-1.5">
            <Label>Assign Route</Label>
            <Select
              value={form.route_id || "none"}
              onValueChange={(v) => set("route_id", v === "none" ? "" : v)}
            >
              <SelectTrigger data-ocid="bus_form.route_select">
                <SelectValue placeholder="No route assigned" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No route</SelectItem>
                {routes.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.route_number} → {r.destination}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="bus_form.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              data-ocid="bus_form.submit_button"
            >
              {saving ? "Saving…" : existing ? "Save changes" : "Add Bus"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

/**
 * AdminBuses — full fleet management page.
 * Table of all buses with edit, delete, and route assignment actions.
 */
export default function AdminBuses() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Bus | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Bus | undefined>();

  const enabled = !!actor && !actorFetching;

  const {
    data: buses = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor!),
    enabled,
  });

  const { data: routes = [] } = useQuery({
    queryKey: ["routes"],
    queryFn: () => fetchRoutes(actor!),
    enabled,
  });

  const routeMap = new Map(routes.map((r) => [r.id, r]));

  // ─── Save handler ────────────────────────────────────────────────────────────

  const handleSave = async (form: BusForm) => {
    if (!actor) return;
    try {
      if (editTarget) {
        // Update bus fields
        await updateBus(actor, {
          id: editTarget.id,
          license_plate: form.license_plate,
          model: form.model,
          capacity: BigInt(form.capacity),
          manufacture_year: BigInt(form.manufacture_year),
          status: form.status,
          route_id: form.route_id || undefined,
        });
        // Sync route assignment if changed
        if (form.route_id !== (editTarget.route_id ?? "")) {
          await assignBusToRoute(actor, editTarget.id, form.route_id || null);
        }
        toastSuccess("Bus updated successfully");
      } else {
        // Create new bus
        const newBus = await createBus(actor, {
          license_plate: form.license_plate,
          model: form.model,
          capacity: BigInt(form.capacity),
          manufacture_year: BigInt(form.manufacture_year),
        });
        // Assign route if specified
        if (form.route_id) {
          await assignBusToRoute(actor, newBus.id, form.route_id);
        }
        // Set initial status if not OffDuty
        if (form.status !== BusStatus.OffDuty) {
          await updateBusStatus(actor, newBus.id, form.status);
        }
        toastSuccess("Bus added successfully");
      }
      queryClient.invalidateQueries({ queryKey: ["buses"] });
      setEditTarget(undefined);
    } catch (e) {
      toastError("Failed to save bus", String(e));
      throw e;
    }
  };

  // ─── Delete handler ──────────────────────────────────────────────────────────

  const handleDelete = async () => {
    if (!actor || !deleteTarget) return;
    try {
      await deleteBus(actor, deleteTarget.id);
      toastSuccess(`Bus "${deleteTarget.license_plate}" deleted`);
      queryClient.invalidateQueries({ queryKey: ["buses"] });
    } catch (e) {
      toastError("Failed to delete bus", String(e));
    } finally {
      setDeleteTarget(undefined);
    }
  };

  const openAdd = () => {
    setEditTarget(undefined);
    setFormOpen(true);
  };

  const openEdit = (bus: Bus) => {
    setEditTarget(bus);
    setFormOpen(true);
  };

  return (
    <ProtectedRoute requiredRole={UserRole.admin}>
      <Layout title="Fleet Management">
        <div className="space-y-5 p-4 lg:p-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Fleet Management
              </h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {buses.length} bus{buses.length !== 1 ? "es" : ""} registered
              </p>
            </div>
            <Button
              onClick={openAdd}
              className="gap-2"
              data-ocid="admin.add_bus_button"
            >
              <Plus className="h-4 w-4" />
              Add Bus
            </Button>
          </div>

          {/* Content */}
          {isLoading ? (
            <div className="space-y-2">
              {(["b1", "b2", "b3", "b4"] as const).map((k) => (
                <Skeleton key={k} className="h-14 w-full rounded-lg" />
              ))}
            </div>
          ) : error ? (
            <ErrorCard message="Failed to load buses" onRetry={refetch} />
          ) : buses.length === 0 ? (
            <Card data-ocid="admin.buses.empty_state">
              <CardContent className="flex flex-col items-center justify-center gap-4 py-16">
                <BusIcon className="h-10 w-10 text-muted-foreground" />
                <div className="text-center">
                  <p className="font-display font-semibold text-foreground">
                    No buses yet
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Add your first bus to get started
                  </p>
                </div>
                <Button
                  onClick={openAdd}
                  className="gap-2"
                  data-ocid="admin.empty_add_bus_button"
                >
                  <Plus className="h-4 w-4" />
                  Add Bus
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border bg-muted/40">
                    <tr>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                        License Plate
                      </th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                        Model
                      </th>
                      <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground md:table-cell">
                        Capacity
                      </th>
                      <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground md:table-cell">
                        Year
                      </th>
                      <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground lg:table-cell">
                        Route
                      </th>
                      <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                        Status
                      </th>
                      <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {buses.map((bus, idx) => {
                      const route = bus.route_id
                        ? routeMap.get(bus.route_id)
                        : undefined;
                      return (
                        <motion.tr
                          key={bus.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: idx * 0.04 }}
                          className="transition-colors hover:bg-muted/20"
                          data-ocid={`admin.buses.row.${idx + 1}`}
                        >
                          <td className="px-4 py-3 font-medium text-foreground">
                            {bus.license_plate}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {bus.model}
                          </td>
                          <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                            <Badge variant="secondary">
                              {bus.capacity.toString()} seats
                            </Badge>
                          </td>
                          <td className="hidden px-4 py-3 tabular-nums text-muted-foreground md:table-cell">
                            {bus.manufacture_year.toString()}
                          </td>
                          <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                            {route ? (
                              `${route.route_number} → ${route.destination}`
                            ) : (
                              <span className="text-muted-foreground/60">
                                —
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <StatusBadge status={bus.status} />
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-end gap-1.5">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-muted-foreground hover:text-foreground"
                                onClick={() => openEdit(bus)}
                                aria-label={`Edit bus ${bus.license_plate}`}
                                data-ocid={`admin.buses.edit_button.${idx + 1}`}
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-destructive hover:bg-destructive/10 hover:text-destructive"
                                onClick={() => setDeleteTarget(bus)}
                                aria-label={`Delete bus ${bus.license_plate}`}
                                data-ocid={`admin.buses.delete_button.${idx + 1}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Add / Edit dialog */}
        <BusFormDialog
          open={formOpen}
          onClose={() => {
            setFormOpen(false);
            setEditTarget(undefined);
          }}
          existing={editTarget}
          routes={routes}
          onSave={handleSave}
        />

        {/* Delete confirm */}
        <ConfirmModal
          open={!!deleteTarget}
          onOpenChange={(o) => !o && setDeleteTarget(undefined)}
          title={`Delete ${deleteTarget?.license_plate ?? "bus"}?`}
          description="This will permanently remove the bus from the system. This cannot be undone."
          confirmLabel="Delete"
          destructive
          onConfirm={handleDelete}
        />
      </Layout>
    </ProtectedRoute>
  );
}
