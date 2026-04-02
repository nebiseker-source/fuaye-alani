import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface CartItem {
  id: string;
  playTitle: string;
  venueName: string;
  seats: string[];
  totalPrice: number;
}

interface AppContextType {
  cart: CartItem | null;
  addToCart: (item: CartItem) => void;
  clearCart: () => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (val: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const addToCart = (item: CartItem) => setCart(item);
  const clearCart = () => setCart(null);

  return (
    <AppContext.Provider value={{ cart, addToCart, clearCart, isLoggedIn, setIsLoggedIn }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
