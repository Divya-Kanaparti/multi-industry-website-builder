import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layers, Menu, X, LayoutDashboard, LogOut, User, Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-icon">
            <Layers size={20} />
          </span>
          <span>SiteForge</span>
        </Link>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {isAuthenticated ? (
            <>
              <span className="nav-user">
                <User size={15} />
                {user?.name}
              </span>
              <Link
                to="/dashboard"
                className="btn btn-ghost btn-sm"
                onClick={() => setMenuOpen(false)}
              >
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
              <Link
                to="/websites/new"
                className="btn btn-primary btn-sm"
                onClick={() => setMenuOpen(false)}
              >
                <Plus size={16} />
                Create Website
              </Link>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleLogout}
              >
                <LogOut size={15} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn btn-ghost btn-sm"
                onClick={() => setMenuOpen(false)}
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="btn btn-primary btn-sm"
                onClick={() => setMenuOpen(false)}
              >
                Get Started
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
