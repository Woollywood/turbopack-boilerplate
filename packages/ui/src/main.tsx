import { App } from '@repo/ui/App'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './assets/tailwind.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
