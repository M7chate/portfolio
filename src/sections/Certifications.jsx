import { BadgeCheck } from 'lucide-react'
import Section from '../components/Section.jsx'
import { useLang } from '../hooks/useLang.jsx'
import { certs, safeUrl } from '../data/site.js'
export default function Certifications() {
  const { t } = useLang()
  return (
    <Section id="certs" title={t.certs.title}>
      <ul className="certs">
        {certs.map((c) => {
          const link = safeUrl(c.link)
          return (
            <li key={c.id} className="cert">
              <BadgeCheck size={22} aria-hidden="true" />
              <div><strong>{c.title}</strong><p className="muted">{c.issuer}, {c.year}</p>
                {link && <a className="link" href={link} target="_blank" rel="noopener noreferrer">{t.certs.verify}</a>}</div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
