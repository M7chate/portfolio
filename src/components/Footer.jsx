import { ArrowUp } from 'lucide-react'
import Social from './Social.jsx'
import { useLang } from '../hooks/useLang.jsx'
import { site } from '../data/site.js'
export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer"><div className="wrap foot">
      <div><strong>{site.name}</strong><p className="muted">{t.hero.title}</p>
        <p className="muted small">© {new Date().getFullYear()} {site.name}. {t.footer.rights}</p></div>
      <Social />
      <a className="btn ghost" href="#top"><ArrowUp size={16} aria-hidden="true" />{t.footer.top}</a>
    </div></footer>
  )
}
