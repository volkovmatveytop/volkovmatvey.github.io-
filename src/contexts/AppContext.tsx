import React, { createContext, useContext, useState, useCallback } from 'react';
import { Screen } from '../types';
import { tokenStore } from '../api/client';
import type { VerifyOtpResponse } from '../api/auth';

// ── Типы ──────────────────────────────────────────────────

export type UserRole = 'WORKER' | 'MASTER' | 'HR' | 'ADMIN';

export interface AuthUser {
  id: string;
  phone: string;
  role: UserRole;
  workerId: string | null;
  needsEnterpriseBinding: boolean;
}

interface AppContextValue {
  // Навигация
  screen: Screen;
  navigate: (s: Screen) => void;

  // Параметры текущего экрана
  taskId: string | null;
  setTaskId: (id: string | null) => void;

  // Авторизация
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (response: VerifyOtpResponse) => void;
  logout: () => void;

  // Флаги
  isNewUser: boolean;
}

// ── Context ────────────────────────────────────────────────

const AppContext = createContext<AppContextValue>({
  screen: 'onboarding',
  navigate: () => {},
  taskId: null,
  setTaskId: () => {},
  user: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
  isNewUser: false,
});

export const useApp = () => useContext(AppContext);

// ── Provider ───────────────────────────────────────────────

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [screen, setScreen] = useState<Screen>('onboarding');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isNewUser, setIsNewUser] = useState(false);
  const [taskId, setTaskId] = useState<string | null>(null);

  const navigate = useCallback((s: Screen) => setScreen(s), []);

  const login = useCallback((response: VerifyOtpResponse) => {
    // tokenStore.setTokens уже вызван в api/auth.ts → verifyOtp()
    setUser(response.user);
    setIsNewUser(response.isNewUser);

    // Маршрутизация после входа
    if (response.user.needsEnterpriseBinding) {
      setScreen('factory-binding');
    } else if (response.isNewUser) {
      setScreen('onboarding-slides');
    } else {
      // TODO: заменить на API — определять наличие смены из /api/shifts/today
      setScreen('dashboard');
    }
  }, []);

  const logout = useCallback(() => {
    tokenStore.clear();
    setUser(null);
    setIsNewUser(false);
    setScreen('onboarding');
  }, []);

  return (
    <AppContext.Provider value={{
      screen,
      navigate,
      taskId,
      setTaskId,
      user,
      isAuthenticated: user !== null,
      login,
      logout,
      isNewUser,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
