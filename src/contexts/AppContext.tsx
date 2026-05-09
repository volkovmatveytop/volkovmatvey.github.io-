import React, { createContext, useContext, useState } from 'react';
import { Screen } from '../types';

interface AppContextValue {
  screen: Screen;
  navigate: (s: Screen) => void;
}

const AppContext = createContext<AppContextValue>({
  screen: 'onboarding',
  navigate: () => {},
});

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [screen, setScreen] = useState<Screen>('onboarding');
  const navigate = (s: Screen) => setScreen(s);

  return (
    <AppContext.Provider value={{ screen, navigate }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;
