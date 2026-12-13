import { StrictMode, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import './animations.css'
import { RootLayout } from './layouts/RootLayout'
import { Home } from './pages/Home/Home'

// Les autres pages se chargent à la demande : l'accueil s'affiche plus vite
const About = lazy(() => import('./pages/About/About').then((m) => ({ default: m.About })))
const Services = lazy(() => import('./pages/Services/Services').then((m) => ({ default: m.Services })))
const ServiceDetail = lazy(() => import('./pages/Services/ServiceDetail').then((m) => ({ default: m.ServiceDetail })))
const Contact = lazy(() => import('./pages/Contact/Contact').then((m) => ({ default: m.Contact })))
const Memories = lazy(() => import('./pages/Memories/Memories').then((m) => ({ default: m.Memories })))
const MemoriesDetail = lazy(() => import('./pages/Memories/MemoriesDetail').then((m) => ({ default: m.MemoriesDetail })))
const Formations = lazy(() => import('./pages/Formations/Formations').then((m) => ({ default: m.Formations })))
const FormationDetail = lazy(() => import('./pages/Formations/FormationDetail').then((m) => ({ default: m.FormationDetail })))
const Academie = lazy(() => import('./pages/Academie/Academie').then((m) => ({ default: m.Academie })))
const BureauAugmente = lazy(() => import('./pages/Academie/BureauAugmente').then((m) => ({ default: m.BureauAugmente })))
const NotFound = lazy(() => import('./pages/NotFound/NotFound').then((m) => ({ default: m.NotFound })))

// Balises de référencement écrites en dur (scripts/seo-pages.mjs) pour les robots sans JavaScript :
// on les retire ici, chaque page remet les siennes via <Seo> (évite les doublons de canonique).
document.querySelectorAll('head [data-static]').forEach((el) => el.remove())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="contact" element={<Contact />} />
            <Route path="formations" element={<Formations />} />
            <Route path="formations/:slug" element={<FormationDetail />} />
            <Route path="academie" element={<Academie />} />
            <Route path="academie/le-bureau-augmente" element={<BureauAugmente />} />
            <Route path="memories" element={<Memories />} />
            <Route path="memories/:slug" element={<MemoriesDetail />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
