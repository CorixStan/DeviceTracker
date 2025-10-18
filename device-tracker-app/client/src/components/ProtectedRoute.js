import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import GoogleLogin from './GoogleLogin';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Yükleniyor...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <GoogleLogin />;
  }

  return children;
};

export default ProtectedRoute;
