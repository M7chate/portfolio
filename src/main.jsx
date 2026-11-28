import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/figtree'
import './styles/global.css'
import App from './App.jsx'
import { LangProvider } from './hooks/useLang.jsx'
createRoot(document.getElementById('root')).render(
  <React.StrictMode><LangProvider><App /></LangProvider></React.StrictMode>
)
