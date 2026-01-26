'use client';

import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import useUser from '@/hooks/useUser';

export default function AuthInitializer({ children }: { children: React.ReactNode }) {
  const { getCurrentUser } = useAuth();
  const { setLoading } = useUser();

  useEffect(() => {
    const initAuth = async () => {
      setLoading(true);
      try {
        await getCurrentUser();
      } catch (error) {
        console.error('Failed to initialize auth:', error);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  return <>{children}</>;
}