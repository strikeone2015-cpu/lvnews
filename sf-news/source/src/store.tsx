import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { DistrictId } from './data/districts';
import { storage } from './utils';

interface Ctx {
  dark: boolean;
  setDark: (v: boolean) => void;
  print: boolean;
  setPrint: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  district: DistrictId | null;
  setDistrict: (d: DistrictId | null) => void;
}

const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(() => storage.get('sfn-dark') === '1');
  const [print, setPrint] = useState(() => storage.get('sfn-print') === '1');
  const [searchOpen, setSearchOpen] = useState(false);
  const [district, setDistrict] = useState<DistrictId | null>(null);

  useEffect(() => {
    const el = document.documentElement;
    el.classList.toggle('dark', dark && !print);
    el.classList.toggle('print-mode', print);
    storage.set('sfn-dark', dark ? '1' : '0');
    storage.set('sfn-print', print ? '1' : '0');
  }, [dark, print]);

  return (
    <AppCtx.Provider value={{ dark, setDark, print, setPrint, searchOpen, setSearchOpen, district, setDistrict }}>
      {children}
    </AppCtx.Provider>
  );
}

export const useApp = () => {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp вне AppProvider');
  return c;
};
