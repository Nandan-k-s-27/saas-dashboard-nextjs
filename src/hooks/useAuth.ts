'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  login as loginFn,
  logout as logoutFn,
  isAuthenticated,
  getUser,
  updateUser as updateUserFn,
  User,
} from '@/lib/auth';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      const authenticated = isAuthenticated();
      setIsLoggedIn(authenticated);
      if (authenticated) {
        setUser(getUser());
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = useCallback(
    (email: string, name: string = 'User') => {
      loginFn(email, name);
      setUser({ email, name });
      setIsLoggedIn(true);
      router.push('/dashboard');
    },
    [router]
  );

  const logout = useCallback(() => {
    logoutFn();
    setUser(null);
    setIsLoggedIn(false);
    router.push('/login');
  }, [router]);

  const updateUser = useCallback((userData: Partial<User>) => {
    updateUserFn(userData);
    setUser(prev => (prev ? { ...prev, ...userData } : null));
  }, []);

  return {
    user,
    loading,
    isLoggedIn,
    login,
    logout,
    updateUser,
  };
}

// Hook to protect routes
export function useRequireAuth() {
  const { isLoggedIn, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.push('/login');
    }
  }, [isLoggedIn, loading, router]);

  return { isLoggedIn, loading };
}
