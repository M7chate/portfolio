import Section from '../components/Section.jsx'
import { useLang } from '../hooks/useLang.jsx'
import { stack } from '../data/site.js'
export default function Stack() {
  const { t } = useLang()
  return (
    <Section id="stack" title={t.stack.title}>
      <div className="stack-grid">
        {stack.map((g) => (
          <div key={g.id} className="stack-group">
            <h3 className="h3">{t.stack.groups[g.id]}</h3>
            <ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
