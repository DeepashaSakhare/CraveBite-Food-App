import React, { createContext, useContext, useMemo, useState } from 'react';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tags: string[];
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
}

interface AppContextType {
  isLoggedIn: boolean;
  user: User | null;
  categories: { id: string; name: string; icon: string }[];
  menuItems: MenuItem[];
  cartItems: CartItem[];
  signIn: (user: User) => void;
  signUp: (user: User) => void;
  signOut: () => void;
  addToCart: (item: MenuItem) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const categories = [
  {
    id: '1',
    name: 'Pizza',
    icon: 'pizza',
    image: 'https://images.unsplash.com/photo-1601924582975-4b86f3e575da?auto=format&fit=crop&w=180&q=80',
  },
  {
    id: '2',
    name: 'Burger',
    icon: 'fast-food',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=180&q=80',
  },
  {
    id: '3',
    name: 'Salad',
    icon: 'leaf',
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=180&q=80',
  },
  {
    id: '4',
    name: 'Dessert',
    icon: 'ice-cream',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=180&q=80',
  },
  {
    id: '5',
    name: 'Coffee',
    icon: 'cafe',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=180&q=80',
  },
];

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic cheese pizza with fresh basil.',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1601924582975-4b86f3e575da?auto=format&fit=crop&w=800&q=80',
    tags: ['Pizza', 'Cheese'],
  },
  {
    id: '2',
    name: 'Veggie Burger',
    description: 'Double patty burger with fresh greens.',
    price: 9.49,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    tags: ['Burger', 'Vegetarian'],
  },
  {
    id: '3',
    name: 'Caesar Salad',
    description: 'Crisp lettuce with parmesan and croutons.',
    price: 7.25,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    tags: ['Salad', 'Healthy'],
  },
  {
    id: '4',
    name: 'Chocolate Cake',
    description: 'Rich chocolate cake with berry compote.',
    price: 5.5,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80',
    tags: ['Dessert', 'Sweet'],
  },
  {
    id: '5',
    name: 'Vanilla Latte',
    description: 'Creamy latte with vanilla syrup.',
    price: 4.25,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80',
    tags: ['Coffee', 'Drink'],
  },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const signIn = (newUser: User) => {
    setUser(newUser);
    setIsLoggedIn(true);
  };

  const signUp = (newUser: User) => {
    setUser(newUser);
    setIsLoggedIn(true);
  };

  const signOut = () => {
    setUser(null);
    setIsLoggedIn(false);
    setCartItems([]);
  };

  const addToCart = (item: MenuItem) => {
    setCartItems((current) => {
      const existing = current.find((value) => value.id === item.id);
      if (existing) {
        return current.map((value) =>
          value.id === item.id ? { ...value, quantity: value.quantity + 1 } : value
        );
      }
      return [...current, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCartItems((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCartItems((current) => current.filter((item) => item.id !== id));
  };

  const clearCart = () => setCartItems([]);

  const value = useMemo(
    () => ({
      isLoggedIn,
      user,
      categories,
      menuItems,
      cartItems,
      signIn,
      signUp,
      signOut,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
    }),
    [cartItems, isLoggedIn, user]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
