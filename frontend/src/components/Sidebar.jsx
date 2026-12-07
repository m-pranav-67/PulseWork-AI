import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  FolderKanban,
  PlusCircle,
  MessageSquare,
  Sparkles,
  Info,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { Avatar } from './ui/avatar';
import { cn } from '@/lib/utils';

const primaryNav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/browse-projects', label: 'Browse Projects', icon: Compass },
  { to: '/my-projects', label: 'My Projects', icon: FolderKanban },
  { to: '/post-project', label: 'Post a Project', icon: PlusCircle },
];

const workspaceNav = [
  { to: '/workspace', label: 'Live Workspace', icon: MessageSquare },
  { to: '/chat', label: 'AI Assistant', icon: Sparkles },
  { to: '/about', label: 'About Platform', icon: Info },
];

const Sidebar = ({ user, isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen }) => {
  const renderLink = (item) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.end}
        onClick={() => setIsMobileOpen(false)}
        title={isCollapsed ? item.label : undefined}
        className={({ isActive }) =>
          cn(
            'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150',
            isActive
              ? 'bg-[#526B56] text-[#F7F4ED] font-semibold'
              : 'text-[#252820]/80 hover:bg-[#DFD7C8]/70 hover:text-[#252820]',
            isCollapsed && 'justify-center px-2'
          )
        }
      >
        <Icon className="h-4 w-4 shrink-0" />
        {!isCollapsed && <span className="truncate">{item.label}</span>}
      </NavLink>
    );
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#252820]/35 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 flex flex-col justify-between border-r border-[#D8D2C5] bg-[#EAE4D8] text-[#252820] transition-all duration-200 lg:static lg:translate-x-0',
          isCollapsed ? 'lg:w-20' : 'lg:w-64',
          isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full'
        )}
      >
        <div>
          {/* Brand Header */}
          <div className="flex h-16 items-center justify-between border-b border-[#D8D2C5] px-4">
            <NavLink
              to="/"
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center gap-3 overflow-hidden"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#526B56] font-serif-display text-base text-[#F7F4ED]">
                F
              </div>
              {!isCollapsed && (
                <div className="min-w-0">
                  <span className="font-serif-display block truncate text-lg leading-tight text-[#252820]">
                    Freelancer’s Hub
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-widest text-[#8C887F]">
                    Creative Studio
                  </span>
                </div>
              )}
            </NavLink>

            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              className="rounded-lg p-1.5 text-[#8C887F] hover:bg-[#DFD7C8] hover:text-[#252820] lg:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden rounded-lg p-1.5 text-[#8C887F] hover:bg-[#DFD7C8] hover:text-[#252820] lg:block"
              aria-label="Toggle sidebar"
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Menu Groups */}
          <div className="space-y-6 p-3.5">
            <div className="space-y-1">
              {!isCollapsed && (
                <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#8C887F]">
                  Marketplace
                </p>
              )}
              {primaryNav.map(renderLink)}
            </div>

            <div className="border-t border-[#D8D2C5] pt-4 space-y-1">
              {!isCollapsed && (
                <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[#8C887F]">
                  Collaboration
                </p>
              )}
              {workspaceNav.map(renderLink)}
            </div>
          </div>
        </div>

        {/* Bottom User Profile */}
        <div className="border-t border-[#D8D2C5] p-3.5">
          <div
            className={cn(
              'flex items-center gap-3 rounded-lg bg-[#F7F4ED] p-2.5 border border-[#D8D2C5]',
              isCollapsed && 'justify-center'
            )}
          >
            <Avatar
              name={user?.name || 'Vendor'}
              size="sm"
              className="bg-[#526B56] text-[#F7F4ED] border-none"
            />
            {!isCollapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-[#252820]">
                  {user?.name || 'Vendor Account'}
                </p>
                <p className="truncate text-[11px] capitalize text-[#8C887F]">
                  {user?.role || 'vendor'}
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
