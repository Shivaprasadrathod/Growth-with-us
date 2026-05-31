import React, { useState } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Header.module.css';
import { 
  Menu, 
  X, 
  LogOut, 
  User, 
  LayoutDashboard, 
  Home, 
  Briefcase, 
  Image as ImageIcon, 
  BookOpen, 
  Mail,
  UserCheck
} from 'lucide-react';

const Header = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDrawer = () => setIsDrawerOpen(!isDrawerOpen);
  const closeDrawer = () => setIsDrawerOpen(false);

  const handleLogout = () => {
    logout();
    closeDrawer();
    navigate('/');
  };

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About', path: '/about', icon: Briefcase },
    { name: 'Gallery', path: '/gallery', icon: ImageIcon },
    { name: 'Daily Activities', path: '/activities', icon: BookOpen },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  return (
    <header className={styles.navbar}>
      <div className={styles.navContainer}>
        {/* Logo */}
        <Link to="/" className={styles.logo} onClick={closeDrawer}>
          Portfolio<span className={styles.logoDot}>.</span>
        </Link>

        {/* Desktop Links */}
        <nav className={styles.navLinks}>
          {navItems.map((item) => (
            <NavLink 
              key={item.name} 
              to={item.path}
              className={({ isActive }) => isActive ? `${styles.navLink} ${styles.activeLink}` : styles.navLink}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Authentication Section */}
        <div className={styles.authSection}>
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link to="/admin" className={styles.adminBtn}>
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>
              )}
              <div className={styles.userBadge}>
                <User size={14} />
                <span className={styles.userName}>{user.name}</span>
                <button onClick={handleLogout} className={styles.logoutBtn} title="Sign Out">
                  <LogOut size={14} />
                </button>
              </div>
            </>
          ) : (
            <button onClick={() => navigate('/login')} className={styles.loginBtn}>
              Sign In
            </button>
          )}
        </div>

        {/* Hamburger Toggler */}
        <button className={styles.hamburger} onClick={toggleDrawer} aria-label="Toggle Navigation Menu">
          {isDrawerOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Mobile Navigation Drawer */}
        <div className={`${styles.mobileDrawer} ${isDrawerOpen ? styles.mobileDrawerOpen : ''}`}>
          <ul className={styles.mobileLinks}>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.name}>
                  <NavLink 
                    to={item.path}
                    onClick={closeDrawer}
                    className={({ isActive }) => isActive ? `${styles.mobileLink} ${styles.mobileLinkActive}` : styles.mobileLink}
                  >
                    <Icon size={18} />
                    {item.name}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <div className={styles.mobileAuthSection}>
            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <Link to="/admin" className={styles.adminBtn} onClick={closeDrawer} style={{ justifyContent: 'center', padding: '0.65rem' }}>
                    <LayoutDashboard size={18} />
                    Admin Dashboard
                  </Link>
                )}
                <div className={styles.mobileUserBadge}>
                  <div className={styles.info}>
                    <User size={16} />
                    <span className={styles.userName}>{user.name}</span>
                  </div>
                  <button onClick={handleLogout} className={styles.logoutBtn} title="Sign Out">
                    <LogOut size={16} />
                  </button>
                </div>
              </>
            ) : (
              <button onClick={() => { closeDrawer(); navigate('/login'); }} className={styles.loginBtn} style={{ width: '100%', padding: '0.75rem' }}>
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
