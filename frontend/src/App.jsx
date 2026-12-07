import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import PostProject from './pages/PostProject';
import BrowseProjects from './pages/BrowseProjects';
import ProjectDetails from './pages/ProjectDetails';
import MyProjects from './pages/MyProjects';
import About from './pages/About';
import Register from './pages/Register';
import Login from './pages/Login';
import Chatbot from './pages/Chatbot';
import Workspace from './pages/Workspace';
import { getCurrentUser, logoutUser } from './services/ProjectApi';
import socket from './lib/socket';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await getCurrentUser();
        if (res.user) {
          setUser(res.user);
          setIsLoggedIn(true);
        }
      } catch (error) {
        setIsLoggedIn(false);
      }
      setAuthChecked(true);
    };
    checkAuth();
  }, []);

  useEffect(() => {
    if (!isLoggedIn) return;

    socket.connect();
    socket.emit('joinRoom', 'general');

    const handleNotif = (notif) => {
      setNotifications((prev) => [
        {
          text: notif.text || 'New workspace notification',
          time: new Date().toLocaleTimeString(),
          read: false,
        },
        ...prev,
      ]);
    };

    socket.on('notification', handleNotif);

    return () => {
      socket.off('notification', handleNotif);
    };
  }, [isLoggedIn]);

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error('Logout error:', error);
    }
    socket.disconnect();
    setUser(null);
    setIsLoggedIn(false);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <Routes>
        <Route
          path="/register"
          element={<Register />}
        />
        <Route
          path="*"
          element={
            <Login
              onLogin={(loggedInUser) => {
                if (loggedInUser) setUser(loggedInUser);
                setIsLoggedIn(true);
              }}
            />
          }
        />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#F7F4ED] font-sans text-[#252820]">
      <Sidebar
        user={user}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          user={user}
          onLogout={handleLogout}
          onOpenMobileSidebar={() => setIsMobileOpen(true)}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <Routes>
              <Route
                path="/"
                element={<Dashboard user={user} unreadCount={notifications.filter((n) => !n.read).length} />}
              />
              <Route path="/post-project" element={<PostProject />} />
              <Route path="/browse-projects" element={<BrowseProjects />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route path="/my-projects" element={<MyProjects />} />
              <Route path="/workspace" element={<Workspace user={user} />} />
              <Route path="/chat" element={<Chatbot />} />
              <Route path="/about" element={<About />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
