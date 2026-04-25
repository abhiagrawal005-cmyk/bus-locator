/**
 * pages/Login.tsx
 * Internet Identity login page for the Bus Locator System.
 * Shows app branding, login button, and a role selector after login.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { Bus, Loader2, Shield, Truck, User } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";

/**
 * "driver" is a UI-only intent — not a first-class enum variant in the auth extension.
 * Tracked separately so the Driver card can be selected and routed correctly.
 */
type SelectedRole = UserRole | "driver";

// ─── Role option card ─────────────────────────────────────────────────────────

interface RoleOptionProps {
  role: SelectedRole;
  label: string;
  description: string;
  icon: React.ElementType;
  selected: boolean;
  onSelect: () => void;
  colorClass: string;
  ocid: string;
}

function RoleOption({
  label,
  description,
  icon: Icon,
  selected,
  onSelect,
  colorClass,
  ocid,
}: RoleOptionProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      data-ocid={ocid}
      className={[
        "w-full rounded-lg border-2 p-4 text-left transition-smooth",
        selected
          ? "border-primary bg-primary/5 shadow-sm"
          : "border-border bg-card hover:border-primary/40 hover:bg-muted/40",
      ].join(" ")}
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-lg ${colorClass}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-display font-semibold text-foreground text-sm">
              {label}
            </p>
            {selected && (
              <Badge className="bg-primary/15 text-primary border-primary/20 text-xs">
                Selected
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        </div>
      </div>
    </button>
  );
}

// ─── Role config ──────────────────────────────────────────────────────────────

const ROLE_OPTIONS: {
  role: SelectedRole;
  label: string;
  description: string;
  icon: React.ElementType;
  colorClass: string;
  ocid: string;
}[] = [
  {
    role: UserRole.user,
    label: "Passenger",
    description: "Track live bus positions and view ETAs",
    icon: User,
    colorClass: "bg-primary/10 text-primary",
    ocid: "login.role_passenger",
  },
  {
    role: UserRole.admin,
    label: "Administrator",
    description: "Manage buses, routes, and drivers",
    icon: Shield,
    colorClass: "bg-destructive/10 text-destructive",
    ocid: "login.role_admin",
  },
  {
    role: "driver" as const,
    label: "Driver",
    description: "Send live GPS updates for your assigned bus",
    icon: Truck,
    colorClass: "bg-accent/10 text-accent",
    ocid: "login.role_driver",
  },
];

// ─── Login page ───────────────────────────────────────────────────────────────

/**
 * Login — branding + II login + role selector post-login.
 */
export default function Login() {
  const {
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    isRoleLoading,
    role,
    login,
    assignRole,
  } = useAuth();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState<SelectedRole>(UserRole.user);
  const [isAssigning, setIsAssigning] = useState(false);

  // Redirect if already authenticated and has a non-guest role
  useEffect(() => {
    if (isAuthenticated && !isRoleLoading && role !== UserRole.guest) {
      const dest = role === UserRole.admin ? "/admin" : "/passenger";
      navigate({ to: dest });
    }
  }, [isAuthenticated, isRoleLoading, role, navigate]);

  const handleRoleConfirm = async () => {
    setIsAssigning(true);
    try {
      // Driver is UI-only — assign the 'user' role in auth but navigate to /driver
      const authRole = selectedRole === "driver" ? UserRole.user : selectedRole;
      await assignRole(authRole);
      const dest =
        selectedRole === "driver"
          ? "/driver"
          : selectedRole === UserRole.admin
            ? "/admin"
            : "/passenger";
      navigate({ to: dest });
    } finally {
      setIsAssigning(false);
    }
  };

  const showRoleSelector =
    isAuthenticated && !isRoleLoading && role === UserRole.guest;

  return (
    <div className="flex min-h-screen bg-background">
      {/* ── Left panel — branding ───────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-1/2 flex-col bg-primary relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-primary-foreground/5" />
        <div className="absolute bottom-10 -left-10 h-60 w-60 rounded-full bg-primary-foreground/5" />
        <div className="absolute top-1/3 right-10 h-40 w-40 rounded-full bg-accent/20" />

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-12 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex h-24 w-24 items-center justify-center rounded-2xl bg-primary-foreground/10 shadow-lg backdrop-blur-sm"
          >
            <Bus className="h-12 w-12 text-primary-foreground" />
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="font-display text-4xl font-bold text-primary-foreground"
          >
            Bus Locator
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-3 text-lg text-primary-foreground/70 max-w-sm"
          >
            Real-time bus tracking for smarter city transit
          </motion.p>

          {/* Feature list */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="mt-12 grid gap-4 w-full max-w-xs"
          >
            {[
              { icon: "📍", text: "Live GPS tracking" },
              { icon: "⏱️", text: "Estimated arrival times" },
              { icon: "🗺️", text: "Interactive map view" },
              { icon: "🚌", text: "Real-time bus status" },
            ].map((f) => (
              <div
                key={f.text}
                className="flex items-center gap-3 text-primary-foreground/80"
              >
                <span className="text-xl">{f.icon}</span>
                <span className="text-sm">{f.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Right panel — login form ─────────────────────────────────────── */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        {/* Mobile branding */}
        <div className="mb-8 flex flex-col items-center lg:hidden">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary shadow-md">
            <Bus className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Bus Locator
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Live Tracking System
          </p>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-sm"
        >
          {!isAuthenticated ? (
            /* ── Step 1: Login ──────────────────────────────────────────── */
            <div className="rounded-xl border border-border bg-card p-8 shadow-md">
              <h2 className="font-display text-xl font-bold text-foreground">
                Welcome back
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Sign in with Internet Identity to continue
              </p>

              <Button
                className="mt-8 w-full gap-2 font-semibold"
                size="lg"
                onClick={login}
                disabled={isInitializing || isLoggingIn}
                data-ocid="login.login_button"
              >
                {isInitializing || isLoggingIn ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {isInitializing ? "Initializing…" : "Opening II…"}
                  </>
                ) : (
                  <>
                    <Shield className="h-4 w-4" />
                    Sign in with Internet Identity
                  </>
                )}
              </Button>

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Secure, passwordless login via the Internet Computer
              </p>
            </div>
          ) : showRoleSelector ? (
            /* ── Step 2: Role selector ──────────────────────────────────── */
            <div className="rounded-xl border border-border bg-card p-8 shadow-md">
              <h2 className="font-display text-xl font-bold text-foreground">
                Choose your role
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Select how you'll use the Bus Locator system
              </p>

              <div className="mt-6 space-y-3">
                {ROLE_OPTIONS.map((opt) => (
                  <RoleOption
                    key={String(opt.role)}
                    {...opt}
                    selected={selectedRole === opt.role}
                    onSelect={() => setSelectedRole(opt.role)}
                  />
                ))}
              </div>

              <Button
                className="mt-6 w-full font-semibold"
                size="lg"
                onClick={handleRoleConfirm}
                disabled={isAssigning}
                data-ocid="login.confirm_role_button"
              >
                {isAssigning ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Setting up…
                  </>
                ) : (
                  `Continue as ${ROLE_OPTIONS.find((o) => o.role === selectedRole)?.label ?? "Passenger"}`
                )}
              </Button>
            </div>
          ) : (
            /* ── Loading ────────────────────────────────────────────────── */
            <div className="flex flex-col items-center gap-3 text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm">Redirecting…</p>
            </div>
          )}
        </motion.div>

        {/* Branding footer */}
        <p className="mt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              window.location.hostname,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground transition-colors"
          >
            Built with caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
