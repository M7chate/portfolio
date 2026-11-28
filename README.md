# Ayram Muchate | Portfolio

Portfólio pessoal em React + Vite + JavaScript + CSS3, bilingue (EN/PT), pronto para a Vercel.

## Instalação e desenvolvimento
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build de produção
```bash
npm run build      # gera /dist
npm run preview
```

## Deploy na Vercel
1. Envie o projecto para um repositório GitHub.
2. Na Vercel: **Add New > Project**, escolha o repositório.
3. A Vercel detecta Vite (build `npm run build`, saída `dist`). Clique em **Deploy**.

## Onde editar o conteúdo
- `src/data/site.js`: email, GitHub, LinkedIn, Instagram, WhatsApp (só dígitos, ex.: `258XXXXXXXXX`), foto, projectos, tecnologias e certificações. Links vazios ficam escondidos.
- `src/data/copy.js`: todos os textos em inglês e português.
- Capturas de ecrã: coloque as imagens em `public/` e indique o caminho em `image` (ex.: `/todo.png`).
- Verificação de certificados: preencha `link` em cada certificação.
- Imagem Open Graph: adicione `<meta property="og:image">` em `index.html` quando tiver uma.

## Formulário de contacto
Não há backend. O formulário valida os campos e abre a aplicação de email do utilizador (`mailto:`). Para envio real, ligue um serviço como Formspree ou Web3Forms mais tarde.

## Variáveis de ambiente
Nenhuma é necessária. Variáveis `VITE_*` ficam visíveis no browser: nunca guarde segredos nelas.
