import React, { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from './ToastContext';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('viora_user', null);
  const { showToast } = useToast();

  const login = useCallback((email, password, remember = true) => {
    // Mock: any credentials work, just check email format
    const stored = JSON.parse(localStorage.getItem('viora_accounts') || '[]');
    const account = stored.find(a => a.email === email);
    if (!account) {
      return { success: false, error: 'No account found with this email.' };
    }
    if (account.password !== password) {
      return { success: false, error: 'Incorrect password.' };
    }
    const userData = { id: account.id, name: account.name, email: account.email, avatar: account.name.charAt(0).toUpperCase() };
    setUser(userData);
    showToast(`Welcome back, ${account.name.split(' ')[0]}!`, 'success');
    return { success: true };
  }, [setUser, showToast]);

  const signup = useCallback((name, email, password) => {
    const stored = JSON.parse(localStorage.getItem('viora_accounts') || '[]');
    if (stored.find(a => a.email === email)) {
      return { success: false, error: 'An account with this email already exists.' };
    }
    const newAccount = { id: Date.now(), name, email, password };
    localStorage.setItem('viora_accounts', JSON.stringify([...stored, newAccount]));
    const userData = { id: newAccount.id, name, email, avatar: name.charAt(0).toUpperCase() };
    setUser(userData);
    showToast(`Welcome to Viora, ${name.split(' ')[0]}!`, 'success');
    return { success: true };
  }, [setUser, showToast]);

  const logout = useCallback(() => {
    setUser(null);
    showToast('You have been signed out.', 'info');
  }, [setUser, showToast]);

  const updateProfile = useCallback((updates) => {
    setUser(prev => ({ ...prev, ...updates }));
    // Also update in accounts store
    const stored = JSON.parse(localStorage.getItem('viora_accounts') || '[]');
    const updated = stored.map(a => a.email === user?.email ? { ...a, ...updates } : a);
    localStorage.setItem('viora_accounts', JSON.stringify(updated));
    showToast('Profile updated successfully.', 'success');
  }, [setUser, user, showToast]);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
