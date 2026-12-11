# VolunteerHub — Plateforme de bénévolat et de missions solidaires

Projet académique réalisé dans le cadre du module **Développement WEB 1 / Technologies et programmation web** (Polytechnique Sousse — 2026–2027), correspondant au **Sujet 04**.

## Présentation du site

**VolunteerHub** met en relation, de manière simulée côté navigateur, des associations locales et des étudiants souhaitant s'engager dans des missions solidaires dans quatre domaines :
- **Environnement**
- **Éducation**
- **Solidarité**
- **Culture**

> **Note importante (Simulation locale) :** Aucun serveur, API ou envoi d'e-mail réel n'est utilisé. Les données, inscriptions, places restantes et messages de contact sont simulés et persistés localement via `LocalStorage`.

## Structure du projet

```text
voluntee_web/
├── index.html          # Structure HTML5 sémantique (5 vues applicatives)
├── styles.css          # Feuille de style CSS3 responsive (Grid, Flexbox, variables, transitions)
├── script.js           # Données fictives, DOM, filtres/tri, validation et LocalStorage
├── README.md           # Documentation du projet
├── images/             # Ressources visuelles locales (bannière et domaines)
│   ├── hero-banner.jpg
│   ├── mission-environnement.jpg
│   ├── mission-education.jpg
│   ├── mission-solidarite.jpg
│   └── mission-culture.jpg
└── video/              # Vidéo de présentation HTML5
    └── presentation-volunteerhub.webm
```

## Fonctionnalités implémentées

1. **Accueil :** Bannière motivante, indicateurs simulés, domaines interactifs, carrousel des missions à la une, lecteur vidéo HTML5 (`<video>` avec `<source>` et fallback) et missions recommandées.
2. **Catalogue des missions :** 16 missions fictives, recherche instantanée, filtres multicritères (domaine, ville, créneau, mois, durée), tri chronologique et par places, compteur de résultats, modale `<dialog>` de détails et indicateur de capacité (`<progress>`).
3. **Inscription à une mission :** Disposition responsive en 2 colonnes (fiche mission + formulaire), validation côté client, contrôle des doublons et de la capacité, récapitulatif avant confirmation, sauvegarde dans `LocalStorage` et décrémentation simulée des places.
4. **Mes participations :** Lecture depuis `LocalStorage`, cartes de synthèse, calcul automatique des heures de bénévolat sur les missions terminées, filtres par statut (`à venir` / `terminée`, calculé avec la date de la mission ; le bouton « Marquer terminée » sert à la démonstration) et annulation avec confirmation.
5. **Associations & Contact :** 8 fiches d'associations partenaires filtrables, FAQ interactive (`<details>` / `<summary>`) et formulaire de contact validé côté client.

## Consignes d'exécution

1. Ouvrir simplement le fichier `index.html` dans un navigateur web moderne (Chrome, Edge, Firefox, Safari).
2. Pour remplacer les médias de démonstration par vos propres fichiers :
   - Remplacez les images dans `images/` en conservant les mêmes noms (ou mettez à jour les chemins dans `index.html` et `script.js`).
   - Placez votre propre vidéo MP4 sous `video/presentation-volunteerhub.mp4` (la balise `<video>` prend en charge MP4 et WebM).

## Choix techniques et limites

- **Application en une seule page :** les 5 pages du sujet sont des vues (`<section>`) affichées par JavaScript, avec des liens `#`.
- **Techniques du cours :** `const/let`, fonctions, tableaux d'objets, `Array.sort()`, DOM (`createElement`, `appendChild`, `setAttribute`), classe `Date`, transitions et transformations CSS, Flexbox, Grid, media queries.
- **Demandées par le Projets Book (absentes des PDF) :** `Array.filter()`, `LocalStorage` + `JSON`, `setInterval` (carrousel).
- **Choix personnels (hors PDF) :** `addEventListener`, `querySelectorAll`, `classList`, `<dialog>.showModal()`, `textContent`.
- **Filtres de période :** « Créneau » (matin, après-midi…) et « Période (mois) » (plage de dates).
- **Médias :** `images/` et `video/` doivent être présents ; sans eux, le site reste utilisable mais sans visuels.
- **Données :** toutes les données (missions, associations, témoignage, partenaires, contact) sont fictives.