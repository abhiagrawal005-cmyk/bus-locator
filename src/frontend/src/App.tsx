/**
 * App.tsx
 * TanStack Router configuration and top-level providers.
 * All business logic lives in pages — this file is routing only.
 */

import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { LoadingSpinner } from "./components/LoadingSpinner";

// ─── Lazy-loaded pages ───────────────────────────────────────────────────────
const Login = lazy(() => import("./pages/Login"));
const PassengerDashboard = lazy(() => import("./pages/PassengerDashboard"));
const PassengerSearch = lazy(() => import("./pages/PassengerSearch"));
const PassengerMap = lazy(() => import("./pages/PassengerMap"));
const BusDetail = lazy(() => import("./pages/BusDetail"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminBuses = lazy(() => import("./pages/AdminBuses"));
const AdminRoutes = lazy(() => import("./pages/AdminRoutes"));
const AdminDrivers = lazy(() => import("./pages/AdminDrivers"));
const DriverPanel = lazy(() => import("./pages/DriverPanel"));
const DriverLocation = lazy(() => import("./pages/DriverLocation"));

// ─── Page suspense wrapper ────────────────────────────────────────────────────
function PageLoader() {
  return (
    <div className="flex h-screen items-center justify-center">
      <LoadingSpinner size="lg" label="Loading page…" />
    </div>
  );
}

function SuspensePage({
  component: Component,
}: { component: React.ComponentType }) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

// ─── Root route ───────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

// ─── Route definitions ────────────────────────────────────────────────────────
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <SuspensePage component={Login} />,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => <SuspensePage component={Login} />,
});

// Passenger routes
const passengerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/passenger",
  component: () => <SuspensePage component={PassengerDashboard} />,
});

const passengerSearchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/passenger/search",
  component: () => <SuspensePage component={PassengerSearch} />,
});

const passengerMapRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/passenger/map",
  component: () => <SuspensePage component={PassengerMap} />,
});

const passengerBusDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/passenger/bus/$busId",
  component: () => <SuspensePage component={BusDetail} />,
});

// Admin routes
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => <SuspensePage component={AdminDashboard} />,
});

const adminBusesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/buses",
  component: () => <SuspensePage component={AdminBuses} />,
});

const adminRoutesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/routes",
  component: () => <SuspensePage component={AdminRoutes} />,
});

const adminDriversRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/drivers",
  component: () => <SuspensePage component={AdminDrivers} />,
});

// Driver routes
const driverRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/driver",
  component: () => <SuspensePage component={DriverPanel} />,
});

const driverLocationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/driver/location",
  component: () => <SuspensePage component={DriverLocation} />,
});

// ─── Router ───────────────────────────────────────────────────────────────────
const router = createRouter({
  routeTree: rootRoute.addChildren([
    indexRoute,
    loginRoute,
    passengerRoute,
    passengerSearchRoute,
    passengerMapRoute,
    passengerBusDetailRoute,
    adminRoute,
    adminBusesRoute,
    adminRoutesRoute,
    adminDriversRoute,
    driverRoute,
    driverLocationRoute,
  ]),
});

// ─── Type registration ────────────────────────────────────────────────────────
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

/**
 * App — root component that mounts the TanStack router.
 */
export default function App() {
  return <RouterProvider router={router} />;
}
