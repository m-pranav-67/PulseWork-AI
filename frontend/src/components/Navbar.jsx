import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Bell, Menu, Search, Check, LogOut, LayoutDashboard, MessageSquare } from 'lucide-react';
import { Avatar } from './ui/avatar';
import { Button } from './ui/button';

const routeTitles = {
  '/': 'Dashboard',
  '/browse-projects': 'Browse Projects',
  '/my-projects': 'My Projects',
  '/post-project': 'Post a Project',
  '/workspace': 'Live Workspace',
  '/chat': 'AI Assistant',
  '/about': 'About Platform',
};

const Navbar = ({
  user,
  onLogout,
  onOpenMobileSidebar,
  notifications = [],
  onMarkAllRead,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');

  const pageTitle = location.pathname.startsWith('/projects/')
    ? 'Project Details'
    : routeTitles[location.pathname] || 'Dashboard';

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (quickSearch.trim()) {
      navigate('/browse-projects');
    }
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#D8D2C5] bg-[#F7F4ED] px-4 sm:px-8">
      {/* Left: Mobile Menu + Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="rounded-lg p-2 text-[#8C887F] hover:bg-[#EAE4D8] hover:text-[#252820] lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-sm">
          <span className="hidden font-medium text-[#8C887F] sm:inline">
            Freelancer’s Hub
          </span>
          <span className="hidden text-[#D8D2C5] sm:inline">/</span>
          <h1 className="font-semibold tracking-tight text-[#252820]">
            {pageTitle}
          </h1>
        </div>
      </div>

      {/* Center: Warm Search */}
      <form onSubmit={handleQuickSearch} className="hidden max-w-sm flex-1 px-6 md:block">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C887F]" />
          <input
            type="text"
            value={quickSearch}
            onChange={(e) => setQuickSearch(e.target.value)}
            placeholder="Search projects, categories..."
            className="h-9 w-full rounded-lg border border-[#D8D2C5] bg-[#FAF8F3] pl-10 pr-4 text-sm text-[#252820] placeholder:text-[#8C887F] transition-colors focus:border-[#526B56] focus:bg-white focus:outline-none"
          />
        </div>
      </form>

      {/* Right: Notifications & User Dropdown */}
      <div className="flex items-center gap-2.5">
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen(!notifOpen);
              setUserMenuOpen(false);
            }}
            className="relative rounded-lg border border-transparent p-2 text-[#8C887F] transition-colors hover:border-[#D8D2C5] hover:bg-[#EAE4D8]/60 hover:text-[#252820]"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#C66A47] text-[10px] font-bold text-[#F7F4ED] ring-2 ring-[#F7F4ED]">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="animate-fade-in absolute right-0 mt-2 w-80 rounded-xl border border-[#D8D2C5] bg-[#FAF8F3] p-2 shadow-lg">
              <div className="flex items-center justify-between border-b border-[#EAE4D8] px-3 py-2">
                <span className="text-xs font-bold text-[#252820]">
                  Notifications
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="flex items-center gap-1 text-[11px] font-semibold text-[#526B56] hover:text-[#435947]"
                  >
                    <Check className="h-3 w-3" />
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-64 overflow-y-auto py-1">
                {notifications.length === 0 ? (
                  <p className="py-8 text-center text-xs text-[#8C887F]">
                    You’re all caught up.
                  </p>
                ) : (
                  notifications.map((n, i) => (
                    <Link
                      key={i}
                      to="/workspace"
                      onClick={() => setNotifOpen(false)}
                      className={`block rounded-lg px-3 py-2.5 text-xs transition-colors hover:bg-[#EAE4D8]/60 ${
                        n.read ? 'text-[#8C887F]' : 'bg-[#C66A47]/10 font-semibold text-[#252820]'
                      }`}
                    >
                      <p>{n.text}</p>
                      <p className="mt-0.5 text-[10px] text-[#8C887F]">{n.time}</p>
                    </Link>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setUserMenuOpen(!userMenuOpen);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 rounded-lg border border-[#D8D2C5] bg-[#FAF8F3] p-1 pr-3 transition-colors hover:bg-[#EAE4D8]"
          >
            <Avatar name={user?.name || 'Vendor'} size="sm" />
            <span className="hidden text-xs font-semibold text-[#252820] sm:inline">
              {user?.name || 'Account'}
            </span>
          </button>

          {userMenuOpen && (
            <div className="animate-fade-in absolute right-0 mt-2 w-48 rounded-xl border border-[#D8D2C5] bg-[#FAF8F3] p-1.5 shadow-lg">
              <Link
                to="/"
                onClick={() => setUserMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#252820] hover:bg-[#EAE4D8]"
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-[#8C887F]" />
                Dashboard
              </Link>
              <Link
                to="/workspace"
                onClick={() => setUserMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#252820] hover:bg-[#EAE4D8]"
              >
                <MessageSquare className="h-3.5 w-3.5 text-[#8C887F]" />
                Live Workspace
              </Link>
              <div className="my-1 border-t border-[#EAE4D8]" />
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setUserMenuOpen(false);
                  onLogout();
                }}
                className="w-full justify-start text-xs text-[#C66A47] hover:bg-[#C66A47]/10 hover:text-[#B25A38]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
