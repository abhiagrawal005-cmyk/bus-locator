/**
 * components/Layout.tsx
 * App shell: fixed sidebar on desktop, drawer on mobile, top header bar.
 * Sidebar shows role-specific navigation links with left-border active state.
 */

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Toaster } from "@/components/ui/sonner";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Bus,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  MapIcon,
  MapPin,
  Menu,
  Route as RouteIcon,
  Search,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ROLE_COLORS, useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";

// ─── Nav link types ───────────────────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  ocid: string;
}

/** Navigation links per role */
const NAV_LINKS: Record<UserRole, NavItem[]> = {
  [UserRole.user]: [
    {
      label: "Home",
      href: "/passenger",
      icon: LayoutDashboard,
      ocid: "nav.passenger_home",
    },
    {
      label: "Search Buses",
      href: "/passenger/search",
      icon: Search,
      ocid: "nav.search_buses",
    },
    {
      label: "Live Map",
      href: "/passenger/map",
      icon: MapIcon,
      ocid: "nav.live_map",
    },
  ],
  [UserRole.admin]: [
    {
      label: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
      ocid: "nav.admin_dashboard",
    },
    { label: "Buses", href: "/admin/buses", icon: Bus, ocid: "nav.buses" },
    {
      label: "Routes",
      href: "/admin/routes",
      icon: RouteIcon,
      ocid: "nav.routes",
    },
    {
      label: "Drivers",
      href: "/admin/drivers",
      icon: Users,
      ocid: "nav.drivers",
    },
  ],
  [UserRole.guest]: [
    {
      label: "Map",
      href: "/passenger/map",
      icon: MapIcon,
      ocid: "nav.guest_map",
    },
  ],
};

/** Driver nav is separate (keyed outside enum for clarity) */
const DRIVER_NAV: NavItem[] = [
  { label: "My Bus", href: "/driver", icon: Bus, ocid: "nav.driver_bus" },
  {
    label: "Update Location",
    href: "/driver/location",
    icon: MapPin,
    ocid: "nav.update_location",
  },
];

function getNavLinks(role: UserRole): NavItem[] {
  if (role === UserRole.admin) return NAV_LINKS[UserRole.admin];
  // We treat "driver" as a special user role via the driver pages
  return NAV_LINKS[role] ?? NAV_LINKS[UserRole.user];
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

interface SidebarProps {
  onClose?: () => void;
}

function SidebarContent({ onClose }: SidebarProps) {
  const { role, roleLabel, principalShort, logout } = useAuth();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  // Determine nav links based on role — drivers get their own set
  // (We detect "driver" role via principalShort to avoid a second enum)
  const navLinks = getNavLinks(role);

  const handleLinkClick = () => onClose?.();

  return (
    <div className="flex h-full flex-col bg-sidebar border-r border-sidebar-border">
      {/* Branding */}
      <div className="flex items-center gap-3 px-4 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary shadow-sm">
          <Bus className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-display text-base font-bold leading-tight text-sidebar-foreground">
            Bus Locator
          </h1>
          <p className="text-xs text-muted-foreground">Live Tracking System</p>
        </div>
        {/* Mobile close */}
        {onClose && (
          <Button
            variant="ghost"
            size="icon"
            className="ml-auto h-7 w-7"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      <Separator className="mx-4 bg-sidebar-border" />

      {/* Role badge + principal */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2">
          <Badge className={ROLE_COLORS[role]} variant="outline">
            {roleLabel}
          </Badge>
          {principalShort && (
            <span className="font-mono text-xs text-muted-foreground">
              {principalShort}
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 px-3 py-2">
        {navLinks.map((item) => {
          const isActive =
            item.href === "/passenger" ||
            item.href === "/admin" ||
            item.href === "/driver"
              ? currentPath === item.href
              : currentPath.startsWith(item.href);

          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={handleLinkClick}
              data-ocid={item.ocid}
              className={[
                "group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-smooth",
                isActive
                  ? "sidebar-active bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
              ].join(" ")}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              {item.label}
              {isActive && (
                <ChevronRight className="ml-auto h-3.5 w-3.5 opacity-50" />
              )}
            </Link>
          );
        })}

        {/* Driver links shown when role is "user" accessing driver pages */}
        {role === UserRole.user && (
          <>
            <Separator className="my-2 bg-sidebar-border" />
            <p className="px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Driver Tools
            </p>
            {DRIVER_NAV.map((item) => {
              const isActive = currentPath.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={handleLinkClick}
                  data-ocid={item.ocid}
                  className={[
                    "group relative flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-smooth",
                    isActive
                      ? "sidebar-active bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                  ].join(" ")}
                >
                  <item.icon className="h-4 w-4 flex-shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </>
        )}
      </nav>

      {/* Bottom: logout */}
      <div className="p-3 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/60 transition-smooth"
          onClick={logout}
          data-ocid="nav.logout_button"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </Button>
      </div>
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────────────────────────

interface HeaderProps {
  onMenuClick: () => void;
  title?: string;
}

function Header({ onMenuClick, title = "Dashboard" }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-card px-4 shadow-sm">
      {/* Mobile menu toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onMenuClick}
        aria-label="Open navigation"
        data-ocid="nav.menu_button"
      >
        <Menu className="h-5 w-5" />
      </Button>
      <h2 className="font-display text-base font-semibold text-foreground lg:hidden">
        {title}
      </h2>
    </header>
  );
}

// ─── Layout ───────────────────────────────────────────────────────────────────

interface LayoutProps {
  children: React.ReactNode;
  /** Optional page title shown in mobile header */
  title?: string;
}

/**
 * Layout — main app shell with collapsible sidebar, header, and content area.
 * On desktop: fixed 260px sidebar + scrollable main content.
 * On mobile: header with hamburger + slide-in drawer sidebar.
 */
export function Layout({ children, title }: LayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* ── Desktop sidebar (always visible) ─────────────────────────────── */}
      <aside className="hidden lg:flex w-[260px] flex-shrink-0 flex-col">
        <SidebarContent />
      </aside>

      {/* ── Mobile sidebar drawer ─────────────────────────────────────────── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
              onClick={() => setDrawerOpen(false)}
            />
            {/* Drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-50 w-[260px] lg:hidden"
              data-ocid="nav.sidebar_drawer"
            >
              <SidebarContent onClose={() => setDrawerOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Main area ─────────────────────────────────────────────────────── */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header onMenuClick={() => setDrawerOpen(true)} title={title} />
        <main className="flex-1 overflow-y-auto bg-background">{children}</main>
      </div>

      {/* ── Toast notifications ───────────────────────────────────────────── */}
      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}
