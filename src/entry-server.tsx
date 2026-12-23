// Pré-rendu : transforme chaque page en HTML complet au moment de la compilation.
// Appelé par scripts/seo-pages.mjs, jamais chargé dans le navigateur.
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import './animations.css'
import { AppRoutes } from './routes'

export { pagesSeo } from './data/seo'
export { memoriesSeo } from './data/memoriesSeo'

export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <HelmetProvider>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>,
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER }, // tout le texte à sa place, sans script d'assemblage
  )
  return new Response(prelude).text()
}
