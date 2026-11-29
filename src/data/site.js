// Edite aqui: contactos e redes sociais. Deixe "" para esconder um link.
export const site = {
  name: 'Ayram Muchate',
  email: 'ayrammuchate0@gmail.com',
  github: 'https://github.com/M7chate',
  linkedin: 'https://www.linkedin.com/in/ayram-muchate-2200753b0',   // ex.: 'https://www.linkedin.com/in/o-seu-perfil'
  instagram: 'https://www.instagram.com/_ethereal.ayram',  // ex.: 'https://www.instagram.com/o-seu-perfil'
  whatsapp: '258845107126',   // formato internacional, só dígitos: '258XXXXXXXXX'
  photo: '/ayram.jpg',      // caminho opcional da foto, ex.: '/ayram.jpg' (coloque em /public)
}

// Só aceita URLs http(s) para evitar esquemas perigosos (javascript:)
export const safeUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : '')
export const waLink = (n) => (/^\d{8,15}$/.test(n || '') ? `https://wa.me/${n}` : '')

export const projects = [
  { id: 'secure', repo: 'https://github.com/M7chate/secure-messaging-system', demo: '', image: '/projects/secure.jpg', tags: ['SHA-256', 'Diffie-Hellman', 'PGP-style', 'Digital signatures'] },
  { id: 'ecommerce', repo: 'https://github.com/M7chate/Meu-E-commerce', demo: '', image: '/projects/ecommerce.jpg', tags: [] },
]

export const stack = [
  { id: 'languages', items: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Java', 'SQL / MySQL'] },
  { id: 'frameworks', items: ['React', 'Laravel', 'Bootstrap', 'Node.js'] },
  { id: 'tools', items: ['Git', 'GitHub', 'Docker', 'Google Cloud Platform'] },
  { id: 'ai', items: ['Claude', 'Cursor', 'Vibe Coding'] },
  { id: 'other', items: ['Computer Networks', 'LAN and Wi-Fi', 'Structured Cabling', 'Cybersecurity Fundamentals', 'Technical Support', 'Digital Marketing'] },
]

export const certs = [
  { id: 'hubspot', title: 'Digital Marketing Certified', issuer: 'HubSpot Academy', year: 2026, link: '', image: '' },
  { id: 'cyber', title: 'Introduction to Cybersecurity', issuer: 'Cisco Networking Academy', year: 2026, link: '', image: '' },
  { id: 'net', title: 'Networking Basics', issuer: 'Cisco Networking Academy', year: 2026, link: '', image: '' },
  { id: 'solyd', title: 'Introduction to Hacking and Pentest 2.0', issuer: 'Solyd Offensive Security', year: 2026, link: '', image: '' },
  { id: 'hp', title: 'Social Media Marketing', issuer: 'HP LIFE / HP Foundation', year: 2026, link: '', image: '' },
]
