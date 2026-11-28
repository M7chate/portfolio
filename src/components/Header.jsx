import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLang } from '../hooks/useLang.jsx'
const ids = ['about', 'stack', 'projects', 'certs', 'services', 'contact']
export default function Header() {
  const { t, lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header className="header">
      <div className="wrap bar">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>AM</a>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main">
          {ids.map((id) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t.nav[id]}</a>)}
        </nav>
        <button className="lang" onClick={() => setLang(lang === 'en' ? 'pt' : 'en')} aria-label={t.langAria}>{t.langLabel}</button>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t.menu}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
