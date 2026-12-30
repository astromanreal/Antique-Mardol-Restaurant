import React, {createContext, useContext, useEffect, useState} from 'react';
import {
  DEFAULT_OWNER_PROFILE,
  DEFAULT_SHIFT_NOTICES,
  MENU_ITEMS,
  OwnerProfile,
  ShiftNotices,
} from '../data/restaurantData';

export type ThemeMode = 'light' | 'dark';

export interface ReservationEntry {
  id: string;
  name: string;
  phone: string;
  email: string;
  date: string;
  shift: 'Lunch' | 'Dinner';
  timeSlot: string;
  guests: string;
  notes: string;
  createdAt: string;
}

interface RestaurantContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  prices: Record<string, number>;
  updatePrice: (id: string, value: number) => void;
  resetPrices: () => void;
  owner: OwnerProfile;
  updateOwner: (partial: Partial<OwnerProfile>) => void;
  resetOwner: () => void;
  notices: ShiftNotices;
  updateNotices: (partial: Partial<ShiftNotices>) => void;
  resetNotices: () => void;
  reservations: ReservationEntry[];
  addReservation: (entry: Omit<ReservationEntry, 'id' | 'createdAt'>) => ReservationEntry;
}

const STORAGE_KEYS = {
  theme: 'antique_mardol_theme',
  prices: 'antique_mardol_prices_v1',
  owner: 'antique_mardol_owner_v1',
  notices: 'antique_mardol_notices_v1',
  reservations: 'antique_mardol_reservations_v1',
} as const;

function buildDefaultPrices(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const item of MENU_ITEMS) {
    map[item.id] = item.defaultPrice;
  }
  return map;
}

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const RestaurantContext = createContext<RestaurantContextValue | null>(null);

export function RestaurantProvider({children}: {children: React.ReactNode}) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.theme);
      if (saved === 'dark' || saved === 'light') return saved;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {
      // ignore storage access issues
    }
    return 'light';
  });

  const [prices, setPrices] = useState<Record<string, number>>(() => ({
    ...buildDefaultPrices(),
    ...safeReadJson<Record<string, number>>(STORAGE_KEYS.prices, {}),
  }));

  const [owner, setOwner] = useState<OwnerProfile>(() => ({
    ...DEFAULT_OWNER_PROFILE,
    ...safeReadJson<Partial<OwnerProfile>>(STORAGE_KEYS.owner, {}),
  }));

  const [notices, setNotices] = useState<ShiftNotices>(() => ({
    ...DEFAULT_SHIFT_NOTICES,
    ...safeReadJson<Partial<ShiftNotices>>(STORAGE_KEYS.notices, {}),
  }));

  const [reservations, setReservations] = useState<ReservationEntry[]>(() =>
    safeReadJson<ReservationEntry[]>(STORAGE_KEYS.reservations, [])
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.prices, JSON.stringify(prices));
    } catch {
      // ignore
    }
  }, [prices]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.owner, JSON.stringify(owner));
    } catch {
      // ignore quota errors when a large image is uploaded
    }
  }, [owner]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notices, JSON.stringify(notices));
    } catch {
      // ignore
    }
  }, [notices]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(reservations));
    } catch {
      // ignore
    }
  }, [reservations]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const updatePrice = (id: string, value: number) => {
    const safeVal = Number.isFinite(value) && value >= 0 ? Math.round(value) : 0;
    setPrices((prev) => ({...prev, [id]: safeVal}));
  };

  const resetPrices = () => {
    setPrices(buildDefaultPrices());
  };

  const updateOwner = (partial: Partial<OwnerProfile>) => {
    setOwner((prev) => ({...prev, ...partial}));
  };

  const resetOwner = () => {
    setOwner(DEFAULT_OWNER_PROFILE);
  };

  const updateNotices = (partial: Partial<ShiftNotices>) => {
    setNotices((prev) => ({...prev, ...partial}));
  };

  const resetNotices = () => {
    setNotices(DEFAULT_SHIFT_NOTICES);
  };

  const addReservation = (entry: Omit<ReservationEntry, 'id' | 'createdAt'>) => {
    const created: ReservationEntry = {
      ...entry,
      id: `AM-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };
    setReservations((prev) => [created, ...prev].slice(0, 10));
    return created;
  };

  return (
    <RestaurantContext.Provider
      value={{
        theme,
        toggleTheme,
        prices,
        updatePrice,
        resetPrices,
        owner,
        updateOwner,
        resetOwner,
        notices,
        updateNotices,
        resetNotices,
        reservations,
        addReservation,
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const ctx = useContext(RestaurantContext);
  if (!ctx) {
    throw new Error('useRestaurant must be used within RestaurantProvider');
  }
  return ctx;
}
