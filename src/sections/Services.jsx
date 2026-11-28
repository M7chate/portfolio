import Section from '../components/Section.jsx'
import { useLang } from '../hooks/useLang.jsx'
export default function Services() {
  const { t } = useLang()
  const s = t.services
  return (
    <Section id="services" title={s.title}>
      <p className="muted note">{s.note}</p>
      <div className="svc-grid">
        {s.items.map(([title, desc]) => (
          <article key={title} className="card">
            <h3 className="h3">{title}</h3><p>{desc}</p>
            <a className="link" href="#contact">{s.cta}</a>
          </article>
        ))}
      </div>
    </Section>
  )
}
