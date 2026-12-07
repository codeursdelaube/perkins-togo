# First Motors — site 3D (Next.js 15)

## Démarrer

```bash
npm install
cp .env.example .env.local   # renseigner RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL
npm run dev                  # http://localhost:3000
```

- `/dev/model` : curseurs explode / door / roof / fanSpeed / screenOn, export d’image (noindex, hors sitemap).
- `npm run model:optimize` : régénère `public/models/generator.glb` depuis `generateur-general-first.glb` (Meshopt, WebP, noms de nœuds et matériaux conservés).

## Où modifier quoi

| Quoi                                                     | Fichier                                              |
| -------------------------------------------------------- | ---------------------------------------------------- |
| Téléphones, adresse, partenaires, drapeau Perkins, SAV   | `content/company.ts`                                 |
| Pôles et activités                                       | `content/poles.ts`                                   |
| Gamme Perkins                                            | `content/products.ts`                                |
| Promos / événements (disparaissent seuls, heure de Lomé) | `content/promos.ts`, `content/events.ts`             |
| Réalisations                                             | `content/projects.ts`                                |
| FAQ                                                      | `content/faq.ts`                                     |
| Chorégraphie 3D au scroll                                | `components/scroll/useHomeTimeline.ts` (`KEYFRAMES`) |

## Architecture 3D

- Un seul `<Canvas>` fixe (`components/three/Scene.tsx`), chargé après le premier rendu (`dynamic`, `ssr: false`).
- Une timeline GSAP maîtresse (`scrub: 1`) anime l’objet unique `homeSceneState` ; le modèle le lit dans `useFrame`.
- Lenis ↔ ScrollTrigger synchronisés via le ticker GSAP.
- `frameloop="demand"`, sauf pendant le test de FPS, la rotation du hero et quand le ventilateur tourne.
- Qualité adaptative `high | low | static` ; `prefers-reduced-motion` : états fixes par section, sans scrub.
- Le modèle est piloté par **noms de nœuds** : un GLB plus détaillé gardant les mêmes noms se remplace sans toucher au code.

## Déploiement

Vercel : importer le dossier `ggf-site`, ajouter les variables de `.env.example`. Vercel Analytics s’active automatiquement.
