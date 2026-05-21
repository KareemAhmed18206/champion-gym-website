import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'member' | 'admin';
  avatar?: string;
}

export interface Subscription {
  id: string;
  userId: string;
  plan: 'monthly' | 'two-month' | 'quarterly' | 'semi-annual' | 'annual';
  startDate: string;
  endDate: string;
  status: 'active' | 'paused' | 'expired';
  pausedDays: number;
  pauseStartDate?: string;
  price: number;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<void>;
  subscription: Subscription | null;
  updateSubscription: (subscription: Subscription) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);

  useEffect(() => {
    // Load user from localStorage
    const savedUser = localStorage.getItem('champion_gym_user');
    const savedSubscription = localStorage.getItem('champion_gym_subscription');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedSubscription) {
      setSubscription(JSON.parse(savedSubscription));
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Mock authentication - in real app, this would call an API
    if (email === 'admin@championgym.com' && password === 'admin123') {
      const adminUser: User = {
        id: 'admin-1',
        name: 'Admin User',
        email: 'admin@championgym.com',
        role: 'admin',
      };
      setUser(adminUser);
      localStorage.setItem('champion_gym_user', JSON.stringify(adminUser));
    } else if (email && password) {
      const memberUser: User = {
        id: 'user-' + Date.now(),
        name: email.split('@')[0],
        email,
        role: 'member',
      };
      setUser(memberUser);
      localStorage.setItem('champion_gym_user', JSON.stringify(memberUser));
      
      // Create a demo subscription
      const demoSubscription: Subscription = {
        id: 'sub-' + Date.now(),
        userId: memberUser.id,
        plan: 'monthly',
        startDate: new Date().toISOString(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        pausedDays: 0,
        price: 500,
      };
      setSubscription(demoSubscription);
      localStorage.setItem('champion_gym_subscription', JSON.stringify(demoSubscription));
    }
  };

  const register = async (name: string, email: string, password: string) => {
    const newUser: User = {
      id: 'user-' + Date.now(),
      name,
      email,
      role: 'member',
    };
    setUser(newUser);
    localStorage.setItem('champion_gym_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    setSubscription(null);
    localStorage.removeItem('champion_gym_user');
    localStorage.removeItem('champion_gym_subscription');
  };

  const updateSubscription = (newSubscription: Subscription) => {
    setSubscription(newSubscription);
    localStorage.setItem('champion_gym_subscription', JSON.stringify(newSubscription));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, subscription, updateSubscription }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
