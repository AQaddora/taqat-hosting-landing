"use client";

import { createContext, useContext, useState, useCallback } from "react";
import type { ReactNode } from "react";

type Lang = "en" | "ar";

const LangCtx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  dir: "ltr" | "rtl";
  t: (en: ReactNode, ar: ReactNode) => ReactNode;
}>({
  lang: "en",
  setLang: () => {},
  dir: "ltr",
  t: (en) => en,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  }, []);

  const t = useCallback((en: ReactNode, ar: ReactNode) => (lang === "ar" ? ar : en), [lang]);

  return (
    <LangCtx.Provider value={{ lang, setLang, dir: lang === "ar" ? "rtl" : "ltr", t }}>
      {children}
    </LangCtx.Provider>
  );
}

export function useLang() {
  return useContext(LangCtx);
}
