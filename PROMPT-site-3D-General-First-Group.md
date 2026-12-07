# PROMPT v3 — Site web 3D de General First Group (Next.js)

> À donner tel quel à l'assistant de code (Claude Code, Cursor…), avec `generateur-general-first.glb` dans le même dossier.
> Lis tout le document avant d'écrire du code. Si une info manque, **n'invente rien** : mets un `TODO(contenu)` et ajoute-le à `CONTENU-A-FOURNIR.md`.

---

## 0. Mission

Tu es un développeur front-end senior, spécialiste des sites 3D pilotés par le scroll (niveau Awwwards), et un bon vendeur.
Tu construis le **site officiel de General First Group**, groupe togolais multi-activités basé à **Lomé**. Il est actif dans l'**énergie** (groupes électrogènes **Perkins**, dont il se présente comme **représentant exclusif**, et énergies renouvelables), la **santé** (équipements médicaux, réactifs de laboratoire, entretien hospitalier), la **mobilité** (vente et location de véhicules), et le **BTP et l'agro** (engins BTP, matériel agricole, agroalimentaire). Il fait aussi de la **représentation commerciale**.

Le site a trois objectifs, dans cet ordre :
1. **Générer des demandes** : appels, messages WhatsApp, demandes de devis. Chaque écran a une action claire.
2. **Inspirer confiance** : groupe sérieux, partenaires reconnus (Perkins, Orabank, GTA Assurances), réalisations réelles.
3. **Marquer les esprits** : un **groupe électrogène Perkins en 3D** qui tourne, s'ouvre et **se démonte au scroll**, comme dans la vidéo de référence (§3).

Langue : **français** (structure i18n prête pour l'anglais, non obligatoire en V1).

---

## 1. Identité de l'entreprise (relevée sur TikTok, décembre 2026)

**Sources** : le compte officiel **@general_first_group**, le compte du responsable commercial **@first.pharma** (affiché « M. PERKINS ») et la **fiche « Coordonnées » de l'entreprise dans un annuaire** (fournie par le client).

### Activités déclarées sur la fiche Coordonnées (texte d'origine, à reprendre)
> « Spécialiste en vente d'équipements médicaux, réactifs de laboratoire, solutions d'énergies renouvelables hospitalières et rurales, entretien en milieu hospitalier, matériel agricole, agroalimentaire, représentation commerciale, location et vente de véhicules neufs et d'occasion toutes marques. »

En y ajoutant la bio TikTok (engins BTP, représentant exclusif Perkins), on organise le site en **4 pôles et 1 métier transverse** :

| Pôle | Ce qu'il regroupe | Slug |
|---|---|---|
| **Énergie** (pôle vedette, avec la 3D) | groupes électrogènes **Perkins** (représentant exclusif), **solutions d'énergies renouvelables hospitalières et rurales** | `/energie` |
| **Santé** | **équipements médicaux**, **réactifs de laboratoire**, **entretien en milieu hospitalier** | `/sante` |
| **Mobilité** | **vente et location de véhicules neufs et d'occasion, toutes marques** (lien probable avec First Motors) | `/mobilite` |
| **BTP & Agro** | **engins BTP**, **matériel agricole**, **agroalimentaire** | `/btp-agro` |
| *Transverse* | **représentation commerciale**, négoce, achat, import-export, installation, conseil | `/services` |

> Le regroupement en 4 pôles est une **proposition de présentation** : le faire valider par l'entreprise. Les activités elles-mêmes viennent de leurs propres textes.

| Élément | Valeur | Statut |
|---|---|---|
| Nom | **General First Group** | ✅ compte officiel + enseigne du magasin |
| Accroche officielle (bio) | « Fournisseur de référence en engins BTP, véhicules, représentant exclusif des groupes électrogènes PERKINS, équipements médicaux… » | ✅ à reprendre presque mot pour mot |
| Pôles d'activité | **Énergie · Santé · Mobilité · BTP & Agro** + représentation commerciale (voir le tableau ci-dessus) | ✅ bio officielle + fiche Coordonnées |
| Métiers transverses | **Négoce · Achat · Installation · Import-Export · Conseil** | ✅ bio @first.pharma |
| Marque liée | **First Motors** : logo présent sur les affiches Perkins, avec semble-t-il la mention « Distributeur officiel » | ⚠️ à confirmer : First Motors est-il le pôle véhicules, une filiale, ou l'entité qui distribue Perkins ? |
| Téléphone principal | **+228 71 00 65 77** (bio officielle **et** fiche Coordonnées) | ✅ |
| Téléphone 2 (standard) | **+228 92 42 71 73** | ✅ fiche Coordonnées |
| Téléphone 3 (commandes Perkins) | **+228 92 17 11 95** | ✅ affiches Perkins et Foire |
| WhatsApp | à priori le +228 71 00 65 77 | ⚠️ à confirmer |
| Adresse | **284 Rue Awoudji, Agbalépédogan — 22 BP 191, Lomé — Togo** | ✅ fiche Coordonnées |
| Email | visible sur l'affiche mais illisible | ❌ à fournir |
| Modes de paiement | **vente à crédit** (affiche « Portes ouvertes »), partenaire bancaire **Orabank** | ✅ (conditions à fournir) |
| Équipe | « M. Perkins » (commercial Perkins) ; une conseillère en polo Perkins présente les produits en vidéo | ⚠️ noms et fonctions à confirmer avant affichage |

### Logo et charte (d'après le logo officiel)
- Logo : **un aigle aux ailes déployées au-dessus d'un globe terrestre**, avec le texte « GENERAL / FIRST / GROUP ». Le tout en **or cuivré sur fond noir**.
- Couleurs de marque :
  - **Noir** `#0B0B0C`
  - **Or cuivré** en dégradé `#F2B861 → #C9802F → #7A4A17`
  - Or uni pour le texte et les traits fins : `#D9A04E`
- Il faut récupérer le logo en **SVG**. Sinon, le refaire proprement (vectorisation) à partir du fichier fourni par l'entreprise, sans jamais le déformer.

### Offres et événements vus sur les affiches (tout passe par `content/events.ts` et `content/promos.ts`, avec des dates de début et de fin)
- **–21 % sur les groupes électrogènes** du **27 novembre au 13 décembre 2026**, pendant la **Foire internationale de Lomé** (stand Perkins sur la foire).
- **Assurance bris de machine incluse**, assurée par **GTA Assurances** (orthographe à vérifier).
- **Journée Perkins** : le **7 décembre 2026**, de 9 h 30 à 11 h, à la Salle Africa, dans l'enceinte du **CETEF**. Présentation des groupes, conseils, **21 groupes électrogènes à gagner**, jeux et tombola.
- **Journées Portes ouvertes** du **28 au 31** (mois à confirmer) : vente à crédit, démonstrations.
- Modèles vus sur les visuels : **30 kVA**, **250 kVA** (plaque « Made in England »). La gamme complète reste à fournir.

> Un événement passé ne s'affiche plus comme « à venir » : il passe automatiquement dans « Actualités ».

### Règles de contenu (à respecter strictement)
- **Ne rien inventer** : pas de faux témoignages, pas de chiffres (« +500 clients »), pas de prix, pas de délais, pas de garanties, pas de certifications non fournis.
- **Perkins** : le logo Perkins s'affiche seulement si `company.perkinsLogoAuthorized === true`. Sinon, écrire « groupes électrogènes Perkins » en texte. Le modèle 3D a un matériau `Logo_Placeholder` qui reçoit le **logo General First Group** par défaut, et le logo Perkins une fois autorisé.
- Le service après-vente, la maintenance et les pièces détachées sont **probables, mais non confirmés** : préparer la section, désactivée par un drapeau `features.sav`.

---

## 2. Pour qui on vend (les parcours à servir)

| Profil | Besoin | Ce qu'il doit trouver en moins de 2 clics |
|---|---|---|
| Particulier, villa | ne plus subir les coupures | groupes de petite puissance, calculateur de puissance, **vente à crédit**, WhatsApp |
| Commerce, PME, hôtel | continuité d'activité | gamme moyenne puissance, installation, assurance incluse, devis |
| Industrie, BTP, chantier | puissance et robustesse | grosses puissances, **engins BTP**, devis pro, appel direct |
| Clinique, hôpital, laboratoire | fiabilité, équipements, consommables | **équipements médicaux**, **réactifs de laboratoire**, **entretien hospitalier**, **énergie de secours et solaire hospitalière**, contact dédié |
| Exploitation agricole, agro-industrie | matériel et énergie hors réseau | **matériel agricole**, **agroalimentaire**, **énergies renouvelables rurales** |
| Particulier ou entreprise qui cherche un véhicule | acheter ou louer | **véhicules neufs et d'occasion toutes marques**, **location**, demande d'info |
| Marque étrangère qui veut entrer au Togo | un représentant local | **représentation commerciale**, import-export, contact direction |
| Entreprise, ONG, administration | achat groupé, appels d'offres | tous les pôles, conseil, devis pro |

---

## 3. Référence visuelle (vidéo TikTok @marcelodesignx, « POV: You build a 3D website… »)

On en reprend :
- un **plateau studio clair** avec **un objet 3D héros** qui tourne, se rapproche et **se décompose au scroll** ; la caméra passe de la vue d'ensemble à des **gros plans de pièces** ;
- une **typographie géante**, avec des titres courts et affirmés ;
- des **chiffres techniques** qui apparaissent au bon moment ;
- des transitions **lentes, précises, sans gadget**.

On l'adapte à la marque : une **alternance de sections claires (studio) et noires (luxe)**, avec l'**or cuivré** comme accent. L'**orange** des affiches est réservé aux **promotions**.

---

## 4. Stack imposée

| Rôle | Choix |
|---|---|
| Framework | **Next.js 15** (App Router), **TypeScript strict** |
| 3D | **three**, **@react-three/fiber**, **@react-three/drei** |
| Scroll | **gsap** + **ScrollTrigger** + **@gsap/react** (`useGSAP`) ; **lenis** pour le défilement fluide |
| État | **zustand** |
| Style | **Tailwind CSS v4** ; **motion** uniquement pour l'UI HTML |
| Formulaires | **react-hook-form** + **zod** ; Route Handler `app/api/devis/route.ts` + **Resend** (ou SMTP) |
| Modèle 3D | **@gltf-transform/cli** (Meshopt, textures WebP) ; **gltfjsx** (`--types`) |
| Mesure d'audience | **Vercel Analytics** + événements : `click_whatsapp`, `click_call`, `submit_devis`, `use_calculator` |
| Hébergement | **Vercel** |
| Polices | Titres : **Archivo** 800 (ou **Cinzel** pour rappeler le logo, uniquement sur le nom de marque) ; texte : **Archivo** 400/500, via `next/font` |

---

## 5. Architecture 3D (règles non négociables)

Pattern « page marketing pilotée par le scroll » : R3F pour la scène, **GSAP ScrollTrigger pour la chorégraphie**, React/HTML pour tous les textes.

1. **Un seul `<Canvas>`**, en `position: fixed` derrière le contenu (`pointer-events: none`, sauf dans les viewers interactifs).
2. **Une timeline GSAP maîtresse** (`scrub: 1`) anime **un objet d'état unique** `sceneState = { rotY, camPos, camTarget, explode, door, roof, fanSpeed, screenOn, highlight, dim }`. Le modèle **lit** cet état dans `useFrame`. **Chaque propriété n'est animée que par une seule bibliothèque**, jamais GSAP et un lerp maison en même temps.
3. Les timelines sont créées dans **`useGSAP`** et **tuées au démontage** (`ctx.revert()`).
4. **Lenis ↔ ScrollTrigger** : `lenis.on('scroll', ScrollTrigger.update)` ; `gsap.ticker.add(t => lenis.raf(t * 1000))` ; `gsap.ticker.lagSmoothing(0)`.
5. **Rendu** : `dpr={[1, 2]}`, `frameloop="demand"` + `invalidate()` dans `onUpdate` de ScrollTrigger ; `frameloop="always"` seulement quand `fanSpeed > 0`.
6. **zustand** : `activeSection`, `isRunning`, `quality: 'high' | 'low' | 'static'`, `reducedMotion`.
7. **Chargement** : `useGLTF` + `<Suspense>`. L'écran de chargement montre le **logo doré** et une **vraie progression** (`useProgress`). Utiliser `useGLTF.preload`.
8. **Étiquettes de pièces** : du HTML positionné par projection 3D → 2D (`<Html>` de drei, avec `occlude`), jamais du texte dans le canvas.

---

## 6. Le modèle 3D fourni : `generateur-general-first.glb`

- **Mètres**, **Y vers le haut**, origine **au sol, au centre**. La **face avant** (porte et tableau) regarde **+Z**. Dimensions : environ 2,6 × 1,6 × 1,1 m. Le fichier fait environ 550 Ko avant optimisation.
- Le nœud racine `GeneratorSet` contient **14 groupes**. Chacun porte **`extras.explode = [x, y, z]`** (décalage de la vue éclatée, en mètres). three.js copie automatiquement `extras` dans `userData`.

| Nœud | Contenu | `explode` | Spécial |
|---|---|---|---|
| `Base` | châssis, socle | `[0,-0.12,0]` | — |
| `Canopy_Back` | paroi arrière | `[0,0,-0.9]` | — |
| `Canopy_Side_Left` / `_Right` | côtés + grilles à persiennes | `[∓0.9,0,0]` | — |
| `Canopy_Front_Control` | façade gauche, contrôleur, **écran**, arrêt d'urgence, clé, étiquettes, **`Logo_Placeholder`** | `[0,0,0.9]` | gros plan |
| `Canopy_Front_Frame` | cadre de porte, panneau droit, charnières | `[0,0,0.9]` | — |
| `Door_Service` | **le nœud = le pivot de la charnière** | `[0,0,1.1]` | `rotation.y` de 0 à `userData.openAngle` (1,75 rad) |
| `Roof` | toit, anneaux de levage, échappement | `[0,1.1,0]` | — |
| `Chassis_Rails` | longerons | `[0,0,0]` | — |
| `Engine` | bloc, culasse, 6 injecteurs, filtres, turbo | `[0,0.5,0]` | mise en valeur |
| `Alternator` | alternateur + boîte à bornes | `[-0.6,0.25,0]` | mise en valeur |
| `Radiator` | radiateur, grille, protection | `[0.65,0.25,0]` | — |
| `Fan` | **le nœud = l'axe du ventilateur** | `[0.4,0.25,0]` | `rotation.x += fanSpeed * dt` |
| `Battery` | batterie | `[0,0.1,-0.6]` | — |

Matériaux à retoucher dans le code : `Canopy_Paint` (blanc capot), `Engine_Paint`, `Controller_Screen` (émissif : l'allumer quand `screenOn`), `Logo_Placeholder` (remplacer la texture par le logo General First Group).

```ts
// Initialisation
const groups = scene.getObjectByName('GeneratorSet')!.children;
groups.forEach(g => (g.userData.base = g.position.clone()));
// useFrame — explode ∈ [0,1] avec un décalage par groupe pour l'effet « démontage »
const ORDER = ['Roof','Canopy_Side_Left','Canopy_Side_Right','Canopy_Back','Canopy_Front_Frame','Canopy_Front_Control','Door_Service','Radiator','Fan','Alternator','Engine','Battery','Base'];
groups.forEach(g => {
  const e = g.userData.explode; if (!e) return;
  const i = ORDER.indexOf(g.name); const k = THREE.MathUtils.smoothstep(s.explode * 1.6 - i * 0.05, 0, 1);
  g.position.set(g.userData.base.x + e[0]*k, g.userData.base.y + e[1]*k, g.userData.base.z + e[2]*k);
});
door.rotation.y = s.door * door.userData.openAngle;
fan.rotation.x += delta * s.fanSpeed;
```

**Préparation :**
```bash
npx @gltf-transform/cli optimize generateur-general-first.glb public/models/generator.glb --compress meshopt --texture-compress webp
npx gltfjsx public/models/generator.glb --types --output components/three/GeneratorModel.tsx
```
Objectif : **moins de 400 Ko**. Le modèle est un **prototype stylisé**. Le code doit permettre de le **remplacer** par un modèle plus détaillé qui garde **les mêmes noms de nœuds**.

---

## 7. Chorégraphie au scroll (page d'accueil)

| # | Section | Fond | Modèle 3D | Caméra | Texte |
|---|---|---|---|---|---|
| 1 | **Hero** | clair (studio) | ¾ avant, rotation lente, ombre de contact | large, un peu en hauteur | **« L'énergie qui ne s'arrête jamais. »** Sous-titre : *Représentant exclusif des groupes électrogènes Perkins au Togo.* Boutons : **Demander un devis** · **WhatsApp** · lien discret « Découvrir nos 4 pôles ↓ » |
| 2 | **Silence & robustesse** | clair | pivote de face ; gros plan sur les grilles | se rapproche du côté gauche | **« Insonorisé. Taillé pour durer. »** |
| 3 | **Commande** | clair | gros plan sur `Canopy_Front_Control` ; `screenOn` → l'écran s'allume | très proche | **« Tout se pilote d'ici. »** Contrôleur numérique, arrêt d'urgence, démarrage à clé. |
| 4 | **Ouverture** | clair | `door` 0 → 1, puis `roof` 0 → 1 | recule, ¾ avant | **« Ouvrons le capot. »** |
| 5 | **Démontage** (*pin* d'environ 250vh) | passe du clair au **noir** pendant la section | `explode` 0 → 1, avec un décalage par groupe ; le moteur et l'alternateur restent opaques, le reste à `dim` 0,35 | orbite de 120° | Étiquettes : **Moteur diesel Perkins**, **Alternateur**, **Radiateur & ventilateur**, **Tableau de commande**, **Châssis & réservoir** (liseré or) |
| 6 | **En marche** | noir | se remonte ; `fanSpeed` > 0, légère vibration, écran « 50 Hz · 400 V » | de profil | Grands chiffres en **or** : **30 → 250 kVA** (gamme à compléter) · **50 Hz** · **400 V**. N'afficher que des valeurs confirmées. |
| 7 | **Achat serein** | noir | réduit dans un coin | — | 3 atouts : **Vente à crédit** · **Assurance bris de machine incluse** (GTA Assurances) · **Partenaire bancaire Orabank**. Bouton « Simuler mon besoin » vers le calculateur. |
| 8 | **Nos 4 pôles** | clair | sort de l'écran | — | 4 grandes cartes : **Énergie** (Perkins + renouvelables) · **Santé** (équipements médicaux, réactifs, entretien hospitalier) · **Mobilité** (véhicules neufs et d'occasion, vente et location) · **BTP & Agro** (engins, matériel agricole, agroalimentaire). Chaque carte a une image, la liste courte des activités et un lien. |
| 9 | **Nos métiers** | clair | — | — | **Représentation commerciale** · Négoce · Achat · Installation · Import-Export · Conseil, avec le processus **Conseil → Devis → Financement → Livraison → Installation → Entretien**. Encart « Vous êtes une marque ? Faites-vous représenter au Togo ». |
| 10 | **Actualités & événements** | clair | — | — | Promo active (bandeau orange), événement à venir avec compte à rebours (Journée Perkins, Portes ouvertes, Foire de Lomé), puis archives. |
| 11 | **Réalisations** | noir | — | — | Galerie d'installations (photos et vidéos du TikTok, avec accord) ; carrousel natif `scroll-snap` avec boutons ◀ ▶. |
| 12 | **Contact / devis** | clair | revient, fermé, de face, petit | large | Formulaire, **Appeler**, **WhatsApp**, carte, adresse et horaires. |

Avec `prefers-reduced-motion` : pas de rotation automatique ni de vibration ; chaque section affiche son **état final fixe**, sans scrub.

---

## 8. Pages

```
/                                       Accueil 3D (ci-dessus)
/energie                                Pôle Énergie : sommaire (Perkins + renouvelables)
/energie/groupes-electrogenes           Gamme Perkins par puissance, filtres (kVA, usage), calculateur, crédit et assurance, FAQ
/energie/groupes-electrogenes/[slug]    Fiche modèle : viewer 3D interactif (OrbitControls + boutons Ouvrir / Démonter / Démarrer), caractéristiques, PDF, « Devis pour ce modèle »
/energie/renouvelables                  Solutions d'énergies renouvelables hospitalières et rurales (offres à fournir)
/sante                                  Équipements médicaux · Réactifs de laboratoire · Entretien en milieu hospitalier ; contact dédié cliniques et hôpitaux
/mobilite                               Véhicules neufs et d'occasion toutes marques : vente et location ; demande d'info ou de réservation
/btp-agro                               Engins BTP · Matériel agricole · Agroalimentaire ; devis pro
/services                               Représentation commerciale + les 6 métiers + processus + SAV (masqué si features.sav = false)
/realisations                           Galerie filtrable par pôle
/actualites                             Événements, promos et archives (données : content/events.ts)
/a-propos                               Le groupe, la vision (à fournir), les partenaires : Perkins, Orabank, GTA Assurances, First Motors
/contact                                Formulaire, 3 téléphones, WhatsApp, carte (284 Rue Awoudji, Agbalépédogan), horaires
/mentions-legales                       Raison sociale, 22 BP 191 Lomé, RCCM, NIF, hébergeur (à fournir)
```
Les pages Santé, Mobilité et BTP & Agro utilisent **un seul gabarit** `PoleTemplate` : bandeau, sous-activités en cartes, « pour qui », processus, devis. Pas de 3D en V1, mais prévoir l'emplacement d'un modèle 3D par pôle (par exemple un véhicule ou un engin) pour plus tard. Les sous-activités sans contenu fourni s'affichent avec un texte court et le bouton « Nous consulter », sans produit inventé.

Données dans `content/` (TypeScript typé, prêt pour un CMS comme Sanity en V2) : `company.ts`, `poles.ts`, `products.ts`, `services.ts`, `promos.ts`, `events.ts`, `projects.ts`, `faq.ts`.

---

## 9. Conversion (le site doit vendre)

- **En-tête fixe** : logo doré, menu des pôles, bouton **« Devis gratuit »** (or sur noir).
- **Bouton WhatsApp flottant** sur toutes les pages : `https://wa.me/22871006577?text=…`, avec un message pré-rempli **selon la page** (« Bonjour General First Group, je souhaite un devis pour [modèle / pôle] »).
- **Liens `tel:`** vers les trois numéros, toujours affichés aussi en texte : **+228 71 00 65 77** (principal, partout), **+228 92 42 71 73** (standard, pied de page et contact), **+228 92 17 11 95** (commandes Perkins, pages Énergie et promos).
- **Calculateur de puissance** (pôle Perkins) : l'utilisateur coche ses appareils (climatiseur, réfrigérateur, pompe, éclairage, ordinateurs…) avec des puissances types modifiables. Le résultat donne une **puissance conseillée en kVA** : `kVA ≈ (somme des watts × 1,25 de marge) / (1000 × 0,8)`, arrondie au modèle supérieur de la gamme. Afficher clairement « estimation indicative, un conseiller confirmera » et le bouton **« Recevoir ce résultat sur WhatsApp »**.
- **Formulaire de devis**, avec un pôle au choix :
  - champs : nom, téléphone (+228 par défaut), ville, pôle, puissance ou produit, usage, installation (oui/non), **intérêt pour la vente à crédit** (oui/non), message ;
  - zod, champ piège anti-spam, limitation de débit, confirmation claire ;
  - email envoyé à l'entreprise ; le message WhatsApp équivalent est proposé juste après l'envoi.
- **Bandeau promo** tant qu'une promo est active.
- **FAQ** (contenu à valider par l'entreprise) : quelle puissance choisir, comment marche la vente à crédit, l'installation est-elle incluse, que couvre l'assurance, délais de livraison.

---

## 10. Design

- **Couleurs**
  - Studio : fond `#F4F3EF`, encre `#121212`.
  - Luxe : fond `#0B0B0C`, texte `#EDEBE6`.
  - Accent **or cuivré** : `#D9A04E` en uni, dégradé `#F2B861 → #C9802F → #7A4A17` pour les titres-clés et les liserés.
  - **Orange promo** : `#FF5A1F`, uniquement sur les offres.
  - **Bleu Perkins** : `#2742A8`, en rappel discret.
- **Contrastes** : l'or uni sur fond clair ne suffit pas pour du texte courant. Sur fond clair, l'or sert aux **traits et aux grands titres**, et le texte reste en encre.
- **Typographie** : Archivo 800 pour les titres de 48 à 128 px (`clamp`), interlignage 0,95–1,05, lettrage serré. Texte de 16 à 18 px.
- **Mise en page** : grille de 12 colonnes, 1280 px maximum, beaucoup d'air. Sur mobile, le modèle passe en haut et le texte en dessous.
- **Détails** : liserés or fins, soulignements animés, boutons qui se remplissent au survol. Pas de curseur personnalisé.

---

## 11. Performance, mobile, accessibilité, SEO

- **Budget** : LCP < 2,5 s en 4G sur un Android moyen ; JS initial < 250 Ko (3D chargée en `dynamic(..., { ssr: false })` après le premier rendu).
- **Qualité adaptative** : `hardwareConcurrency`, `deviceMemory`, et un test de FPS sur 2 s.
  - **low** : `dpr = 1`, `<ContactShadows frames={1}>`, sans environnement HDR.
  - **static** (pas de WebGL, ou mode économie de données) : **images de repli** du modèle, dans les mêmes états que la timeline.
- Texte **toujours en HTML**, contrastes AA, focus visible, cibles de 44 px, `alt` partout, navigation au clavier dans le carrousel.
- **SEO local** :
  - `metadata` par page, Open Graph avec une image dorée du modèle, `sitemap.ts`, `robots.ts` ;
  - **JSON-LD** `Organization` (logo, téléphones, `sameAs` vers les deux comptes TikTok), `LocalBusiness` (adresse, `areaServed: "Togo"`), et `Product` pour chaque groupe ;
  - `LocalBusiness` → `address` : `{ streetAddress: "284 Rue Awoudji, Agbalépédogan", postOfficeBoxNumber: "22 BP 191", addressLocality: "Lomé", addressCountry: "TG" }` ; `telephone` : les trois numéros ;
  - mots-clés : *groupe électrogène Lomé*, *groupe électrogène Perkins Togo*, *représentant Perkins Togo*, *énergie solaire hôpital Togo*, *équipement médical Lomé*, *réactifs de laboratoire Togo*, *location voiture Lomé*, *véhicule d'occasion Lomé*, *matériel agricole Togo*, *engins BTP Togo*, *représentation commerciale Togo*, *vente à crédit groupe électrogène*.
- Images en `next/image` (AVIF/WebP), vidéos MP4 courtes avec `poster` et `preload="none"`.

---

## 12. Arborescence attendue

```
app/
  layout.tsx  page.tsx  sitemap.ts  robots.ts
  energie/page.tsx  energie/groupes-electrogenes/page.tsx  energie/groupes-electrogenes/[slug]/page.tsx  energie/renouvelables/page.tsx
  sante/page.tsx  mobilite/page.tsx  btp-agro/page.tsx
  services/  realisations/  actualites/  a-propos/  contact/  mentions-legales/
  api/devis/route.ts
components/
  three/   Scene.tsx  GeneratorModel.tsx  CameraRig.tsx  Lights.tsx  PartLabels.tsx  QualityGate.tsx  ProductViewer.tsx
  scroll/  SmoothScroll.tsx  useHomeTimeline.ts
  sections/ Hero  Silence  Control  Opening  Exploded  Running  BuySafe  Poles  Trades  News  Projects  ContactCta
  ui/      Header  Footer  Button  WhatsAppFab  QuoteForm  PowerCalculator  PromoBanner  Countdown  PoleTemplate  Loader
content/   company.ts  poles.ts  products.ts  services.ts  promos.ts  events.ts  projects.ts  faq.ts
store/     scene.ts
lib/       whatsapp.ts (construction des liens)  analytics.ts  dates.ts (fuseau Africa/Lome)
public/models/generator.glb   public/fallback/*.webp   public/brand/logo.svg
CONTENU-A-FOURNIR.md
```

---

## 13. Ordre de travail et critères d'acceptation

1. Initialiser le projet (Next 15, TS strict, Tailwind v4, ESLint, Prettier) et créer `content/` avec les données ci-dessus.
2. Optimiser le GLB. Créer **`/dev/model`** avec des curseurs `explode`, `door`, `roof`, `fanSpeed` et `screenOn` pour valider le modèle. Cette page est exclue du sitemap et en `noindex`.
3. Mettre en place Lenis, ScrollTrigger, zustand et la timeline maîtresse, puis construire les sections une par une, en testant à 1440, 1024, 768 et 375 px.
4. Ajouter les pages des pôles, le calculateur, le formulaire et l'API.
5. SEO, analytics, performance, accessibilité, déploiement sur Vercel.

**C'est terminé quand :**
- Le scroll est fluide (55–60 FPS sur desktop, ≥ 30 sur un mobile moyen), identique en remontant, sans saut à la fin du *pin*.
- La porte s'ouvre, le toit se soulève, le groupe se démonte, se remonte et démarre (ventilateur, écran, vibration).
- Les **4 pôles** (avec **toutes** les activités de la fiche Coordonnées) et la **représentation commerciale** sont présents ; les 3 numéros sont cliquables là où ils sont prévus (§9) ; l'adresse « 284 Rue Awoudji, Agbalépédogan, 22 BP 191, Lomé » apparaît dans le pied de page, la page contact et le JSON-LD ; le WhatsApp s'ouvre avec le bon message ; le formulaire envoie un email.
- Les promos et événements expirés disparaissent d'eux-mêmes (heure de Lomé).
- Le logo Perkins n'apparaît que si `perkinsLogoAuthorized` vaut `true`.
- Aucune erreur console ; Lighthouse mobile ≥ 85 en performance et ≥ 95 en accessibilité, SEO et bonnes pratiques.
- Toutes les infos manquantes sont signalées par des `TODO(contenu)` et listées dans `CONTENU-A-FOURNIR.md`.

---

## 14. À demander à l'entreprise (à copier dans `CONTENU-A-FOURNIR.md`)
- **Logo General First Group en SVG**, codes couleurs officiels.
- Lien exact entre **First Motors** et General First Group ; document ou accord de **représentant exclusif Perkins**, et autorisation d'utiliser le logo Perkins.
- **Gamme Perkins** : modèles, kVA, fiches techniques (PDF), prix ou « sur devis », stock.
- Validation du **regroupement en 4 pôles** (Énergie, Santé, Mobilité, BTP & Agro).
- Pour chaque pôle : catégories, **marques représentées**, photos, et ce qui relève de la vente, de la location ou de la représentation :
  - **Santé** : liste des équipements médicaux, réactifs de laboratoire, contenu exact du service d'entretien hospitalier.
  - **Énergie renouvelable** : types de solutions (solaire, kits hospitaliers, kits ruraux…).
  - **Mobilité** : marques, stock de véhicules d'occasion, conditions de location.
  - **BTP & Agro** : engins, matériel agricole, produits agroalimentaires.
- Marques étrangères déjà représentées (pour la page Représentation commerciale).
- Conditions de **vente à crédit** (Orabank ?) et de l'**assurance** (GTA Assurances).
- Service après-vente, maintenance, pièces détachées : oui ou non, et lesquels.
- Plan d'accès ou coordonnées GPS (l'adresse est connue : 284 Rue Awoudji, Agbalépédogan, 22 BP 191, Lomé), horaires, **email**, numéro WhatsApp principal, rôle de chacun des 3 numéros, Facebook, Instagram, LinkedIn.
- Photos et vidéos HD : magasin, équipe, stand de la Foire, installations (avec l'accord des clients).
- Références clients publiables, présentation et histoire du groupe.
- Infos légales : raison sociale, RCCM, NIF.
- Nom de domaine souhaité (ex. `generalfirstgroup.tg` ou `.com`).
