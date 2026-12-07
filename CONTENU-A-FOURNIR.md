# Contenu à fournir par First Motors

Les éléments marqués ✅ sont déjà sur le site. Tout le reste est signalé dans le code par `TODO(contenu)` et affiché en attendant avec un texte neutre (« Nous consulter », « sur devis », etc.). Aucune information n’a été inventée.

## Marque

- [ ] **Logo First Motors en HD ou SVG** : le logo actuel est extrait de l’affiche (202×88 px), il est flou en grand, notamment sur la plaque du modèle 3D. Codes couleurs officiels (orange, bleu).
- [ ] Confirmer l’e-mail **firstmotors260@gmail.com** (lu sur l’affiche officielle).
- [ ] Clé API **Pexels** et/ou **Unsplash** dans `.env.local` pour les photos d’illustration (21 emplacements prévus).
- [ ] Image Open Graph (1200×630) : à générer depuis `/dev/model` une fois le logo HD intégré.

## Perkins et First Motors

- [ ] Lien exact entre **First Motors** et General First Group (pôle véhicules ? filiale ? distributeur Perkins ?).
- [ ] Document ou accord de **représentant exclusif Perkins**.
- [ ] **Autorisation d’utiliser le logo Perkins** → passer `perkinsLogoAuthorized: true` dans `content/company.ts` et déposer `public/brand/perkins-logo.png`.
- [ ] **Gamme Perkins complète** : modèles, kVA, fiches techniques PDF, prix ou « sur devis », stock. Aujourd’hui seuls les **30 kVA** et **250 kVA** (vus sur les affiches) sont publiés.
- [ ] Confirmer les valeurs **50 Hz · 400 V** affichées dans la section « En marche ».

## Pôles

- [ ] Validation du **regroupement en 4 pôles** (Énergie, Santé, Mobilité, BTP & Agro).
- [ ] Pour chaque pôle : catégories, **marques représentées**, photos, et ce qui relève de la vente, de la location ou de la représentation.
  - [ ] **Santé** : liste des équipements médicaux, réactifs de laboratoire, contenu exact de l’entretien hospitalier.
  - [ ] **Énergie renouvelable** : types de solutions (solaire, kits hospitaliers, kits ruraux…).
  - [ ] **Mobilité** : marques, stock de véhicules d’occasion, conditions de location.
  - [ ] **BTP & Agro** : engins, matériel agricole, produits agroalimentaires.
- [ ] Une photo par pôle pour les cartes de l’accueil (`content/poles.ts`, champ `image`).
- [ ] Marques étrangères déjà représentées (page Services).

## Commercial

- [ ] Conditions de **vente à crédit** (Orabank ?).
- [ ] Conditions de l’**assurance bris de machine** et orthographe exacte de **GTA Assurances**.
- [ ] Service après-vente, maintenance, pièces détachées : oui ou non ? → `features.sav` dans `content/company.ts`.
- [ ] Validation des réponses de la **FAQ** (`content/faq.ts`).
- [ ] Mois des **Journées Portes ouvertes** (« du 28 au 31 »).

## Coordonnées

- ✅ Adresse : 284 Rue Awoudji, Agbalépédogan — 22 BP 191, Lomé.
- ✅ Téléphones : +228 71 00 65 77 · +228 92 42 71 73 · +228 92 17 11 95.
- [ ] **Email** (illisible sur l’affiche) : indispensable pour recevoir les devis (`QUOTE_TO_EMAIL`).
- [ ] Numéro **WhatsApp** principal (le site utilise le +228 71 00 65 77) et rôle exact de chacun des 3 numéros.
- [ ] **Horaires** d’ouverture.
- [ ] Plan d’accès ou **coordonnées GPS**.
- [ ] Facebook, Instagram, LinkedIn.

## Médias

- [ ] Photos et vidéos HD : magasin, équipe, stand de la Foire, installations (**avec l’accord des clients**) → `content/projects.ts`.
- [ ] Noms et fonctions de l’équipe à afficher (« M. Perkins », conseillère…).
- [ ] Références clients publiables, présentation, histoire et vision du groupe (page À propos).

## Légal et technique

- [ ] Raison sociale, **RCCM**, **NIF** (page Mentions légales).
- [ ] Nom de domaine souhaité (ex. `generalfirstgroup.tg` ou `.com`) → `NEXT_PUBLIC_SITE_URL`.
- [ ] Compte **Resend** (ou SMTP) pour l’envoi des devis.
- [ ] Images de repli `public/fallback/*.webp` (navigateurs sans WebGL) : à exporter depuis `/dev/model`.
