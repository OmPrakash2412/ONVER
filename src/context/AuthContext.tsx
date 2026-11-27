'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserProfile, UserRole } from '@/types';
import { createClient } from '@/lib/supabase/client';

interface AuthContextType {
  user: (UserProfile & { onboardingCompleted?: boolean }) | null;
  role: UserRole | 'customer' | 'freelancer';
  isAuthenticated: boolean;
  isLoading: boolean;
  refreshSession: () => Promise<void>;
  logout: () => Promise<void>;
  // Kept for type compatibility in legacy evaluator components; no-op in production auth mode
  loginAs: (role: UserRole, businessId?: string, studentId?: string) => void;
  switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<(UserProfile & { onboardingCompleted?: boolean }) | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    const supabase = createClient();
    if (!supabase) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();

      if (!authUser || !authUser.email_confirmed_at) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('id, full_name, email, role, account_status, onboarding_completed, created_at')
        .eq('id', authUser.id)
        .single();

      if (!profile || profile.account_status === 'suspended') {
        setUser(null);
        setIsLoading(false);
        return;
      }

      const mappedRole: UserRole =
        profile.role === 'admin'
          ? 'admin'
          : profile.role === 'freelancer'
            ? 'student_partner'
            : 'business_owner';

      setUser({
        id: profile.id,
        email: profile.email,
        fullName: profile.full_name,
        role: mappedRole,
        onboardingCompleted: profile.onboarding_completed,
        createdAt: profile.created_at,
      });
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSession();

    const supabase = createClient();
    if (!supabase) return;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      refreshSession();
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [refreshSession]);

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  };

  // Client-side role switching is disabled for security; roles come from Supabase profiles.
  const loginAs = () => {};
  const switchRole = () => {};

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || 'business_owner',
        isAuthenticated: !!user,
        isLoading,
        refreshSession,
        logout,
        loginAs,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
