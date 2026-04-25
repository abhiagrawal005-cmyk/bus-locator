/**
 * hooks/useBackendActor.ts
 * Typed wrapper for useActor that passes the backend createActor function.
 * Import this instead of calling useActor(createActor) directly in every page.
 */

import { useActor } from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";
import type { backendInterface } from "../backend.d.ts";

/**
 * useBackendActor — returns a typed backend actor ready for canister calls.
 * Returns { actor: backendInterface | null, isFetching: boolean }
 */
export function useBackendActor(): {
  actor: backendInterface | null;
  isFetching: boolean;
} {
  return useActor(createActor);
}
