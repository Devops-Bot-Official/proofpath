import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, getCurrentUser, addFunds } from '@/lib/api';

interface AppContextType {
  currentUser: User | null;
  refreshUser: () => Promise<void>;
  addDemoFunds: (amount: number) => Promise<void>;
  openCreateGoal: boolean;
  setOpenCreateGoal: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [openCreateGoal, setOpenCreateGoal] = useState<boolean>(false);

  const refreshUser = async () => {
    const u = await getCurrentUser();
    setCurrentUser(u);
  };

  const addDemoFunds = async (amount: number) => {
    await addFunds(amount);
    await refreshUser();
  };

  useEffect(() => {
    refreshUser();
  }, []);

  return (
    <AppContext.Provider value={{ currentUser, refreshUser, addDemoFunds, openCreateGoal, setOpenCreateGoal }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
