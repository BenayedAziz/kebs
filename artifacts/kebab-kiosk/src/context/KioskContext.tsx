import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '@/data/menu';

export type ScreenType = 'attract' | 'consumption' | 'menu' | 'customize' | 'cart' | 'payment' | 'confirmation';
export type ConsumptionMode = 'dine-in' | 'takeaway' | null;

export interface Customizations {
  base?: string;
  protein?: { id: string; name: string; price: number; color?: string; image?: string };
  garnishes: string[];
  sauces: string[];
}

export interface CartItem {
  id: string; // Unique ID for cart entry
  product: Product;
  quantity: number;
  customizations?: Customizations;
  itemTotal: number;
}

interface KioskContextType {
  screen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  consumptionMode: ConsumptionMode;
  setConsumptionMode: (mode: ConsumptionMode) => void;
  cart: CartItem[];
  addToCart: (product: Product, customizations?: Customizations, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;
  currentItemToCustomize: Product | null;
  setCurrentItemToCustomize: (product: Product | null) => void;
}

const KioskContext = createContext<KioskContextType | undefined>(undefined);

export function KioskProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<ScreenType>('attract');
  const [consumptionMode, setConsumptionMode] = useState<ConsumptionMode>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentItemToCustomize, setCurrentItemToCustomize] = useState<Product | null>(null);

  const addToCart = (product: Product, customizations?: Customizations, quantity: number = 1) => {
    let extraPrice = 0;
    if (customizations?.protein?.price) {
      extraPrice += customizations.protein.price;
    }
    
    const itemTotal = (product.price + extraPrice) * quantity;
    
    const newItem: CartItem = {
      id: Math.random().toString(36).substring(2, 9),
      product,
      quantity,
      customizations,
      itemTotal
    };
    
    setCart((prev) => [...prev, newItem]);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter(item => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) => prev.map(item => {
      if (item.id === cartItemId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        const extraPrice = item.customizations?.protein?.price || 0;
        return {
          ...item,
          quantity: newQuantity,
          itemTotal: (item.product.price + extraPrice) * newQuantity
        };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
    setConsumptionMode(null);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.itemTotal, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <KioskContext.Provider value={{
      screen,
      setScreen,
      consumptionMode,
      setConsumptionMode,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartItemCount,
      currentItemToCustomize,
      setCurrentItemToCustomize
    }}>
      {children}
    </KioskContext.Provider>
  );
}

export function useKiosk() {
  const context = useContext(KioskContext);
  if (context === undefined) {
    throw new Error('useKiosk must be used within a KioskProvider');
  }
  return context;
}
