import React, { useState } from 'react';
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
import Chatbot from './pages/Chatbot';
import Workspace from './pages/Workspace';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <Login onLogin={() => setIsLoggedIn(true)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Navbar />

      <div className="flex-1 flex w-full">
        <Sidebar />

        <main className="flex-1 p-6 md:p-8 min-w-0 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/post-project" element={<PostProject />} />
            <Route path="/browse-projects" element={<BrowseProjects />} />
            <Route path="/my-projects" element={<MyProjects />} />
            <Route path="/register" element={<Register />} />
            <Route path="/chat" element={<Chatbot />} />
            <Route path="/workspace" element={<Workspace />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
