// Photos de nos interventions utilisées en arrière-plan (bandeaux, sections).
// Chaque photo est choisie selon le sujet de la page.
import formateurs from '../memories/Formateurs et Hotesses/WhatsApp Image 2026-08-13 at 10.05.42 AM.jpeg'
import cesSeance1 from '../memories/Performance individuelle et collective - CES Mbalmayo 2026/03-seance-jour-1.jpg'
import cesEchanges from '../memories/Performance individuelle et collective - CES Mbalmayo 2026/05-echanges-participants.jpg'
import cesTravaux from '../memories/Performance individuelle et collective - CES Mbalmayo 2026/06-travaux-pratiques.jpg'
import cdecIntervenant from '../memories/Séminaire Administration zéro papier - CDEC 2026/01-intervenant-et-participant.jpg'
import cdecSalle from '../memories/Séminaire Administration zéro papier - CDEC 2026/02-en-salle-de-formation.jpg'
import cesCadresSeance from '../memories/Séminaire de formation avec les cadres du Conseil Economique et Social/WhatsApp Image 2026-08-13 at 10.54.38 AM.jpeg'
import cesCadresGroupe from '../memories/Séminaire de formation avec les cadres du Conseil Economique et Social/WhatsApp Image 2026-08-13 at 10.54.39 AM.jpeg'
import csphGroupe from "../memories/Séminaire de formation sur optimisation de la performance organisationnelle avec les outils de l'IA avec la CSPH/01-photo-de-groupe-attestations.jpg"
import csphDemoIa from "../memories/Séminaire de formation sur optimisation de la performance organisationnelle avec les outils de l'IA avec la CSPH/02-seance-demonstration-ia.jpg"
import csphAteliers from "../memories/Séminaire de formation sur optimisation de la performance organisationnelle avec les outils de l'IA avec la CSPH/03-ateliers-pratiques.jpg"
import csphSalle from "../memories/Séminaire de formation sur optimisation de la performance organisationnelle avec les outils de l'IA avec la CSPH/WhatsApp Image 2026-08-13 at 10.05.05 AM.jpeg"
import csphPrompt from "../memories/Séminaire de formation sur optimisation de la performance organisationnelle avec les outils de l'IA avec la CSPH/15-module-art-du-prompt.jpg"
import archifCover from '../assets/images/archif-cover.jpg'

export interface Photo {
  src: string
  /** Cadrage (background-position), ex. « center 30% » pour garder les visages */
  position?: string
}

export const photos = {
  formateurs: { src: formateurs, position: 'center 35%' },
  cesSeance1: { src: cesSeance1 },
  cesEchanges: { src: cesEchanges },
  cesTravaux: { src: cesTravaux },
  cdecIntervenant: { src: cdecIntervenant, position: 'center 30%' },
  cdecSalle: { src: cdecSalle, position: 'center 40%' },
  cesCadresSeance: { src: cesCadresSeance },
  cesCadresGroupe: { src: cesCadresGroupe, position: 'center 40%' },
  csphGroupe: { src: csphGroupe, position: 'center 45%' },
  csphDemoIa: { src: csphDemoIa },
  csphAteliers: { src: csphAteliers },
  csphSalle: { src: csphSalle },
  csphPrompt: { src: csphPrompt, position: 'center 35%' },
  archif: { src: archifCover },
} satisfies Record<string, Photo>

/** Bandeau de chaque page de pôle */
export const polePhotos: Record<string, Photo> = {
  'ia-locale': photos.csphDemoIa,
  'conseil-audit': photos.cesEchanges,
  'logiciels-sites-web': photos.archif,
  'archives-gestion-documentaire': photos.cdecIntervenant,
  'documentation-communication': photos.cesCadresSeance,
  formation: photos.cdecSalle,
}
