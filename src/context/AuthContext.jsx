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
    // Check if user is logged in on app start
    const savedUser = localStorage.getItem('logisticsUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Mock authentication - in real app, this would be an API call
        const mockUsers = {
          'joshik.driver': { password: 'password123', name: 'Joshik', id: 'D001', vehicle: 'TRK-001' },
          'mary.driver': { password: 'password123', name: 'Mary Johnson', id: 'D002', vehicle: 'TRK-002' },
          'admin': { password: 'admin123', name: 'Admin User', id: 'ADM001', role: 'admin' }
        };

        const mockUser = mockUsers[username];
        if (mockUser && mockUser.password === password) {
          const userData = {
            id: mockUser.id,
            username,
            name: mockUser.name,
            vehicle: mockUser.vehicle,
            role: mockUser.role || 'driver'
          };
          setUser(userData);
          localStorage.setItem('logisticsUser', JSON.stringify(userData));
          resolve(userData);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000); // Simulate network delay
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('logisticsUser');
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};