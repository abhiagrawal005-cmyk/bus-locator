/**
 * pages/AdminDrivers.tsx
 * Full CRUD management for drivers — list, add, edit, delete.
 * Drivers are displayed as cards with contact info and assigned bus.
 */

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import { Principal } from "@icp-sdk/core/principal";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CreditCard,
  Mail,
  Pencil,
  Phone,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useId, useState } from "react";
import { ConfirmModal } from "../components/ConfirmModal";
import { ErrorCard } from "../components/ErrorCard";
import { Layout } from "../components/Layout";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { toastError, toastSuccess } from "../hooks/use-toast";
import { useBackendActor } from "../hooks/useBackendActor";
import {
  createDriver,
  deleteDriver,
  fetchBuses,
  fetchDrivers,
  updateDriver,
} from "../services/busService";
import { UserRole } from "../types";
import type { Bus, Driver } from "../types";

// ─── Form state ───────────────────────────────────────────────────────────────

interface DriverForm {
  name: string;
  email: string;
  phone: string;
  license_number: string;
  assigned_bus_id: string;
  /** Principal text (only required on create) */
  identity_text: string;
}

const DEFAULT_FORM: DriverForm = {
  name: "",
  email: "",
  phone: "",
  license_number: "",
  assigned_bus_id: "",
  identity_text: "",
};

// ─── Driver form dialog ───────────────────────────────────────────────────────

/**
 * DriverFormDialog — modal for creating or editing a driver record.
 * Bus assignment uses a dropdown populated from available buses.
 */
function DriverFormDialog({
  open,
  onClose,
  existing,
  buses,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  existing?: Driver;
  buses: Bus[];
  onSave: (form: DriverForm) => Promise<void>;
}) {
  const uid = useId();
  const [form, setForm] = useState<DriverForm>(() =>
    existing
      ? {
          name: existing.name,
          email: existing.email,
          phone: existing.phone,
          license_number: existing.license_number,
          assigned_bus_id: existing.assigned_bus_id ?? "",
          identity_text: existing.identity.toString(),
        }
      : DEFAULT_FORM,
  );
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Partial<DriverForm>>({});

  const set = (k: keyof DriverForm, v: string) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<DriverForm> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!form.license_number.trim())
      next.license_number = "License number is required";
    if (!existing && !form.identity_text.trim())
      next.identity_text = "Principal ID is required";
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
      // parent handles toast
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-ocid="driver_form.dialog">
        <DialogHeader>
          <DialogTitle className="font-display">
            {existing ? "Edit Driver" : "Add New Driver"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name + license */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor={`${uid}-name`}>Full Name *</Label>
              <Input
                id={`${uid}-name`}
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="Rajesh Kumar"
                aria-invalid={!!errors.name}
                data-ocid="driver_form.name_input"
              />
              {errors.name && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="driver_form.name_input.field_error"
                >
                  {errors.name}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`${uid}-lic`}>License No. *</Label>
              <Input
                id={`${uid}-lic`}
                value={form.license_number}
                onChange={(e) => set("license_number", e.target.value)}
                placeholder="WB-2012-1234567"
                aria-invalid={!!errors.license_number}
                data-ocid="driver_form.license_input"
              />
              {errors.license_number && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="driver_form.license_input.field_error"
                >
                  {errors.license_number}
                </p>
              )}
            </div>
          </div>

          {/* Email + phone */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor={`${uid}-email`}>Email</Label>
              <Input
                id={`${uid}-email`}
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="driver@example.com"
                data-ocid="driver_form.email_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`${uid}-phone`}>Phone</Label>
              <Input
                id={`${uid}-phone`}
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                placeholder="+91 9876543210"
                data-ocid="driver_form.phone_input"
              />
            </div>
          </div>

          {/* Principal ID (create only) */}
          {!existing && (
            <div className="space-y-1.5">
              <Label htmlFor={`${uid}-principal`}>Principal ID *</Label>
              <Input
                id={`${uid}-principal`}
                value={form.identity_text}
                onChange={(e) => set("identity_text", e.target.value)}
                placeholder="Paste Internet Identity principal…"
                className="font-mono text-xs"
                aria-invalid={!!errors.identity_text}
                data-ocid="driver_form.identity_input"
              />
              {errors.identity_text && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="driver_form.identity_input.field_error"
                >
                  {errors.identity_text}
                </p>
              )}
            </div>
          )}

          {/* Assign bus */}
          <div className="space-y-1.5">
            <Label>Assign Bus</Label>
            <Select
              value={form.assigned_bus_id || "none"}
              onValueChange={(v) =>
                set("assigned_bus_id", v === "none" ? "" : v)
              }
            >
              <SelectTrigger data-ocid="driver_form.bus_select">
                <SelectValue placeholder="No bus assigned" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No bus assigned</SelectItem>
                {buses.map((b) => (
                  <SelectItem key={b.id} value={b.id}>
                    {b.license_plate} — {b.model}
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
              data-ocid="driver_form.cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={saving}
              data-ocid="driver_form.submit_button"
            >
              {saving ? "Saving…" : existing ? "Save changes" : "Add Driver"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

/**
 * AdminDrivers — driver management page.
 * Renders a responsive card grid with driver info, assigned bus, and CRUD actions.
 */
export default function AdminDrivers() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Driver | undefined>();
  const [deleteTarget, setDeleteTarget] = useState<Driver | undefined>();

  const enabled = !!actor && !actorFetching;

  const {
    data: drivers = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["drivers"],
    queryFn: () => fetchDrivers(actor!),
    enabled,
  });

  const { data: buses = [] } = useQuery({
    queryKey: ["buses"],
    queryFn: () => fetchBuses(actor!),
    enabled,
  });

  const busMap = new Map(buses.map((b) => [b.id, b]));

  // ─── Save handler ────────────────────────────────────────────────────────────

  const handleSave = async (form: DriverForm) => {
    if (!actor) return;
    try {
      if (editTarget) {
        await updateDriver(actor, {
          id: editTarget.id,
          name: form.name,
          email: form.email,
          phone: form.phone,
          license_number: form.license_number,
          assigned_bus_id: form.assigned_bus_id || undefined,
        });
        toastSuccess("Driver updated successfully");
      } else {
        await createDriver(actor, {
          name: form.name,
          email: form.email,
          phone: form.phone,
          license_number: form.license_number,
          identity: Principal.fromText(form.identity_text.trim()),
        });
        toastSuccess("Driver added successfully");
      }
      queryClient.invalidateQueries({ queryKey: ["drivers"] });
      setEditTarget(undefined);
    } catch (e) {
      toastError("Failed to save driver", String(e));
      throw e;
    }
  };

  // ─── Delete handler ──────────────────────────────────────────────────────────

  const handleDelete = async () => {
    if (!actor || !deleteTarget) return;
    try {
      await deleteDriver(actor, deleteTarget.id);
      toastSuccess(`Driver "${deleteTarget.name}" removed`);
      queryClient.invalidateQueries({ queryKey: ["drivers"] });
    } catch (e) {
      toastError("Failed to delete driver", String(e));
    } finally {
      setDeleteTarget(undefined);
    }
  };

  const openAdd = () => {
    setEditTarget(undefined);
    setFormOpen(true);
  };

  const openEdit = (driver: Driver) => {
    setEditTarget(driver);
    setFormOpen(true);
  };

  /** Get initials from a full name */
  const initials = (name: string) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  return (
    <ProtectedRoute requiredRole={UserRole.admin}>
      <Layout title="Drivers">
        <div className="space-y-5 p-4 lg:p-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                Driver Management
              </h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {drivers.length} driver{drivers.length !== 1 ? "s" : ""}{" "}
                registered
              </p>
            </div>
            <Button
              onClick={openAdd}
              className="gap-2"
              data-ocid="admin.add_driver_button"
            >
              <Plus className="h-4 w-4" />
              Add Driver
            </Button>
          </div>

          {/* Content */}
          {isLoading ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {(["d1", "d2", "d3"] as const).map((k) => (
                <Skeleton key={k} className="h-44 rounded-xl" />
              ))}
            </div>
          ) : error ? (
            <ErrorCard message="Failed to load drivers" onRetry={refetch} />
          ) : drivers.length === 0 ? (
            <Card data-ocid="admin.drivers.empty_state">
              <CardContent className="flex flex-col items-center justify-center gap-4 py-16">
                <Users className="h-10 w-10 text-muted-foreground" />
                <div className="text-center">
                  <p className="font-display font-semibold text-foreground">
                    No drivers yet
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Register your first driver
                  </p>
                </div>
                <Button
                  onClick={openAdd}
                  className="gap-2"
                  data-ocid="admin.empty_add_driver_button"
                >
                  <Plus className="h-4 w-4" />
                  Add Driver
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {drivers.map((driver, idx) => {
                const assignedBus = driver.assigned_bus_id
                  ? busMap.get(driver.assigned_bus_id)
                  : undefined;

                return (
                  <motion.div
                    key={driver.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Card
                      className="card-elevated transition-smooth hover:border-primary/30"
                      data-ocid={`admin.drivers.item.${idx + 1}`}
                    >
                      <CardContent className="flex flex-col gap-3 p-4">
                        {/* Driver header */}
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10 flex-shrink-0">
                            <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                              {initials(driver.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="truncate font-display text-sm font-semibold text-foreground">
                              {driver.name}
                            </p>
                            {assignedBus ? (
                              <Badge
                                variant="secondary"
                                className="mt-0.5 text-xs"
                              >
                                {assignedBus.license_plate}
                              </Badge>
                            ) : (
                              <span className="text-xs text-muted-foreground">
                                Unassigned
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Contact info */}
                        <div className="space-y-1.5 text-xs text-muted-foreground">
                          {driver.email && (
                            <div className="flex items-center gap-2">
                              <Mail className="h-3 w-3 flex-shrink-0" />
                              <span className="truncate">{driver.email}</span>
                            </div>
                          )}
                          {driver.phone && (
                            <div className="flex items-center gap-2">
                              <Phone className="h-3 w-3 flex-shrink-0" />
                              <span>{driver.phone}</span>
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <CreditCard className="h-3 w-3 flex-shrink-0" />
                            <span className="font-mono">
                              {driver.license_number}
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1.5 border-t border-border pt-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 gap-1.5 text-xs"
                            onClick={() => openEdit(driver)}
                            data-ocid={`admin.drivers.edit_button.${idx + 1}`}
                          >
                            <Pencil className="h-3 w-3" />
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 gap-1.5 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => setDeleteTarget(driver)}
                            data-ocid={`admin.drivers.delete_button.${idx + 1}`}
                          >
                            <Trash2 className="h-3 w-3" />
                            Remove
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Add / Edit dialog */}
        <DriverFormDialog
          open={formOpen}
          onClose={() => {
            setFormOpen(false);
            setEditTarget(undefined);
          }}
          existing={editTarget}
          buses={buses}
          onSave={handleSave}
        />

        {/* Delete confirm */}
        <ConfirmModal
          open={!!deleteTarget}
          onOpenChange={(o) => !o && setDeleteTarget(undefined)}
          title={`Remove ${deleteTarget?.name ?? "driver"}?`}
          description="This will permanently remove the driver record. Their bus assignment will also be cleared."
          confirmLabel="Remove"
          destructive
          onConfirm={handleDelete}
        />
      </Layout>
    </ProtectedRoute>
  );
}
