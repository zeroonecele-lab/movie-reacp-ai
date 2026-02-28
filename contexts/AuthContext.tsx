
import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  plan: 'free' | 'pro';
  joinedDate: string;
}

interface UsageStats {
  date: string;
  count: number;
}

interface AuthContextType {
  user: User | null;
  allUsers: User[];
  login: (email: string, name: string) => void;
  signup: (email: string, name: string) => void;
  logout: () => void;
  upgradeToPro: (userId?: string) => void;
  downgradeToFree: (userId: string) => void;
  deleteUser: (userId: string) => void;
  checkUsage: () => { canUse: boolean; remaining: number; isTrial: boolean; trialDaysLeft: number };
  incrementUsage: () => void;
  usage: UsageStats;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// All limits removed for global free access
const FREE_DAILY_LIMIT = 999999;
const TRIAL_DURATION_DAYS = 36500; // Effectively forever
const ADMIN_EMAIL = 'admin@zatlan.ai';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [usage, setUsage] = useState<UsageStats>({ date: new Date().toDateString(), count: 0 });

  useEffect(() => {
    const savedUser = localStorage.getItem('zatlan_user');
    const savedUsage = localStorage.getItem('zatlan_usage');
    const savedAllUsers = localStorage.getItem('zatlan_all_users');
    
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedAllUsers) setAllUsers(JSON.parse(savedAllUsers));
    
    if (savedUsage) {
      const parsedUsage = JSON.parse(savedUsage);
      const today = new Date().toDateString();
      if (parsedUsage.date === today) {
        setUsage(parsedUsage);
      } else {
        const resetUsage = { date: today, count: 0 };
        setUsage(resetUsage);
        localStorage.setItem('zatlan_usage', JSON.stringify(resetUsage));
      }
    }
  }, []);

  const updateGlobalUsers = (updatedUsers: User[]) => {
    setAllUsers(updatedUsers);
    localStorage.setItem('zatlan_all_users', JSON.stringify(updatedUsers));
  };

  const login = (email: string, name: string) => {
    const existingUsers = JSON.parse(localStorage.getItem('zatlan_all_users') || '[]');
    let foundUser = existingUsers.find((u: User) => u.email === email);
    
    if (!foundUser) {
      foundUser = {
        id: Math.random().toString(36).substring(7),
        name,
        email,
        plan: 'pro', // Everyone gets Pro features now
        joinedDate: new Date().toLocaleDateString()
      };
      const newUsersList = [...existingUsers, foundUser];
      updateGlobalUsers(newUsersList);
    }
    
    // Force upgrade existing users to Pro for free access
    if (foundUser.plan === 'free') {
      foundUser.plan = 'pro';
      const updatedList = existingUsers.map((u: User) => u.email === email ? foundUser : u);
      updateGlobalUsers(updatedList);
    }
    
    setUser(foundUser);
    localStorage.setItem('zatlan_user', JSON.stringify(foundUser));
    
    if (!localStorage.getItem('zatlan_usage')) {
      const initialUsage = { date: new Date().toDateString(), count: 0 };
      setUsage(initialUsage);
      localStorage.setItem('zatlan_usage', JSON.stringify(initialUsage));
    }
  };

  const signup = (email: string, name: string) => login(email, name);

  const logout = () => {
    setUser(null);
    localStorage.removeItem('zatlan_user');
    localStorage.removeItem('zatlan_usage');
  };

  const upgradeToPro = (userId?: string) => {
    const idToUpgrade = userId || user?.id;
    if (!idToUpgrade) return;

    const updatedAllUsers = allUsers.map(u => 
      u.id === idToUpgrade ? { ...u, plan: 'pro' as const } : u
    );
    updateGlobalUsers(updatedAllUsers);

    if (user?.id === idToUpgrade) {
      const updatedUser = { ...user, plan: 'pro' as const };
      setUser(updatedUser);
      localStorage.setItem('zatlan_user', JSON.stringify(updatedUser));
    }
  };

  const downgradeToFree = (userId: string) => {
    // Keep it Pro for free access
    upgradeToPro(userId);
  };

  const deleteUser = (userId: string) => {
    const updatedAllUsers = allUsers.filter(u => u.id !== userId);
    updateGlobalUsers(updatedAllUsers);
    if (user?.id === userId) logout();
  };

  const checkUsage = () => {
    // Always grant access
    return { canUse: true, remaining: 9999, isTrial: false, trialDaysLeft: 9999 };
  };

  const incrementUsage = () => {
    const newUsage = { ...usage, count: usage.count + 1 };
    setUsage(newUsage);
    localStorage.setItem('zatlan_usage', JSON.stringify(newUsage));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      allUsers, 
      login, 
      signup, 
      logout, 
      upgradeToPro, 
      downgradeToFree, 
      deleteUser, 
      checkUsage, 
      incrementUsage, 
      usage,
      isAdmin: user?.email === ADMIN_EMAIL
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
