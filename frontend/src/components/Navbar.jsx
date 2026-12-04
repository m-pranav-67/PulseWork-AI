import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, LogOut } from 'lucide-react';
import { logoutUser } from '../services/ProjectApi';
import { Button } from './ui/button';

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
      if (setUser) setUser(null);
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Logo and Name */}
        <Link to="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
            FH
          </span>
          <span className="text-xl font-bold text-gray-900 tracking-tight">
            Freelancer's Hub
          </span>
        </Link>

        {/* Navbar Links */}
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <Link to="/" className="text-gray-600 hover:text-blue-600">
            Dashboard
          </Link>
          <Link to="/browse-projects" className="text-gray-600 hover:text-blue-600">
            Browse Projects
          </Link>
          <Link to="/post-project" className="text-gray-600 hover:text-blue-600">
            Post a Project
          </Link>
        </nav>

        {/* Right: User / Logout or Login */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="flex items-center gap-1.5 text-sm text-gray-700 font-medium">
                <User className="w-4 h-4 text-blue-600" />
                <span>{user.name}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-red-600 border-red-200 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </Button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="outline" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Register
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
