import { createContext, useContext, useEffect, useState } from 'react'
import { copy } from '../data/copy.js'
const Ctx = createContext(null)
export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { const s = localStorage.getItem('lang'); return s === 'pt' || s === 'en' ? s : 'en' } catch { return 'en' }
  })
  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-MZ' : 'en'
    try { localStorage.setItem('lang', lang) } catch { /* storage indisponível */ }
  }, [lang])
  return <Ctx.Provider value={{ lang, setLang, t: copy[lang] }}>{children}</Ctx.Provider>
}
export const useLang = () => useContext(Ctx)
