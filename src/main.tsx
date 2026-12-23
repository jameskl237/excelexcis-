import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import './animations.css'
import { AppRoutes } from './routes'

// Balises de référencement écrites en dur (scripts/seo-pages.mjs) pour les robots sans JavaScript :
// on les retire ici, chaque page remet les siennes via <Seo> (évite les doublons de canonique).
document.querySelectorAll('head [data-static]').forEach((el) => el.remove())

// Le HTML pré-rendu sert aux robots sans JavaScript : React repart d'une page vide, comme avant.
const root = document.getElementById('root')!
root.replaceChildren()
root.removeAttribute('data-prerendered')

createRoot(root).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
