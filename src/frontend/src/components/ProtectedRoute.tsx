/**
 * components/ProtectedRoute.tsx
 * Route wrapper that enforces authentication and optional role gating.
 * Redirects to /login if unauthenticated, or to the correct dashboard
 * if the user's role doesn't match the required role.
 */

import { Navigate } from "@tanstack/react-router";
import { useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";
import { LoadingSpinner } from "./LoadingSpinner";

interface ProtectedRouteProps {
  /** Required role to access this route */
  requiredRole?: UserRole;
  children: React.ReactNode;
}

/** Where each role should land by default */
const ROLE_HOME: Record<UserRole, string> = {
  [UserRole.admin]: "/admin",
  [UserRole.user]: "/passenger",
  [UserRole.guest]: "/login",
};

/**
 * ProtectedRoute — wraps children with auth + role checks.
 * Shows spinner while auth is initializing.
 */
export function ProtectedRoute({
  requiredRole,
  children,
}: ProtectedRouteProps) {
  const { isAuthenticated, isInitializing, isRoleLoading, role } = useAuth();

  // Wait for auth client to restore session from IndexedDB
  if (isInitializing || isRoleLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <LoadingSpinner label="Loading…" size="lg" />
      </div>
    );
  }

  // Not authenticated → send to login
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  // Role mismatch → redirect to correct dashboard
  if (requiredRole && role !== requiredRole) {
    const home = ROLE_HOME[role] ?? "/login";
    return <Navigate to={home} />;
  }

  return <>{children}</>;
}
