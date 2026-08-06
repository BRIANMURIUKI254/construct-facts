import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "sw";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (s: { en: string; sw: string }) => string };

const LanguageContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: (s) => s.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem("hasey-lang");
    if (stored === "sw" || stored === "en") setLang(stored);
  }, []);

  const update = (l: Lang) => {
    setLang(l);
    window.localStorage.setItem("hasey-lang", l);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: update, t: (s) => (lang === "sw" ? s.sw : s.en) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
