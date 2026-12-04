import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import PostProject from './pages/PostProject';
import BrowseProjects from './pages/BrowseProjects';
import MyProjects from './pages/MyProjects';
import About from './pages/About';
import Register from './pages/Register';
import Login from './pages/Login';
import { getCurrentUser } from './services/ProjectApi';

function App() {
  const [addedProjects, setAddedProjects] = useState([]);
  const [user, setUser] = useState(null);

  // Check current authenticated user via GET /api/auth/me
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await getCurrentUser();
        if (res.user) {
          setUser(res.user);
        }
      } catch (error) {
        setUser(null);
      }
    };
    checkAuth();
  }, []);

  const handleAddProject = (newProject) => {
    setAddedProjects((prev) => [
      {
        ...newProject,
        id: Date.now(),
        status: 'Pending'
      },
      ...prev
    ]);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Navbar user={user} setUser={setUser} />

      <div className="flex-1 flex w-full">
        <Sidebar />

        <main className="flex-1 p-6 md:p-8 min-w-0 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/post-project"
              element={<PostProject onProjectSubmit={handleAddProject} />}
            />
            <Route path="/browse-projects" element={<BrowseProjects />} />
            <Route
              path="/my-projects"
              element={<MyProjects addedProjects={addedProjects} />}
            />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
