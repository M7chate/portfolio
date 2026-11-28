import Section from '../components/Section.jsx'
import { useLang } from '../hooks/useLang.jsx'
export default function About() {
  const { t } = useLang()
  return <Section id="about" title={t.about.title}><div className="prose">{t.about.p.map((p) => <p key={p}>{p}</p>)}</div></Section>
}
