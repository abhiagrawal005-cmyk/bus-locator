/**
 * hooks/useAuth.ts
 * Auth context hook that wraps Internet Identity and provides
 * role-based access control for the Bus Locator System.
 */

import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Principal } from "@icp-sdk/core/principal";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { UserRole } from "../backend";
import { useBackendActor } from "./useBackendActor";

/** Friendly display names per role */
export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.admin]: "Admin",
  [UserRole.user]: "Passenger",
  [UserRole.guest]: "Guest",
};

/** Color coding per role (Tailwind classes) */
export const ROLE_COLORS: Record<UserRole, string> = {
  [UserRole.admin]: "bg-destructive/15 text-destructive",
  [UserRole.user]: "bg-primary/15 text-primary",
  [UserRole.guest]: "bg-muted text-muted-foreground",
};

/**
 * useAuth — provides identity, role, principal string, and auth actions.
 * Fetches role from canister once authenticated.
 */
export function useAuth() {
  const {
    login,
    clear,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    identity,
  } = useInternetIdentity();
  const { actor, isFetching: actorFetching } = useBackendActor();
  const queryClient = useQueryClient();

  // Derive principal display string (first 6 chars + ellipsis)
  const principal = identity?.getPrincipal().toString() ?? null;
  const principalShort = principal ? `${principal.slice(0, 6)}…` : null;

  // Fetch role from canister
  const { data: role, isLoading: roleLoading } = useQuery<UserRole>({
    queryKey: ["callerRole"],
    queryFn: async () => {
      if (!actor) return UserRole.guest;
      const r = await actor.getCallerUserRole();
      return r as UserRole;
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    staleTime: 30_000,
  });

  const resolvedRole = isAuthenticated
    ? (role ?? UserRole.guest)
    : UserRole.guest;

  /** Log in via Internet Identity */
  const handleLogin = () => {
    login();
  };

  /** Log out — clear identity and all cached query data */
  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  /** Assign a role to the current user (used in post-login role selector) */
  const assignRole = async (newRole: UserRole) => {
    if (!actor || !principal) return;
    await actor.assignCallerUserRole(Principal.fromText(principal), newRole);
    queryClient.invalidateQueries({ queryKey: ["callerRole"] });
  };

  return {
    identity,
    principal,
    principalShort,
    role: resolvedRole,
    roleLabel: ROLE_LABELS[resolvedRole],
    roleColor: ROLE_COLORS[resolvedRole],
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    isRoleLoading: roleLoading,
    login: handleLogin,
    logout: handleLogout,
    assignRole,
  };
}
