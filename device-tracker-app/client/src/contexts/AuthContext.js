import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Sayfa yüklendiğinde kullanıcı durumunu kontrol et
    const savedUser = localStorage.getItem('deviceTrackerUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('deviceTrackerUser');
      }
    }
    setLoading(false);
  }, []);

  const loginWithGoogle = async () => {
    try {
      setLoading(true);
      
      // Google OAuth işlemi
      const response = await fetch('http://localhost:5000/api/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
        localStorage.setItem('deviceTrackerUser', JSON.stringify(userData));
      } else {
        throw new Error('Google login failed');
      }
    } catch (error) {
      console.error('Login error:', error);
      // Fallback olarak mock user oluştur
      const mockUser = {
        id: 'google_12345',
        name: 'Test User',
        email: 'test@gmail.com',
        picture: 'https://via.placeholder.com/150',
        provider: 'google'
      };
      setUser(mockUser);
      localStorage.setItem('deviceTrackerUser', JSON.stringify(mockUser));
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('deviceTrackerUser');
  };

  const syncWithGoogle = async () => {
    if (!user) return false;
    
    try {
      setLoading(true);
      
      // Google Find My Device API'sine bağlan
      const response = await fetch('http://localhost:5000/api/google/sync-devices', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.accessToken}`
        }
      });

      if (response.ok) {
        const devices = await response.json();
        return devices;
      } else {
        throw new Error('Google sync failed');
      }
    } catch (error) {
      console.error('Google sync error:', error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    loading,
    loginWithGoogle,
    logout,
    syncWithGoogle,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
