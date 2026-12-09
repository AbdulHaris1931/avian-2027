import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { avianService } from '@/services/avianService';
import type { AppRole, RegistrationRecord } from '@/types/avian';

export interface AuthSession {
  email: string;
  name: string;
  role: AppRole;
  registrationCode?: string;
}

interface AuthContextValue {
  session: AuthSession | null;
  loading: boolean;
  loginParticipant: (emailOrCode: string) => Promise<RegistrationRecord>;
  loginStaff: (email: string, password: string) => Promise<AuthSession>;
  logout: () => Promise<void>;
  hasRole: (roles: AppRole[]) => boolean;
}

const SESSION_KEY = 'avian27_session_v1';
const AuthContext = createContext<AuthContextValue | null>(null);

function safeReadSession(): AuthSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

function safeWriteSession(value: AuthSession | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (value) window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(value));
    else window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore storage errors in Safari Private Mode or restricted in-app WebViews
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(safeReadSession);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const client = supabase;
    if (!client) return;
    setLoading(true);
    client.auth
      .getSession()
      .then(async ({ data }) => {
        const user = data.session?.user;
        if (user?.email) {
          const { data: roleRow } = await client
            .from('user_roles')
            .select('role')
            .eq('user_id', user.id)
            .maybeSingle();
          const next: AuthSession = {
            email: user.email,
            name: (user.user_metadata?.full_name as string | undefined) || user.email.split('@')[0],
            role: (roleRow?.role as AppRole | undefined) || 'participant',
          };
          setSession(next);
          safeWriteSession(next);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const loginParticipant = useCallback(async (emailOrCode: string): Promise<RegistrationRecord> => {
    const reg = await avianService.getRegistrationByCodeOrEmail(emailOrCode);
    if (!reg) {
      throw new Error('No AVIAN 2027 registration found for that email address or Registration ID.');
    }
    const next: AuthSession = {
      email: reg.email,
      name: reg.participant_name,
      role: 'participant',
      registrationCode: reg.registration_code,
    };
    setSession(next);
    safeWriteSession(next);
    return reg;
  }, []);

  const loginStaff = useCallback(async (email: string, password: string): Promise<AuthSession> => {
    if (!supabase) {
      throw new Error('Supabase authentication is not configured.');
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error || !data.user) throw new Error(error?.message || 'Invalid staff credentials.');
    const { data: roleRow } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', data.user.id)
      .maybeSingle();
    const role = (roleRow?.role as AppRole | undefined) || 'participant';
    if (role === 'participant') {
      await supabase.auth.signOut();
      throw new Error('This account does not have staff or administrator permissions.');
    }
    const next: AuthSession = {
      email: data.user.email || email,
      name: (data.user.user_metadata?.full_name as string | undefined) || email.split('@')[0],
      role,
    };
    setSession(next);
    safeWriteSession(next);
    return next;
  }, []);

  const logout = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut().catch(() => {});
    }
    setSession(null);
    safeWriteSession(null);
  }, []);

  const hasRole = useCallback(
    (roles: AppRole[]) => {
      if (!session) return false;
      return roles.includes(session.role);
    },
    [session]
  );

  return (
    <AuthContext.Provider value={{ session, loading, loginParticipant, loginStaff, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
