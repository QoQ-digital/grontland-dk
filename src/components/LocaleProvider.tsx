"use client";

import * as React from "react";

export type Locale = "EN" | "DA";

type Ctx = { locale: Locale; setLocale: (l: Locale) => void };

const LocaleCtx = React.createContext<Ctx>({
  locale: "EN",
  setLocale: () => {},
});

export const LocaleProvider = ({ children }: { children: React.ReactNode }) => {
  const [locale, setLocale] = React.useState<Locale>("EN");

  React.useEffect(() => {
    const saved = (typeof window !== "undefined" &&
      window.localStorage.getItem("gl-locale")) as Locale | null;
    if (saved === "EN" || saved === "DA") {
      setLocale(saved);
      document.documentElement.lang = saved.toLowerCase();
    }
  }, []);

  const update = React.useCallback((l: Locale) => {
    setLocale(l);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("gl-locale", l);
      document.documentElement.lang = l.toLowerCase();
    }
  }, []);

  return (
    <LocaleCtx.Provider value={{ locale, setLocale: update }}>
      {children}
    </LocaleCtx.Provider>
  );
};

export const useLocale = () => React.useContext(LocaleCtx);
