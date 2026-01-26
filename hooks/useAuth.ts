'use client';

import { useState } from 'react';
import useUser from '@/hooks/useUser';

interface SignupData {
  email: string;
  password: string;
  name: string;
}

interface LoginData {
  email: string;
  password: string;
}

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setUser, setIsAuthenticated, setLoading: setGlobalLoading, logout: globalLogout } = useUser();

  const signup = async (data: SignupData) => {
    setLoading(true);
    setError(null);
    setGlobalLoading(true);

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Signup failed');
      }

      // Automatically login after signup
      await login({ email: data.email, password: data.password });
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
      setGlobalLoading(false);
    }
  };

  const login = async (data: LoginData) => {
    setLoading(true);
    setError(null);
    setGlobalLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Login failed');
      }

      setUser(result.user);
      setIsAuthenticated(true);
      
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
      setGlobalLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Logout failed');
      }

      globalLogout();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getCurrentUser = async () => {
    setGlobalLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/me');

      if (!response.ok) {
        if (response.status === 401) {
          // Not authenticated, clear local state
          globalLogout();
          return null;
        }
        throw new Error('Failed to fetch user');
      }

      const result = await response.json();
      setUser(result.user);
      setIsAuthenticated(true);
      
      return result.user;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      globalLogout();
      return null;
    } finally {
      setGlobalLoading(false);
    }
  };

  return {
    signup,
    login,
    logout,
    getCurrentUser,
    loading,
    error,
  };
}