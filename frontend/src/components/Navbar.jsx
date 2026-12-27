// // import { useState } from 'react';

// // import {
// //   Link,
// //   useNavigate,
// // } from 'react-router-dom';

// // import {
// //   Layers,
// //   Menu,
// //   X,
// //   LayoutDashboard,
// //   LogOut,
// //   User,
// //   Plus,
// //   Sun,
// //   Moon,
// //   Receipt,
// // } from 'lucide-react';

// // import { useAuth } from '../context/AuthContext';
// // import { useTheme } from '../context/ThemeContext';


// // export default function Navbar() {

// //   const {
// //     isAuthenticated,
// //     user,
// //     logout,
// //   } = useAuth();

// //   const {
// //     isDarkMode,
// //     toggleTheme,
// //   } = useTheme();

// //   const [menuOpen, setMenuOpen] = useState(false);

// //   const navigate = useNavigate();


// //   const handleLogout = () => {
// //     logout();
// //     setMenuOpen(false);
// //     navigate('/');
// //   };


// //   return (
// //     <header className="navbar">

// //       <div className="container navbar-inner">

// //         {/* SiteForge logo */}
// //         <Link
// //           to="/"
// //           className="brand"
// //           onClick={() => setMenuOpen(false)}
// //         >
// //           <span className="brand-icon">
// //             <Layers size={20} />
// //           </span>

// //           <span>SiteForge</span>
// //         </Link>


// //         {/* Right navigation controls */}
// //         <div
// //           style={{
// //             display: 'flex',
// //             alignItems: 'center',
// //             gap: 12,
// //           }}
// //         >

// //           {/* Theme toggle */}
// //           <button
// //             type="button"
// //             className="theme-toggle"
// //             onClick={toggleTheme}
// //             title={
// //               isDarkMode
// //                 ? 'Switch to Light Mode'
// //                 : 'Switch to Dark Mode'
// //             }
// //             aria-label={
// //               isDarkMode
// //                 ? 'Switch to Light Mode'
// //                 : 'Switch to Dark Mode'
// //             }
// //           >
// //             {isDarkMode ? (
// //               <Sun size={19} />
// //             ) : (
// //               <Moon size={19} />
// //             )}
// //           </button>


// //           {/* Mobile menu */}
// //           <button
// //             type="button"
// //             className="mobile-menu-btn"
// //             aria-label="Toggle navigation"
// //             aria-expanded={menuOpen}
// //             aria-controls="siteforge-navigation"
// //             onClick={() =>
// //               setMenuOpen((previous) => !previous)
// //             }
// //           >
// //             {menuOpen ? (
// //               <X size={20} />
// //             ) : (
// //               <Menu size={20} />
// //             )}
// //           </button>


// //           {/* Navigation links */}
// //           <nav
// //             id="siteforge-navigation"
// //             className={`nav-links ${
// //               menuOpen ? 'open' : ''
// //             }`}
// //           >

// //             {isAuthenticated ? (

// //               <>
// //                 {/* Current user */}
// //                 <span className="nav-user">
// //                   <User size={15} />
// //                   {user?.name}
// //                 </span>


// //                 {/* Dashboard */}
// //                 <Link
// //                   to="/dashboard"
// //                   className="btn btn-ghost btn-sm"
// //                   onClick={() => setMenuOpen(false)}
// //                 >
// //                   <LayoutDashboard size={16} />
// //                   Dashboard
// //                 </Link>


// //                 {/* Payment history */}
// //                 <Link
// //                   to="/payment-history"
// //                   className="btn btn-ghost btn-sm"
// //                   onClick={() => setMenuOpen(false)}
// //                 >
// //                   <Receipt size={16} />
// //                   Payment History
// //                 </Link>


// //                 {/* Create website */}
// //                 <Link
// //                   to="/websites/new"
// //                   className="btn btn-primary btn-sm"
// //                   onClick={() => setMenuOpen(false)}
// //                 >
// //                   <Plus size={16} />
// //                   Create Website
// //                 </Link>


// //                 {/* Logout */}
// //                 <button
// //                   type="button"
// //                   className="btn btn-secondary btn-sm"
// //                   onClick={handleLogout}
// //                 >
// //                   <LogOut size={15} />
// //                   Logout
// //                 </button>
// //               </>

// //             ) : (

// //               <>
// //                 {/* Login */}
// //                 <Link
// //                   to="/login"
// //                   className="btn btn-ghost btn-sm"
// //                   onClick={() => setMenuOpen(false)}
// //                 >
// //                   Log In
// //                 </Link>


// //                 {/* Registration */}
// //                 <Link
// //                   to="/register"
// //                   className="btn btn-primary btn-sm"
// //                   onClick={() => setMenuOpen(false)}
// //                 >
// //                   Get Started
// //                 </Link>
// //               </>

// //             )}

// //           </nav>

// //         </div>

// //       </div>

// //     </header>
// //   );
// // }


// import { useState } from 'react';

// import { Link } from 'react-router-dom';

// import {
//   Layers,
//   Menu,
//   X,
//   LayoutDashboard,
//   LogOut,
//   User,
//   Plus,
//   Sun,
//   Moon,
//   Receipt,
// } from 'lucide-react';

// import { useAuth } from '../context/AuthContext';
// import { useTheme } from '../context/ThemeContext';

// export default function Navbar() {

//   const {
//     isAuthenticated,
//     user,
//     logout,
//   } = useAuth();

//   const {
//     isDarkMode,
//     toggleTheme,
//   } = useTheme();

//   const [menuOpen, setMenuOpen] = useState(false);

//   // Logout and redirect to home page
//   const handleLogout = () => {
//     logout();
//     setMenuOpen(false);
//     window.location.replace('/');
//   };

//   return (
//     <header className="navbar">

//       <div className="container navbar-inner">

//         {/* SiteForge logo */}
//         <Link
//           to="/"
//           className="brand"
//           onClick={() => setMenuOpen(false)}
//         >
//           <span className="brand-icon">
//             <Layers size={20} />
//           </span>

//           <span>SiteForge</span>
//         </Link>

//         {/* Right navigation controls */}
//         <div
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             gap: 12,
//           }}
//         >

//           {/* Theme toggle */}
//           <button
//             type="button"
//             className="theme-toggle"
//             onClick={toggleTheme}
//             title={
//               isDarkMode
//                 ? 'Switch to Light Mode'
//                 : 'Switch to Dark Mode'
//             }
//             aria-label={
//               isDarkMode
//                 ? 'Switch to Light Mode'
//                 : 'Switch to Dark Mode'
//             }
//           >
//             {isDarkMode ? (
//               <Sun size={19} />
//             ) : (
//               <Moon size={19} />
//             )}
//           </button>

//           {/* Mobile menu */}
//           <button
//             type="button"
//             className="mobile-menu-btn"
//             aria-label="Toggle navigation"
//             aria-expanded={menuOpen}
//             aria-controls="siteforge-navigation"
//             onClick={() =>
//               setMenuOpen((previous) => !previous)
//             }
//           >
//             {menuOpen ? (
//               <X size={20} />
//             ) : (
//               <Menu size={20} />
//             )}
//           </button>

//           {/* Navigation links */}
//           <nav
//             id="siteforge-navigation"
//             className={`nav-links ${
//               menuOpen ? 'open' : ''
//             }`}
//           >

//             {isAuthenticated ? (

//               <>
//                 {/* Current user */}
//                 <span className="nav-user">
//                   <User size={15} />
//                   {user?.name}
//                 </span>

//                 {/* Dashboard */}
//                 <Link
//                   to="/dashboard"
//                   className="btn btn-ghost btn-sm"
//                   onClick={() => setMenuOpen(false)}
//                 >
//                   <LayoutDashboard size={16} />
//                   Dashboard
//                 </Link>

//                 {/* Payment history */}
//                 <Link
//                   to="/payment-history"
//                   className="btn btn-ghost btn-sm"
//                   onClick={() => setMenuOpen(false)}
//                 >
//                   <Receipt size={16} />
//                   Payment History
//                 </Link>

//                 {/* Create website */}
//                 <Link
//                   to="/websites/new"
//                   className="btn btn-primary btn-sm"
//                   onClick={() => setMenuOpen(false)}
//                 >
//                   <Plus size={16} />
//                   Create Website
//                 </Link>

//                 {/* Logout */}
//                 <button
//                   type="button"
//                   className="btn btn-secondary btn-sm"
//                   onClick={handleLogout}
//                 >
//                   <LogOut size={15} />
//                   Logout
//                 </button>
//               </>

//             ) : (

//               <>
//                 {/* Login */}
//                 <Link
//                   to="/login"
//                   className="btn btn-ghost btn-sm"
//                   onClick={() => setMenuOpen(false)}
//                 >
//                   Log In
//                 </Link>

//                 {/* Registration */}
//                 <Link
//                   to="/register"
//                   className="btn btn-primary btn-sm"
//                   onClick={() => setMenuOpen(false)}
//                 >
//                   Get Started
//                 </Link>
//               </>

//             )}

//           </nav>

//         </div>

//       </div>

//     </header>
//   );
// }



import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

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
  Receipt,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const landingLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/#features' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'Industries', to: '/#industries' },
  { label: 'Pricing', to: '/#pricing' },
];

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);

  // Show landing navigation only on public home page
  const isHomePage = location.pathname === '/';

  const showLandingLinks =
    isHomePage && !isAuthenticated;

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    window.location.replace('/');
  };

  return (
    <header className="navbar">

      <div className="container navbar-inner">

        {/* SiteForge logo */}
        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
        >
          <span className="brand-icon">
            <Layers size={20} />
          </span>

          <span>SiteForge</span>
        </Link>

        {/* Desktop Home Page Navigation */}
        {showLandingLinks && (
          <nav
            className="landing-nav-links"
            aria-label="Platform navigation"
          >
            {landingLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="landing-nav-link"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}

        {/* Right navigation controls */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >

          {/* Theme toggle */}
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

          {/* Mobile menu */}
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

          {/* Account navigation */}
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
                  onClick={closeMenu}
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>

                {/* Payment history */}
                <Link
                  to="/payment-history"
                  className="btn btn-ghost btn-sm"
                  onClick={closeMenu}
                >
                  <Receipt size={16} />
                  Payment History
                </Link>

                {/* Create website */}
                <Link
                  to="/websites/new"
                  className="btn btn-primary btn-sm"
                  onClick={closeMenu}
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
                {/* Mobile links only on Home page */}
                {showLandingLinks && (
                  <div className="mobile-landing-links">
                    {landingLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        className="btn btn-ghost btn-sm"
                        onClick={closeMenu}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}

                {/* Login */}
                <Link
                  to="/login"
                  className="btn btn-ghost btn-sm"
                  onClick={closeMenu}
                >
                  Log In
                </Link>

                {/* Registration */}
                <Link
                  to="/register"
                  className="btn btn-primary btn-sm"
                  onClick={closeMenu}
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