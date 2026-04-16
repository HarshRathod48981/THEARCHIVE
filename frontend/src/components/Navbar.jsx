import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Compass, User, LogIn, LogOut } from 'lucide-react';
import '../styles/global.css';
import { clearAuth, getAuth } from '../utils/auth';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const auth = getAuth();
  const isLoggedIn = Boolean(auth?.token);
  const profilePath = auth?.username ? `/profile/${auth.username}` : '/profile/me';

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  };

  // Hide navbar on login/signup
  if (location.pathname === '/login' || location.pathname === '/signup') {
    return null;
  }

  return (
    <nav style={navStyle} className="glass-panel">
      <div style={logoContainer}>
        <Link to="/" style={logoStyle}>The Archive</Link>
      </div>
      <div style={linksContainer}>
        <Link to="/explore" style={{ ...linkItemStyle, ...(location.pathname.startsWith('/explore') ? activeLinkStyle : {}) }}><Compass size={18} /> Explore</Link>
        <Link to={profilePath} style={{ ...linkItemStyle, ...(location.pathname.startsWith('/profile') ? activeLinkStyle : {}) }}><User size={18} /> Profile</Link>
      </div>
      <div style={actionContainer}>
        {isLoggedIn ? (
          <button type="button" className="btn btn-primary" onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        ) : (
          <Link to="/login" className="btn btn-primary">
            <LogIn size={16} /> Login
          </Link>
        )}
      </div>
    </nav>
  );
};

const navStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1rem 2rem',
  margin: '1rem auto',
  maxWidth: '1200px',
  position: 'sticky',
  top: '1rem',
  zIndex: 1000,
};

const logoContainer = {
  flex: 1,
};

const logoStyle = {
  fontWeight: 700,
  fontSize: '1.2rem',
  letterSpacing: '-0.03em',
};

const linksContainer = {
  display: 'flex',
  gap: '2rem',
  flex: 2,
  justifyContent: 'center',
};

const actionContainer = {
  flex: 1,
  display: 'flex',
  justifyContent: 'flex-end',
};

const linkItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  fontWeight: 500,
  fontSize: '0.95rem',
  color: 'var(--text)',
  opacity: 0.5,
  transition: 'opacity 0.2s ease, transform 0.2s ease',
};                                                                               
const activeLinkStyle = {
  opacity: 1,
  fontWeight: 600,
};

export default Navbar;
