'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/brand/Logo';
import { useAuth } from '@/context/AuthContext';
import {
  Bell,
  Menu,
  X,
  ChevronDown,
  ExternalLink,
  LogOut,
} from 'lucide-react';

export interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  onClick?: () => void;
}

interface DashboardShellProps {
  workspaceLabel: string;
  pageTitle: string;
  navItems: SidebarItem[];
  activeNav: string;
  onSelectNav: (id: string) => void;
  notifications?: NotificationItem[];
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}

export function DashboardShell({
  workspaceLabel,
  pageTitle,
  navItems,
  activeNav,
  onSelectNav,
  notifications = [],
  headerActions,
  children,
}: DashboardShellProps) {
  const router = useRouter();
  const { user, role, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setAccountOpen(false);
    router.push('/login');
    router.refresh();
  };

  const initials = (user?.fullName || 'ON')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const renderNavList = (onItemClick?: () => void) => (
    <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeNav === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onSelectNav(item.id);
              onItemClick?.();
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] transition-colors ${
              isActive
                ? 'bg-[#FFFBEB] text-[#D97706] font-semibold'
                : 'text-[#64748B] hover:text-[#111827] hover:bg-slate-100/70 font-medium'
            }`}
          >
            <span className="flex items-center gap-2.5 truncate">
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[#D97706]' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </span>
            {typeof item.badge === 'number' && item.badge > 0 && (
              <span
                className={`ml-2 px-1.5 py-0.5 text-[10px] font-semibold rounded-md ${
                  isActive ? 'bg-amber-100 text-[#D97706]' : 'bg-slate-100 text-[#64748B]'
                }`}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:fixed lg:inset-y-0 bg-white border-r border-[#E7E2D8] no-print">
        <div className="h-14 px-4 flex items-center justify-between border-b border-[#E7E2D8]">
          <Link href="/" className="flex items-center">
            <Logo size="sm" showTagline={false} />
          </Link>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B] bg-slate-100 px-2 py-0.5 rounded">
            {workspaceLabel}
          </span>
        </div>

        {renderNavList()}

        <div className="p-3 border-t border-[#E7E2D8]">
          <Link
            href="/explore"
            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[#64748B] hover:text-[#111827] hover:bg-slate-50 transition-colors"
          >
            <span>Explore Directory</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-64 max-w-[80vw] bg-white h-full border-r border-[#E7E2D8] flex flex-col z-10">
            <div className="h-14 px-4 flex items-center justify-between border-b border-[#E7E2D8]">
              <Logo size="sm" showTagline={false} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-1.5 rounded-md text-[#64748B] hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderNavList(() => setMobileOpen(false))}
            <div className="p-3 border-t border-[#E7E2D8]">
              <Link
                href="/explore"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-[#64748B] hover:bg-slate-50"
              >
                <span>Explore Directory</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 lg:pl-60 flex flex-col min-w-0">
        {/* Compact Top Bar */}
        <header className="sticky top-0 z-30 h-14 bg-white border-b border-[#E7E2D8] px-4 sm:px-6 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-1.5 rounded-lg text-[#64748B] hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs sm:text-sm min-w-0">
              <span className="text-[#64748B] hidden sm:inline">{workspaceLabel}</span>
              <span className="text-slate-300 hidden sm:inline">/</span>
              <h1 className="font-semibold text-[#111827] truncate">{pageTitle}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {headerActions}

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setAccountOpen(false);
                }}
                aria-label="Notifications"
                className="relative p-2 rounded-lg text-[#64748B] hover:text-[#111827] hover:bg-slate-100 transition-colors"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl border border-[#E7E2D8] shadow-lg py-2 z-50">
                  <div className="px-3.5 py-2 border-b border-[#E7E2D8] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#111827]">Pending Actions</span>
                    <span className="text-[11px] text-[#64748B]">{notifications.length}</span>
                  </div>
                  {notifications.length > 0 ? (
                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
                      {notifications.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            setNotifOpen(false);
                            n.onClick?.();
                          }}
                          className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 transition-colors"
                        >
                          <p className="text-xs font-medium text-[#111827]">{n.title}</p>
                          <p className="text-[11px] text-[#64748B] mt-0.5">{n.detail}</p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="px-4 py-6 text-center text-xs text-[#64748B]">
                      All caught up.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* User Profile & Account Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAccountOpen(!accountOpen);
                  setNotifOpen(false);
                }}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-lg border border-[#E7E2D8] bg-white hover:bg-slate-50 transition-colors"
              >
                <span className="w-6 h-6 rounded-md bg-[#1E293B] text-white text-[11px] font-semibold flex items-center justify-center">
                  {initials}
                </span>
                <span className="hidden sm:inline text-xs font-medium text-[#111827] max-w-[120px] truncate">
                  {user?.fullName || 'Account'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#64748B]" />
              </button>

              {accountOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-[#E7E2D8] shadow-lg py-1.5 z-50 text-xs">
                  <div className="px-3.5 py-2 border-b border-[#E7E2D8]">
                    <p className="font-semibold text-[#111827] truncate">{user?.fullName || 'Account'}</p>
                    <p className="text-[11px] text-[#64748B] truncate">{user?.email || role.replace('_', ' ')}</p>
                  </div>

                  <div className="py-1">
                    <Link
                      href="/"
                      onClick={() => setAccountOpen(false)}
                      className="block px-3.5 py-1.5 text-[#111827] hover:bg-slate-50"
                    >
                      Public Website
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full px-3.5 py-1.5 text-left flex items-center gap-2 text-rose-600 hover:bg-rose-50"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
