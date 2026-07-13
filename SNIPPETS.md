# SNIPPETS partagés — AquaCurage Pro « Lagon »

Composants à copier-coller À L'IDENTIQUE sur toutes les pages (seul l'état actif de la nav change).
Fondation : `assets/css/design-system.css` + `assets/js/site.js`.
Téléphone unique : `07 83 94 50 21` → `tel:+33783945021` (JAMAIS tel:+33783945821).
Domaine canonique : `https://aquacuragepro.fr/`. Aucun tracker.

## `<head>` commun (adapter title/description/canonical/OG + JSON-LD par page)

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#063B41">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;700&family=Sora:wght@600;700&family=Spline+Sans+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/design-system.css">
<script src="assets/js/site.js" defer></script>
```

## Header 2 niveaux (barre fine + barre principale)

État actif : ajouter `class="actif" aria-current="page"` sur le lien de la page courante.

```html
<a class="lien-evitement" href="#contenu">Aller au contenu</a>

<header class="entete">
  <div class="entete-fine">
    <div class="conteneur entete-fine-inner">
      <p class="entete-adresse">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        13 avenue Daumesnil, Paris 12e
      </p>
      <p class="entete-dispo">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 7v5l3 2"/></svg>
        7j/7 — jour &amp; soirée
      </p>
      <a class="entete-tel" href="tel:+33783945021">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        07 83 94 50 21
      </a>
    </div>
  </div>
  <div class="entete-principale">
    <div class="conteneur entete-principale-inner">
      <a class="marque" href="index.html" aria-label="AquaCurage Pro — retour à l'accueil">
        <svg class="marque-goutte" viewBox="0 0 40 40" aria-hidden="true">
          <defs><linearGradient id="gEntete" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0E7C86"/><stop offset="1" stop-color="#45C4B0"/></linearGradient></defs>
          <ellipse cx="20" cy="34.5" rx="15" ry="3.4" fill="none" stroke="#45C4B0" stroke-width="1.4" opacity=".45"/>
          <g transform="rotate(-10 20 19)">
            <path d="M20 3.2c-2 5.9-9.4 11.6-9.4 18.1a9.4 9.4 0 0 0 18.8 0C29.4 14.8 22 9.1 20 3.2z" fill="url(#gEntete)"/>
            <path d="M16 23.5c-.3-3.2 1.6-6.6 3.8-9" fill="none" stroke="#F8FBFA" stroke-width="1.9" stroke-linecap="round" opacity=".8"/>
          </g>
        </svg>
        <span class="marque-nom">Aqua<strong>Curage</strong> Pro</span>
      </a>
      <nav class="nav-principale" id="nav-principale" aria-label="Navigation principale">
        <a href="index.html">Accueil</a>
        <a href="nos-services.html">Nos services</a>
        <a href="urgence-assainissement.html">Urgence</a>
        <a href="tarifs.html">Tarifs</a>
        <a href="zones-intervention.html">Zones</a>
        <a href="a-propos.html">À propos</a>
        <a href="faq.html">FAQ</a>
        <a href="contact.html">Contact</a>
      </nav>
      <a class="btn btn-degrade entete-appel" href="tel:+33783945021">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span class="tel-mono">07 83 94 50 21</span>
      </a>
      <button class="burger" aria-expanded="false" aria-controls="nav-principale" aria-label="Ouvrir le menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>
```

## Footer 3 bandes (CTA pétrole · 4 colonnes · bande basse)

```html
<footer class="pied">
  <div class="pied-appel">
    <div class="conteneur pied-appel-inner">
      <div>
        <p class="pied-appel-sur">Curage · Hydrocurage · Débouchage — Paris 12e</p>
        <p class="pied-appel-titre">L'eau qui circule, la maison qui respire.</p>
      </div>
      <a class="btn btn-clair" href="tel:+33783945021">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span class="tel-mono">07 83 94 50 21</span>
      </a>
    </div>
  </div>

  <div class="pied-colonnes">
    <div class="conteneur pied-grille">
      <div class="pied-col pied-presentation">
        <a class="marque" href="index.html" aria-label="AquaCurage Pro — retour à l'accueil">
          <svg class="marque-goutte" viewBox="0 0 40 40" aria-hidden="true">
            <defs><linearGradient id="gPied" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0E7C86"/><stop offset="1" stop-color="#45C4B0"/></linearGradient></defs>
            <ellipse cx="20" cy="34.5" rx="15" ry="3.4" fill="none" stroke="#45C4B0" stroke-width="1.4" opacity=".45"/>
            <g transform="rotate(-10 20 19)">
              <path d="M20 3.2c-2 5.9-9.4 11.6-9.4 18.1a9.4 9.4 0 0 0 18.8 0C29.4 14.8 22 9.1 20 3.2z" fill="url(#gPied)"/>
              <path d="M16 23.5c-.3-3.2 1.6-6.6 3.8-9" fill="none" stroke="#F8FBFA" stroke-width="1.9" stroke-linecap="round" opacity=".8"/>
            </g>
          </svg>
          <span class="marque-nom">Aqua<strong>Curage</strong> Pro</span>
        </a>
        <p>Curage, hydrocurage, débouchage et inspection vidéo de canalisations, pour particuliers, copropriétés et commerces. Interventions douces, matériel précis, résultat durable.</p>
        <address>
          13 avenue Daumesnil, 75012 Paris<br>
          <a href="tel:+33783945021">07 83 94 50 21</a>
        </address>
      </div>

      <div class="pied-col">
        <p class="pied-titre">Prestations</p>
        <ul>
          <li><a href="curage-canalisation.html">Curage de canalisation</a></li>
          <li><a href="curage-preventif.html">Curage préventif</a></li>
          <li><a href="hydrocurage.html">Hydrocurage</a></li>
          <li><a href="debouchage-canalisation.html">Débouchage</a></li>
          <li><a href="inspection-video.html">Inspection vidéo</a></li>
          <li><a href="entretien-copropriete.html">Entretien copropriété</a></li>
          <li><a href="degraissage-bac-graisse.html">Bac à graisse</a></li>
          <li><a href="nos-services.html">Tous nos services</a></li>
        </ul>
      </div>

      <div class="pied-col">
        <p class="pied-titre">Secteurs</p>
        <ul>
          <li>Paris 12e — Daumesnil, Bercy</li>
          <li>Nation, Gare de Lyon, Picpus</li>
          <li>Est parisien — 4e, 11e, 20e</li>
          <li>Val-de-Marne — Vincennes,</li>
          <li>Saint-Mandé, Charenton…</li>
          <li><a href="zones-intervention.html">Toutes nos zones</a></li>
        </ul>
      </div>

      <div class="pied-col">
        <p class="pied-titre">Disponibilité</p>
        <ul class="pied-horaires">
          <li><span>Lundi – Vendredi</span> <span class="heure">jour &amp; soirée</span></li>
          <li><span>Samedi</span> <span class="heure">jour &amp; soirée</span></li>
          <li><span>Dimanche</span> <span class="heure">jour &amp; soirée</span></li>
        </ul>
        <p style="margin-top:.9rem;font-size:.9rem">Urgences assainissement 7j/7 : <a href="urgence-assainissement.html">voir la page urgence</a>.</p>
      </div>
    </div>
  </div>

  <div class="pied-base">
    <div class="conteneur pied-base-inner">
      <p>© <span data-annee>2026</span> AquaCurage Pro — Responsable de publication : Mohammadi Ezzahraoui — SIRET : [SIRET à compléter]</p>
      <nav aria-label="Liens légaux">
        <a href="mentions-legales.html">Mentions légales</a>
      </nav>
    </div>
  </div>
</footer>

<div class="dock-appel">
  <a class="btn btn-degrade" href="tel:+33783945021">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    Appeler — <span class="tel-mono">07 83 94 50 21</span>
  </a>
</div>
```

## Composants disponibles (design-system.css)

- `.hero-interne` + `.fil-ariane` + `.badge-sable` + `.hero-actions` — hero clair de page interne
- `.carte-douce` (+ attribut `data-tilt` pour le tilt 3D léger ≤4°)
- `.btn .btn-degrade` / `.btn-contour` / `.btn-clair` (ripple auto au clic via site.js)
- `.accordeon` (`details` > `summary` + `div.reponse`) — FAQ
- `.tableau-cadre` > `table.tableau-doux` (`td.prix` en Spline Sans Mono)
- `.liste-gouttes` — liste à puces gouttes dégradées
- `.reveal` (+ `data-delai="60"`) — apparition douce au scroll
- `[data-compteur]` (+ `data-suffixe`) — compteurs animés lents
- `.cercle-onde`, `.flotte`, `.goutte-deco`, `.verre`, `.image-arrondie`, `.chiffre-mono`
- Intro vidéo accueil : overlay `id="intro-eau"` + bouton `data-passer` (logique robuste dans site.js)

Notes : classes en français (anti-footprint). Page 404 : mêmes snippets mais TOUS les chemins en absolu (`/assets/...`, `/index.html`).
