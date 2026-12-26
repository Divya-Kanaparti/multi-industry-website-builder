// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { Layers, Menu, X, LayoutDashboard, LogOut, User, Plus } from 'lucide-react';
// import { useAuth } from '../context/AuthContext';

// export default function Navbar() {
//   const { isAuthenticated, user, logout } = useAuth();
//   const [menuOpen, setMenuOpen] = useState(false);
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     setMenuOpen(false);
//     navigate('/');
//   };

//   return (
//     <header className="navbar">
//       <div className="container navbar-inner">
//         <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
//           <span className="brand-icon">
//             <Layers size={20} />
//           </span>
//           <span>SiteForge</span>
//         </Link>

//         <button
//           type="button"
//           className="mobile-menu-btn"
//           aria-label="Toggle navigation"
//           onClick={() => setMenuOpen((o) => !o)}
//         >
//           {menuOpen ? <X size={20} /> : <Menu size={20} />}
//         </button>

//         <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
//           {isAuthenticated ? (
//             <>
//               <span className="nav-user">
//                 <User size={15} />
//                 {user?.name}
//               </span>
//               <Link
//                 to="/dashboard"
//                 className="btn btn-ghost btn-sm"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 <LayoutDashboard size={16} />
//                 Dashboard
//               </Link>
//               <Link
//                 to="/websites/new"
//                 className="btn btn-primary btn-sm"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 <Plus size={16} />
//                 Create Website
//               </Link>
//               <button
//                 type="button"
//                 className="btn btn-secondary btn-sm"
//                 onClick={handleLogout}
//               >
//                 <LogOut size={15} />
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link
//                 to="/login"
//                 className="btn btn-ghost btn-sm"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 Log In
//               </Link>
//               <Link
//                 to="/register"
//                 className="btn btn-primary btn-sm"
//                 onClick={() => setMenuOpen(false)}
//               >
//                 Get Started
//               </Link>
//             </>
//           )}
//         </nav>
//       </div>
//     </header>
//   );
// }


import { useState } from 'react';

import {
  Link,
  useNavigate,
} from 'react-router-dom';

import {
  Layers,
  Menu,
  X,
  LayoutDashboard,
  LogOut,
  User,
  Plus,
  Sun,
  Moon,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';


export default function Navbar() {

  const {
    isAuthenticated,
    user,
    logout,
  } = useAuth();

  const {
    isDarkMode,
    toggleTheme,
  } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();


  // Handle user logout
  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };


  return (
    <header className="navbar">

      <div className="container navbar-inner">

        {/* SiteForge logo */}
        <Link
          to="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-icon">
            <Layers size={20} />
          </span>

          <span>SiteForge</span>
        </Link>


        {/* Right navigation controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >

          {/* Light/Dark theme toggle */}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            title={
              isDarkMode
                ? 'Switch to Light Mode'
                : 'Switch to Dark Mode'
            }
            aria-label={
              isDarkMode
                ? 'Switch to Light Mode'
                : 'Switch to Dark Mode'
            }
          >
            {isDarkMode ? (
              <Sun size={19} />
            ) : (
              <Moon size={19} />
            )}
          </button>


          {/* Mobile navigation toggle */}
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls="siteforge-navigation"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
          >
            {menuOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>


          {/* Navigation links */}
          <nav
            id="siteforge-navigation"
            className={`nav-links ${
              menuOpen ? 'open' : ''
            }`}
          >

            {isAuthenticated ? (

              <>
                {/* Current user */}
                <span className="nav-user">
                  <User size={15} />

                  {user?.name}
                </span>


                {/* Dashboard */}
                <Link
                  to="/dashboard"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  <LayoutDashboard size={16} />

                  Dashboard
                </Link>


                {/* Create Website */}
                <Link
                  to="/websites/new"
                  className="btn btn-primary btn-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  <Plus size={16} />

                  Create Website
                </Link>


                {/* Logout */}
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
                {/* Login */}
                <Link
                  to="/login"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setMenuOpen(false)}
                >
                  Log In
                </Link>


                {/* Registration */}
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

      </div>

    </header>
  );
}