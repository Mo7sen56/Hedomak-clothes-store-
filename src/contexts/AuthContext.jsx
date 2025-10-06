import React, { createContext, useContext, useEffect, useState } from 'react';

import toast from 'react-hot-toast';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  
    setUser(null);
    setLoading(false);
  }, []);

  const loadProfile = async (userId) => {
    // Mock: No profile
    setProfile(null);
    setLoading(false);
  };

  const signUp = async (email, password, fullName) => {
    
    const fakeUser = { id: `u_${Date.now()}`, email, full_name: fullName };
    setUser(fakeUser);
    setProfile({ id: fakeUser.id, email, full_name: fullName });
    toast.success('Account created successfully!');
    return { data: { user: fakeUser }, error: null };
  };

  const signIn = async (email, password) => {
  
    const fakeUser = { id: `u_${Date.now()}`, email, full_name: email.split('@')[0] };
    setUser(fakeUser);
    setProfile({ id: fakeUser.id, email: fakeUser.email, full_name: fakeUser.full_name });
    toast.success('Welcome back!');
    return { data: { user: fakeUser }, error: null };
  };

  const signOut = async () => {
    setUser(null);
    setProfile(null);
    toast.success('Logged out successfully');
  };

  const updateProfile = async (updates) => {
    setProfile(prev => ({ ...prev, ...updates }));
    toast.success('Profile updated successfully');
  };

  const value = {
    user,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};