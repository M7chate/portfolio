import { MapPin } from 'lucide-react'
import Social from '../components/Social.jsx'
import { useLang } from '../hooks/useLang.jsx'
import { site } from '../data/site.js'
export default function Hero() {
  const { t } = useLang()
  const photo = /^(\/|https?:\/\/)/.test(site.photo) ? site.photo : ''
  return (
    <section id="top" className="hero"><div className="wrap hero-grid">
      <div className="hero-copy">
        <p className="status"><span className="dot" aria-hidden="true" />{t.hero.status}</p>
        <h1 className="name">Ayram<br />Muchate</h1>
        <p className="role">{t.hero.title}</p>
        <p className="lead">{t.hero.intro}</p>
        <p className="loc"><MapPin size={16} aria-hidden="true" />{t.hero.loc}</p>
        <div className="cta">
          <a className="btn primary" href="#projects">{t.hero.cta1}</a>
          <a className="btn ghost" href="#contact">{t.hero.cta2}</a>
        </div>
        <Social only={['github', 'linkedin']} />
      </div>
      <div className="avatar" {...(photo ? {} : { 'aria-hidden': true })}>{photo ? <img src={photo} alt="Ayram Muchate" /> : <span>AM</span>}</div>
    </div></section>
  )
}
