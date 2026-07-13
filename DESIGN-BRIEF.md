# BRIEF REFONTE PREMIUM — AquaCurage Pro (aquacuragepro.fr)

Refonte complète du site vitrine lead-gen. Objectif : un site **lumineux, doux, précis et beau**, radicalement différent de tout autre site de la famille (anti-footprint Google). Niveau d'exigence : zéro placeholder non voulu, zéro lien cassé, zéro lorem ipsum, mobile parfait.

## 1. Faits entreprise (NE JAMAIS INVENTER D'AUTRES VALEURS)

- **Nom commercial** : AquaCurage Pro
- **Téléphone (unique CTA)** : `07 83 94 50 21` → liens `tel:+33783945021`
- **SIRET** : `[SIRET à compléter]` — placeholder à CONSERVER tel quel
- **Adresse** : 13 avenue Daumesnil, 75012 Paris
- **Zone** : Paris 12e en priorité (Daumesnil, Bercy, Nation, Gare de Lyon, Bel-Air, Picpus, Reuilly, Quinze-Vingts), Est parisien (4e, 11e, 20e), Val-de-Marne (94 : Saint-Mandé, Vincennes, Charenton, Saint-Maurice, Maisons-Alfort…)
- **Domaine canonique** : `https://aquacuragepro.fr/` — TOUS les canonical, og:url, sitemap et JSON-LD utilisent CE domaine (remplacer les `[DOMAINE]` restants)
- **Pas de Google Analytics** sur ce site : n'en ajouter AUCUN
- Disponibilité : **7j/7** (l'engagement du site actuel — garder 7j/7, urgences de jour comme de soirée)
- Métier : curage, hydrocurage, débouchage, inspection vidéo, entretien de canalisations — particuliers, copropriétés, restaurants, commerces

## 2. Identité visuelle « Lagon »

L'eau claire, la lumière, la pureté. Un site **CLAIR et aéré** (fond porcelaine dominant — c'est l'inverse d'un site sombre), doux comme un spa, précis comme un laboratoire. PAS un template IA générique, et STRUCTURELLEMENT différent des autres sites de la famille (ordre des sections, composants, vocabulaire).

### Palette (variables CSS obligatoires)
- `--petrole: #063B41` — pétrole profond (texte fort, footer, contrastes)
- `--lagon: #0E7C86` — bleu lagon (liens, accents structurants)
- `--turquoise: #45C4B0` — turquoise claire (CTA secondaires, icônes, lueurs, survols)
- `--porcelaine: #F8FBFA` — fond principal clair
- `--blanc: #FFFFFF` — cartes
- `--sable: #E9DFC9` — accent chaud discret (badges, fonds alternés, filets)
- `--encre: #10262B` — texte courant
- Dégradé signature : `linear-gradient(120deg, #0E7C86, #45C4B0)` (boutons, soulignés, jauges)

### Typographies (Google Fonts — PAS Bricolage Grotesque, Figtree, JetBrains Mono, Playfair, Inter, Mulish, Poppins, Montserrat)
- Titres : **Sora** (600/700)
- Texte : **Nunito Sans** (400/600/700)
- Chiffres/labels techniques : **Spline Sans Mono** (tarifs, délais, diamètres, pressions)

### Personnalité d'animation « ondulation »
Douceur avant tout — tout est lent, fluide, apaisant :
- Apparitions au scroll en fondu très doux + léger scale (0.98 → 1), pas de grandes translations
- **Ripples** : cercles concentriques SVG qui s'étendent doucement (points d'eau décoratifs, au clic sur les CTA)
- Formes organiques : sections aux coins très arrondis (24-40px), blobs SVG doux en arrière-plan, PAS de vagues en dents ni de séparateurs anguleux
- Glassmorphism léger sur les cartes posées sur images (blur + blanc translucide)
- Compteurs animés lents, jauges qui se remplissent
- `prefers-reduced-motion` respecté partout

### 3D douce (le « waouh » en retenue)
- Cartes services avec tilt 3D **très léger** (amplitude max 4-5°, transition lente) + ombre turquoise diffuse
- **Schéma isométrique SVG pastel** du parcours de l'eau dans un immeuble (cuisine → siphon → colonne → collecteur → égout) sur l'accueil — style aquarelle technique aux couleurs de la palette, gouttes animées qui parcourent le trajet (stroke-dashoffset / offset-path)
- Hero en couches : image + voile dégradé porcelaine + bulles/gouttes SVG flottant lentement en parallax discret

## 3. Vidéo d'intro (accueil uniquement) — COURTE ET DOUCE

`assets/videos/intro-eau.mp4` (~3 s utiles, muette). ⚠️ Le fichier N'EXISTE PAS ENCORE (généré plus tard) — le code doit être 100 % fonctionnel sans lui :
- Overlay `position:fixed` plein écran fond `--porcelaine` (PAS sombre — intro lumineuse), `<video autoplay muted playsinline preload="auto">`
- « AquaCurage Pro » en Sora, petit et élégant, fondu doux au centre bas — pas d'effet lourd
- Sortie : fondu très doux 800 ms dès `ended` OU timeout **3,2 s** max (premier des deux)
- Bouton discret « Passer → » en bas à droite
- `sessionStorage('acp-intro-vue')` : une seule fois par session, jamais de flash si déjà vue
- **Si la vidéo n'a pas chargé en 1,5 s → skip automatique immédiat** (c'est le cas tant que le fichier n'existe pas). Poster = `assets/images/hero-eau.jpg`

## 4. Images (assets/images/ — noms EXACTS)

### Disponibles MAINTENANT (seules images utilisables)
| Fichier | Ratio | Sujet | Usage principal |
|---|---|---|---|
| hero-eau.jpg | 16:9 | eau turquoise cristalline, caustiques lumineuses | hero accueil + poster vidéo |
| hydrocurage-buse.jpg | 3:2 | buse haute pression, arcs d'eau élégants | hydrocurage |
| inspection-video.jpg | 3:2 | caméra d'inspection + moniteur, esthétique épurée | inspection-video |
| technicien-jour.jpg | 3:2 | technicien avenue parisienne ensoleillée | urgence, à propos, accueil |
| curage-doux.jpg | 3:2 | canalisation nacrée impeccable, lueur turquoise | curage, débouchage, curage préventif |

### PAS ENCORE GÉNÉRÉES — ne PAS les référencer dans les pages
`copropriete-cour.jpg`, `paris12-daumesnil.jpg`, `goutte-macro.jpg`, `cuisine-restaurant.jpg` seront ajoutées plus tard. Les pages qui en auraient besoin (zones, bac à graisse, contact, copropriété) utilisent en attendant une des 5 disponibles OU des compositions SVG/dégradés de la palette (souvent plus doux).

Anciennes images `hero.jpg`, `intervention.jpg`, `detail.jpg` : ne plus les référencer.
Toujours `loading="lazy"` (sauf hero), `alt` français, `width`/`height`.

## 5. Architecture — 16 pages (URLs existantes CONSERVÉES, site en ligne)

Existantes à refondre : `index.html`, `curage-canalisation.html`, `debouchage-canalisation.html`, `hydrocurage.html`, `nos-services.html`, `urgence-assainissement.html`, `tarifs.html`, `zones-intervention.html`, `contact.html`, `mentions-legales.html`

Nouvelles : `curage-preventif.html`, `inspection-video.html`, `entretien-copropriete.html`, `degraissage-bac-graisse.html`, `a-propos.html`, `faq.html`

### Navigation (header identique partout — structure DIFFÉRENTE de tout autre site : pas de dropdown, une barre secondaire)
Header 2 niveaux : barre fine supérieure (adresse Daumesnil · 7j/7 · téléphone cliquable) + barre principale (logo goutte-lagon SVG « AquaCurage **Pro** », liens : Accueil · Nos services · Urgence · Tarifs · Zones · À propos · FAQ · Contact, CTA appel dégradé lagon→turquoise). La page nos-services.html sert de hub vers les 7 prestations (curage, curage préventif, hydrocurage, débouchage, inspection vidéo, copropriété, bac à graisse). Mobile : burger + barre d'appel sticky en bas.

### Footer identique partout
3 bandes : bande CTA appel sur fond pétrole · 4 colonnes (présentation+NAP / prestations / zones / horaires 7j/7) · bande basse (SIRET placeholder, mentions-legales.html, © 2026).

## 6. Contenus — profondeur éditoriale

- **Accueil = page fleuve** (~1 400 mots utiles) : hero lumineux + promesse + double CTA, bande réassurance (7j/7, devis avant intervention, propreté), 7 prestations en cartes douces (liens), **schéma isométrique « le parcours de l'eau chez vous »**, méthode en 4 étapes, section Paris 12e quartier par quartier (Daumesnil, Bercy, Nation, Gare de Lyon, Bel-Air, Picpus, Reuilly), compteurs, 3-4 avis clients réalistes (prénom + quartier 12e/94), mini-FAQ 5 questions (accordéon + JSON-LD) + lien faq.html, CTA final doux sur technicien-jour.jpg.
- Pages prestation : ~800-1000 mots — symptômes, causes techniques (graisses, calcaire, lingettes, racines, contre-pente), méthode outillée précise (hydrocureuse 150-350 bars, furet électrique, caméra Ø 40-400 mm), tableau « quand intervenir », prix indicatifs cohérents avec tarifs.html (dès 90 €), FAQ 3-4 questions JSON-LD FAQPage, breadcrumb JSON-LD, maillage interne 3+ liens.
- entretien-copropriete.html : orienté syndics/gardiens du 12e (colonnes, parties communes, contrats annuels, rapport après passage). degraissage-bac-graisse.html : restaurants Bercy Village/Daumesnil/Gare de Lyon, obligation réglementaire, pompage + traçabilité.
- **Ton** : « l'eau qui circule, la maison qui respire » — doux, posé, expert, jamais anxiogène ni racoleur. Vocabulaire technique exact.
- SEO : title ≤ 60 car., meta description ≤ 155 car., H1 unique, JSON-LD `Plumber` + `Service`/`FAQPage`/`BreadcrumbList`, OG complet par page.
- **Différenciation famille** : ne PAS réutiliser les tournures d'autres sites (« précision de malade », « Rivière Souterraine », mêmes titres de sections). Trouver des formulations propres à AquaCurage Pro.

## 7. Fichiers partagés

- `assets/css/design-system.css` — tokens, reset, typo fluide, header 2 niveaux, footer 3 bandes, composants (cartes douces tilt, boutons ripple, badges sable, tableaux tarifs, accordéon FAQ, blobs/ripples décoratifs, hero interne clair avec image arrondie, avis, compteurs, breadcrumb), utilitaires reveal doux, responsive
- `assets/js/site.js` — nav mobile accessible, reveal observer doux, compteurs, tilt léger, gouttes animées du schéma, accordéon FAQ, ripple au clic CTA, intro vidéo (logique §3, robuste si fichier absent)
- `<style>` scoped minimal par page ; ne plus référencer `assets/css/styles.css` ni `assets/js/main.js`

## 8. Interdits

Lorem ipsum · liens `#` morts · images hors liste « disponibles » §4 · autre numéro que 07 83 94 50 21 · Google Analytics ou tout tracker · emojis en guise d'icônes (SVG inline) · faux logos presse · promesses chiffrées mensongères · dark patterns · esthétique sombre (le site est clair).
