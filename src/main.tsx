import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css.ts'
import { Root } from './components/root'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
