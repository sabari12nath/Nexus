"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { useRouter } from 'next/navigation';
import { Models } from 'appwrite';

interface AuthContextType {
  user: Models.User<Models.Preferences> | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USER: Models.User<Models.Preferences> = {
  $id: 'demo-doctor-1',
  $createdAt: '2025-01-01T00:00:00.000Z',
  $updatedAt: '2025-01-01T00:00:00.000Z',
  name: 'Dr. James',
  registration: '2025-01-01T00:00:00.000Z',
  status: true,
  labels: ['doctor'],
  passwordUpdate: '2025-01-01T00:00:00.000Z',
  email: 'dr.james@nexusclinic.local',
  phone: '',
  emailVerification: true,
  phoneVerification: false,
  mfa: false,
  prefs: {},
  targets: [],
  accessedAt: '2025-01-01T00:00:00.000Z',
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Models.User<Models.Preferences> | null>(DEMO_USER);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Auto-login with demo user when Appwrite is not configured
  useEffect(() => {
    const checkAuth = async () => {
      if (!process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT || !process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID) {
        setUser(DEMO_USER);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser ?? DEMO_USER);
      } catch (error) {
        console.error('Auth check failed, falling back to demo user:', error);
        setUser(DEMO_USER);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Login handler
  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      await authService.login({ email, password });
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
      router.push('/'); // Redirect to dashboard after login
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Register handler
  const register = async (email: string, password: string, name: string) => {
    setLoading(true);
    try {
      await authService.register({ email, password, name });
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
      router.push('/'); // Redirect to dashboard after registration
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Logout handler (resets to demo user while dummy auto-login is active)
  const logout = async () => {
    setLoading(true);
    try {
      if (process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT && process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID) {
        await authService.logout();
      }
      setUser(DEMO_USER);
      router.push('/');
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook to use the auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}