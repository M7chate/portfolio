import { Github, Linkedin, Instagram, MessageCircle, Mail } from 'lucide-react'
import { site, safeUrl, waLink } from '../data/site.js'
export function socialList() {
  return [
    { k: 'github', label: 'GitHub', href: safeUrl(site.github), Icon: Github },
    { k: 'linkedin', label: 'LinkedIn', href: safeUrl(site.linkedin), Icon: Linkedin },
    { k: 'instagram', label: 'Instagram', href: safeUrl(site.instagram), Icon: Instagram },
    { k: 'whatsapp', label: 'WhatsApp', href: waLink(site.whatsapp), Icon: MessageCircle },
    { k: 'email', label: 'Email', href: `mailto:${site.email}`, Icon: Mail },
  ].filter((s) => s.href)
}
export default function Social({ only }) {
  const list = socialList().filter((s) => !only || only.includes(s.k))
  return (
    <ul className="social">
      {list.map(({ k, label, href, Icon }) => (
        <li key={k}><a className="icon-btn" href={href} aria-label={label} title={label}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}><Icon size={20} aria-hidden="true" /></a></li>
      ))}
    </ul>
  )
}
