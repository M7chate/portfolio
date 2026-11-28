import { Github, ExternalLink } from 'lucide-react'
import Section from '../components/Section.jsx'
import { useLang } from '../hooks/useLang.jsx'
import { projects, safeUrl } from '../data/site.js'
export default function Projects() {
  const { t } = useLang()
  const p = t.projects
  return (
    <Section id="projects" title={p.title}>
      <div className="proj-grid">
        {projects.map((pr) => {
          const repo = safeUrl(pr.repo), demo = safeUrl(pr.demo), img = pr.image
          return (
            <article key={pr.id} className="card proj">
              <div className="shot">{img ? <img src={img} alt={p.items[pr.id].title} loading="lazy" /> : <span>{p.noImg}</span>}</div>
              <h3 className="h3">{p.items[pr.id].title}</h3>
              <p>{p.items[pr.id].desc}</p>
              <ul className="chips">{pr.tags.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="links">
                {repo ? <a className="link" href={repo} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true" />{p.repo}</a>
                  : <span className="muted small">{p.soon}</span>}
                {demo && <a className="link" href={demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" />{p.demo}</a>}
              </div>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
