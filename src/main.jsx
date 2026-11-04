import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted fonts. Anthropic Sans is used if the visitor has it installed;
// otherwise Inter, a close, freely licensed sans-serif, is used everywhere.
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/jetbrains-mono/400.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
