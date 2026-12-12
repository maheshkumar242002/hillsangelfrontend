import React, { useState, useMemo, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  CalendarCheck,
  MessageSquare,
  Boxes,
  Film,
  Settings,
  Navigation,
  Building2,
  Users,
  ExternalLink,
  LogOut,
  X,
  LucideIcon,
  Car,
  Home,
  UtensilsCrossed,
  Calculator,
  MapPin,
  Receipt,
  ChevronDown,
  ChevronRight,
  Layers,
  Wallet,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export interface AdminSidebarProps {
  isOpen: boolean;
  onClose?: () => void;
}

interface NavItem {
  name: string;
  path: string;
  icon: LucideIcon;
  exact?: boolean;
  badge?: string;
  badgeColor?: string;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen, onClose }) => {
  const { logout, admin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Helper to determine if a specific path or query string is active
  const isItemActive = (targetPath: string, exact?: boolean): boolean => {
    const [targetBase, targetQuery] = targetPath.split('?');
    if (targetQuery) {
      if (location.pathname !== targetBase) return false;
      const targetParams = new URLSearchParams(targetQuery);
      const currentParams = new URLSearchParams(location.search);
      for (const [key, val] of targetParams.entries()) {
        if (currentParams.get(key) !== val) return false;
      }
      return true;
    }
    if (exact) {
      return location.pathname === targetBase && !location.search;
    }
    // If the item doesn't specify a query string but the route is company-partners,
    // match only if there's no tab or tab is 'ledger'
    if (targetBase === '/admin/company-partners') {
      const tab = new URLSearchParams(location.search).get('tab');
      return location.pathname === targetBase && (!tab || tab === 'ledger');
    }
    return location.pathname === targetBase;
  };

  // Determine if any Master entity is currently active
  const isMastersActive = useMemo(() => {
    return [
      '/admin/vehicles',
      '/admin/drivers',
      '/admin/assets',
      '/admin/cottages',
      '/admin/restaurants',
      '/admin/destinations',
      '/admin/packages',
    ].includes(location.pathname);
  }, [location.pathname]);

  // Determine if any Expense / Settlement entity is currently active
  const isExpensesActive = useMemo(() => {
    if (location.pathname === '/admin/partners') return true;
    if (location.pathname === '/admin/company-partners') {
      const tab = new URLSearchParams(location.search).get('tab');
      return !tab || ['expenses', 'ledger', 'calculator'].includes(tab);
    }
    return false;
  }, [location.pathname, location.search]);

  // Collapsible state for Master & Expenses submenus
  const [mastersExpanded, setMastersExpanded] = useState<boolean>(true);
  const [expensesExpanded, setExpensesExpanded] = useState<boolean>(true);

  // Auto-expand when user navigates into a child
  useEffect(() => {
    if (isMastersActive) setMastersExpanded(true);
  }, [isMastersActive]);

  useEffect(() => {
    if (isExpensesActive) setExpensesExpanded(true);
  }, [isExpensesActive]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  // 1. Core Operations
  const operationsItems: NavItem[] = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Bookings', path: '/admin/bookings', icon: CalendarCheck },
    {
      name: 'Live GPS Fleet',
      path: '/admin/tracking',
      icon: Navigation,
      badge: 'LIVE',
      badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    },
    { name: 'Customer Enquiries', path: '/admin/enquiries', icon: MessageSquare },
  ];

  // 2. Master Management Submenu Items
  const masterItems: NavItem[] = [
    { name: 'Vehicle Master', path: '/admin/vehicles', icon: Car },
    { name: 'Driver Master', path: '/admin/drivers', icon: Users },
    { name: 'Asset & Gear Master', path: '/admin/assets', icon: Boxes },
    { name: 'Cottage & Resort Master', path: '/admin/cottages', icon: Home },
    { name: 'Restaurant Master', path: '/admin/restaurants', icon: UtensilsCrossed },
    { name: 'Destination Master', path: '/admin/destinations', icon: MapPin },
    { name: 'Package Master', path: '/admin/packages', icon: Compass },
  ];

  // 3. Expenses & Accounts Submenu Items
  const expenseItems: NavItem[] = [
    {
      name: 'Asset & Vehicle Expenses',
      path: '/admin/company-partners?tab=expenses',
      icon: Receipt,
      badge: 'Ledger',
      badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    },
    {
      name: 'Stay & Hotel Expenses',
      path: '/admin/partners?category=stay',
      icon: Home,
    },
    {
      name: 'Food & Dining Expenses',
      path: '/admin/partners?category=food',
      icon: UtensilsCrossed,
    },
    {
      name: 'Trip Settlement Ledger',
      path: '/admin/company-partners?tab=ledger',
      icon: Wallet,
    },
    {
      name: 'Trip Profit Calculator',
      path: '/admin/company-partners?tab=calculator',
      icon: Calculator,
    },
  ];

  // 4. Management & Configuration
  const managementItems: NavItem[] = [
    {
      name: 'Company Partners & Equity',
      path: '/admin/company-partners?tab=manage',
      icon: Building2,
    },
    {
      name: 'Master Rates & Defaults',
      path: '/admin/company-partners?tab=defaults',
      icon: Sparkles,
    },
    { name: 'Gallery Media', path: '/admin/gallery', icon: Film },
    { name: 'Platform Settings', path: '/admin/settings', icon: Settings },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#142318] text-white border-r border-[#223928] overflow-hidden select-none">
      {/* Brand Header */}
      <div className="p-4 px-5 border-b border-white/8 shrink-0 bg-[#111e15]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-sm ring-1 ring-white/10 shrink-0">
              <Compass className="w-5 h-5 text-emerald-200" />
            </div>
            <div>
              <span className="font-serif font-bold text-base block leading-tight text-white tracking-wide">
                Hills Angel
              </span>
              <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold block mt-0.5">
                Admin Console
              </span>
            </div>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="md:hidden p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
              aria-label="Close admin menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Grouped Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto min-h-0 px-3 py-3 sidebar-scroll space-y-4">
        {/* ================= 1. OPERATIONS ================= */}
        <div className="space-y-1">
          <div className="px-3 py-1 text-[10px] font-bold text-emerald-400/70 tracking-widest uppercase">
            OPERATIONS
          </div>

          <nav className="space-y-0.5">
            {operationsItems.map((item) => {
              const Icon = item.icon;
              const active = isItemActive(item.path, item.exact);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.exact}
                  onClick={onClose}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                    active
                      ? 'bg-emerald-600 text-white font-semibold shadow-xs ring-1 ring-emerald-400/40'
                      : 'text-gray-300 hover:bg-white/6 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0 text-emerald-300 group-hover:scale-105 transition-transform" />
                    <span className="truncate">{item.name}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.2 rounded border uppercase tracking-wider flex items-center gap-1 ${
                        item.badgeColor || 'bg-white/10 text-white'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* ================= 2. MASTERS SUBMENU ================= */}
        <div className="space-y-1">
          <div className="px-3 py-1 text-[10px] font-bold text-emerald-400/70 tracking-widest uppercase flex items-center justify-between">
            <span>MASTER RECORDS</span>
            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300">
              {masterItems.length}
            </span>
          </div>

          {/* Submenu Accordion Header */}
          <button
            type="button"
            onClick={() => setMastersExpanded((prev) => !prev)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              isMastersActive
                ? 'bg-emerald-900/40 text-emerald-200 border border-emerald-600/30'
                : 'text-gray-300 hover:bg-white/6 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Layers className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="truncate">Masters Management</span>
            </div>

            <div className="flex items-center gap-1.5 text-gray-400">
              {mastersExpanded ? (
                <ChevronDown className="w-4 h-4 transition-transform text-emerald-400" />
              ) : (
                <ChevronRight className="w-4 h-4 transition-transform" />
              )}
            </div>
          </button>

          {/* Collapsible Submenu Child Items */}
          {mastersExpanded && (
            <div className="pl-3.5 pr-1 py-1 space-y-0.5 border-l-2 border-emerald-700/40 ml-4 animate-in slide-in-from-top-1 duration-150">
              {masterItems.map((item) => {
                const Icon = item.icon;
                const active = isItemActive(item.path);
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all group ${
                      active
                        ? 'bg-emerald-600 text-white font-semibold shadow-xs'
                        : 'text-gray-300 hover:bg-white/6 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon className="w-3.5 h-3.5 shrink-0 text-emerald-300 group-hover:scale-105 transition-transform" />
                      <span className="truncate">{item.name}</span>
                    </div>
                  </NavLink>
                );
              })}
            </div>
          )}
        </div>

        {/* ================= 3. EXPENSES & ACCOUNTS SUBMENU ================= */}
        <div className="space-y-1">
          <div className="px-3 py-1 text-[10px] font-bold text-emerald-400/70 tracking-widest uppercase flex items-center justify-between">
            <span>FINANCE & ACCOUNTS</span>
            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">
              {expenseItems.length}
            </span>
          </div>

          {/* Submenu Accordion Header */}
          <button
            type="button"
            onClick={() => setExpensesExpanded((prev) => !prev)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              isExpensesActive
                ? 'bg-amber-950/40 text-amber-200 border border-amber-600/30'
                : 'text-gray-300 hover:bg-white/6 hover:text-white'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Receipt className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="truncate">Expenses & Accounts</span>
            </div>

            <div className="flex items-center gap-1.5 text-gray-400">
              {expensesExpanded ? (
                <ChevronDown className="w-4 h-4 transition-transform text-amber-400" />
              ) : (
                <ChevronRight className="w-4 h-4 transition-transform" />
              )}
            </div>
          </button>

          {/* Collapsible Submenu Child Items */}
          {expensesExpanded && (
            <div className="pl-3.5 pr-1 py-1 space-y-0.5 border-l-2 border-amber-700/40 ml-4 animate-in slide-in-from-top-1 duration-150">
              {expenseItems.map((item) => {
                const Icon = item.icon;
                const active = isItemActive(item.path);
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all group ${
                      active
                        ? 'bg-amber-500 text-black font-bold shadow-xs'
                        : 'text-gray-300 hover:bg-white/6 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon className="w-3.5 h-3.5 shrink-0 group-hover:scale-105 transition-transform" />
                      <span className="truncate">{item.name}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[8px] font-bold px-1.5 py-0.2 rounded border uppercase tracking-wider ${
                          item.badgeColor || 'bg-white/10 text-white'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          )}
        </div>

        {/* ================= 4. MANAGEMENT ================= */}
        <div className="space-y-1">
          <div className="px-3 py-1 text-[10px] font-bold text-emerald-400/70 tracking-widest uppercase">
            ORGANIZATION & SETTINGS
          </div>

          <nav className="space-y-0.5">
            {managementItems.map((item) => {
              const Icon = item.icon;
              const active = isItemActive(item.path);
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                    active
                      ? 'bg-emerald-600 text-white font-semibold shadow-xs ring-1 ring-emerald-400/40'
                      : 'text-gray-300 hover:bg-white/6 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0 text-emerald-300 group-hover:scale-105 transition-transform" />
                    <span className="truncate">{item.name}</span>
                  </div>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Pinned Sticky Bottom Profile */}
      <div className="p-3.5 border-t border-white/8 shrink-0 bg-[#0f1b13] space-y-2 pb-safe">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-gray-300 hover:bg-white/6 hover:text-white transition-colors"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
            <span>View Public Site</span>
          </span>
          <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded font-semibold">
            Live
          </span>
        </Link>

        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/4 border border-white/6">
          <div className="min-w-0 flex-1 pr-2">
            <p className="text-xs font-semibold text-white truncate">{admin?.name || 'Administrator'}</p>
            <p className="text-[10px] text-gray-400 truncate">{admin?.email || 'admin@hillsangels.com'}</p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title="Sign Out"
            className="p-1.5 rounded-lg text-rose-300 hover:text-rose-200 hover:bg-rose-500/20 transition-colors shrink-0 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar - Natural Flex Sibling */}
      <aside className="hidden md:flex md:w-64 md:shrink-0 md:flex-col h-full z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onClose}
            aria-hidden="true"
          />
          <div className="relative w-72 max-w-xs h-full bg-[#142318] shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default AdminSidebar;
