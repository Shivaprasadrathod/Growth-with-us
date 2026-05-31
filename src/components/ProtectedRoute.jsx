import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user, loading, isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh',
        color: 'var(--text-secondary)'
      }}>
        <div className="pulse" style={{ fontSize: '1.2rem', fontWeight: 500 }}>
          Authenticating session...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Redirect to login page and remember the originating location
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireAdmin && !isAdmin) {
    // Authenticated but not an administrator, redirect back to home page
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
