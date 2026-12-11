"use strict";

/* ------------------------------------------------------------
   1. DONNÉES INITIALES FICTIVES (Tableaux d'objets)
   ------------------------------------------------------------ */
const ASSOCIATIONS = [
  {
    id: "assoc-horizon-vert",
    nom: "Horizon Vert Sousse",
    ville: "Sousse",
    domaine: "environnement",
    couleur: "#15803d",
    initiales: "HV",
    description: "Association étudiante dédiée à la protection du littoral méditerranéen et au reboisement urbain.",
    activites: [
      "Opérations plage propre sur la corniche de Boujaafar",
      "Plantation d'arbres et jardins partagés sur les campus",
      "Ateliers de sensibilisation au tri sélectif"
    ]
  },
  {
    id: "assoc-savoir-partage",
    nom: "Savoir Partagé",
    ville: "Monastir",
    domaine: "éducation",
    couleur: "#1d4ed8",
    initiales: "SP",
    description: "Réseau de tuteurs bénévoles accompagnant les élèves du primaire et du secondaire en difficulté.",
    activites: [
      "Soutien scolaire hebdomadaire en mathématiques et langues",
      "Ateliers d'initiation au code et au numérique",
      "Clubs de lecture jeunesse dans les quartiers"
    ]
  },
  {
    id: "assoc-main-tendue",
    nom: "Main Tendue Tunisie",
    ville: "Tunis",
    domaine: "solidarité",
    couleur: "#be123c",
    initiales: "MT",
    description: "Collectif solidaire engagé dans l'aide alimentaire, les maraudes hivernales et les colis étudiants.",
    activites: [
      "Préparation et distribution de paniers alimentaires",
      "Collectes solidaires de vêtements et fournitures",
      "Soutien logistique aux foyers universitaires"
    ]
  },
  {
    id: "assoc-medina-arts",
    nom: "Médina Arts & Culture",
    ville: "Sousse",
    domaine: "culture",
    couleur: "#7e22ce",
    initiales: "MA",
    description: "Association culturelle valorisant le patrimoine local, les arts visuels et le théâtre citoyen.",
    activites: [
      "Médiation culturelle lors des festivals en plein air",
      "Ateliers de peinture et de calligraphie pour les jeunes",
      "Visites guidées solidaires de la médina"
    ]
  },
  {
    id: "assoc-eco-sfax",
    nom: "Éco-Campus Sfax",
    ville: "Sfax",
    domaine: "environnement",
    couleur: "#0f766e",
    initiales: "EC",
    description: "Club universitaire œuvrant pour la transition écologique, le compostage et le recyclage créatif.",
    activites: [
      "Installation de bacs de compostage étudiant",
      "Récupération de matériel informatique reconditionné",
      "Conférences zéro déchet"
    ]
  },
  {
    id: "assoc-ponts-culturels",
    nom: "Ponts Culturels & Lecture",
    ville: "Nabeul",
    domaine: "culture",
    couleur: "#b45309",
    initiales: "PC",
    description: "Initiative associative animant des bibliothèques mobiles et des projections ciné-débats.",
    activites: [
      "Bibliothèque itinérante dans les zones rurales",
      "Organisation de soirées cinéma citoyen",
      "Collecte de livres universitaires"
    ]
  },
  {
    id: "assoc-bizerte-bleu",
    nom: "Bizerte Bleu Nature",
    ville: "Bizerte",
    domaine: "environnement",
    couleur: "#0284c7",
    initiales: "BB",
    description: "Association locale de préservation des zones humides, forêts côtières et plages du nord.",
    activites: [
      "Surveillance et nettoyage des criques rocheuses",
      "Ateliers de sensibilisation dans les écoles",
      "Plantation d'espèces végétales endémiques"
    ]
  },
  {
    id: "assoc-carthage-jeunes",
    nom: "Carthage Solidarité Jeunes",
    ville: "Tunis",
    domaine: "solidarité",
    couleur: "#0f766e",
    initiales: "CJ",
    description: "Réseau étudiant d'entraide sociale, d'orientation et de soutien aux familles et étudiants.",
    activites: [
      "Permanences d'accueil et d'aide administrative",
      "Distribution de kits scolaires de rentrée",
      "Collectes de sang et campagnes de santé"
    ]
  }
];

const MISSIONS_INITIALES = [
  {
    id: "m-01",
    titre: "Nettoyage côtier de la plage Boujaafar",
    association: "Horizon Vert Sousse",
    domaine: "environnement",
    ville: "Sousse",
    lieu: "Corniche Boujaafar, point de rencontre Horloge",
    date: "2026-12-19",
    periode: "Matin",
    duree: 4,
    capacite: 25,
    placesRestantes: 8,
    image: "images/mission-environnement.jpg",
    aLaUne: true,
    competences: ["Esprit d'équipe", "Sensibilisation écologique", "Dynamisme"],
    description: "Rejoignez notre équipe étudiante pour collecter les déchets plastiques sur le littoral, trier les matières recyclables et sensibiliser les passants à la préservation marine."
  },
  {
    id: "m-02",
    titre: "Soutien scolaire en mathématiques et français",
    association: "Savoir Partagé",
    domaine: "éducation",
    ville: "Monastir",
    lieu: "Maison des Jeunes de Monastir",
    date: "2026-12-20",
    periode: "Après-midi",
    duree: 3,
    capacite: 15,
    placesRestantes: 5,
    image: "images/mission-education.jpg",
    aLaUne: true,
    competences: ["Pédagogie", "Patience", "Bases scientifiques"],
    description: "Accompagnez des collégiens en petits groupes pour préparer leurs contrôles de fin de trimestre et renforcer leur méthodologie de travail."
  },
  {
    id: "m-03",
    titre: "Préparation de paniers solidaires d'hiver",
    association: "Main Tendue Tunisie",
    domaine: "solidarité",
    ville: "Tunis",
    lieu: "Centre Associatif El Menzah",
    date: "2026-12-22",
    periode: "Journée complète",
    duree: 6,
    capacite: 20,
    placesRestantes: 6,
    image: "images/mission-solidarite.jpg",
    aLaUne: true,
    competences: ["Organisation", "Logistique", "Empathie"],
    description: "Participez au tri, à l'emballage et à la coordination logistique de 150 paniers alimentaires et kits d'hygiène destinés aux familles vulnérables."
  },
  {
    id: "m-04",
    titre: "Atelier arts visuels & patrimoine pour enfants",
    association: "Médina Arts & Culture",
    domaine: "culture",
    ville: "Sousse",
    lieu: "Cour du Centre Culturel de la Médina",
    date: "2026-12-26",
    periode: "Week-end",
    duree: 4,
    capacite: 16,
    placesRestantes: 4,
    image: "images/mission-culture.jpg",
    aLaUne: true,
    competences: ["Créativité", "Animation", "Accueil public"],
    description: "Animez des ateliers de dessin, de peinture et de découverte du patrimoine architectural auprès des enfants du quartier durant les vacances."
  },
  {
    id: "m-05",
    titre: "Reboisement et plantation de 120 jeunes pins",
    association: "Éco-Campus Sfax",
    domaine: "environnement",
    ville: "Sfax",
    lieu: "Parc Thyna, Sfax Sud",
    date: "2026-12-27",
    periode: "Matin",
    duree: 5,
    capacite: 30,
    placesRestantes: 12,
    image: "images/mission-environnement.jpg",
    aLaUne: false,
    competences: ["Travail en plein air", "Endurance", "Travail d'équipe"],
    description: "Aidez à creuser, planter et arroser de jeunes arbres adaptés au climat local sous la supervision d'ingénieurs agronomes bénévoles."
  },
  {
    id: "m-06",
    titre: "Initiation au numérique et bureautique",
    association: "Savoir Partagé",
    domaine: "éducation",
    ville: "Sousse",
    lieu: "Bibliothèque municipale de Sousse",
    date: "2026-12-29",
    periode: "Après-midi",
    duree: 3,
    capacite: 12,
    placesRestantes: 3,
    image: "images/mission-education.jpg",
    aLaUne: false,
    competences: ["Informatique de base", "Écoute", "Clarté"],
    description: "Formez des lycéens et des adultes en reconversion à la création de CV, à la navigation web sécurisée et aux outils bureautiques essentiels."
  },
  {
    id: "m-07",
    titre: "Collecte de vêtements chauds et couvertures",
    association: "Main Tendue Tunisie",
    domaine: "solidarité",
    ville: "Sousse",
    lieu: "Hall Polytechnique & Place des Martyrs",
    date: "2027-01-03",
    periode: "Week-end",
    duree: 6,
    capacite: 18,
    placesRestantes: 0,
    image: "images/mission-solidarite.jpg",
    aLaUne: false,
    competences: ["Communication", "Tri", "Accueil"],
    description: "Tenez un stand de collecte sur le campus, accueillez les donateurs, classez les articles par taille et préparez les lots d'expédition."
  },
  {
    id: "m-08",
    titre: "Festival Ciné-Citoyen : accueil et médiation",
    association: "Ponts Culturels & Lecture",
    domaine: "culture",
    ville: "Nabeul",
    lieu: "Complexe Culturel Néapolis",
    date: "2027-01-06",
    periode: "Après-midi",
    duree: 5,
    capacite: 14,
    placesRestantes: 7,
    image: "images/mission-culture.jpg",
    aLaUne: false,
    competences: ["Accueil", "Gestion de flux", "Culture générale"],
    description: "Accueillez les spectateurs, distribuez les programmes et animez les échanges avec les jeunes réalisateurs après les projections."
  },
  {
    id: "m-09",
    titre: "Campagne zéro plastique dans les marchés",
    association: "Horizon Vert Sousse",
    domaine: "environnement",
    ville: "Monastir",
    lieu: "Marché central de Monastir",
    date: "2027-01-09",
    periode: "Matin",
    duree: 3,
    capacite: 16,
    placesRestantes: 9,
    image: "images/mission-environnement.jpg",
    aLaUne: false,
    competences: ["Aisance orale", "Conviction", "Sourire"],
    description: "Distribuez des sacs réutilisables en tissu aux habitants et échangez avec les commerçants sur la réduction des sacs à usage unique."
  },
  {
    id: "m-10",
    titre: "Atelier d'orientation post-bac pour lycéens",
    association: "Savoir Partagé",
    domaine: "éducation",
    ville: "Tunis",
    lieu: "Lycée Pilote Ariana",
    date: "2027-01-12",
    periode: "Après-midi",
    duree: 2,
    capacite: 10,
    placesRestantes: 4,
    image: "images/mission-education.jpg",
    aLaUne: false,
    competences: ["Prise de parole", "Expérience étudiante", "Conseil"],
    description: "Partagez votre parcours universitaire, présentez les filières d'ingénierie et répondez aux questions des élèves de terminale."
  },
  {
    id: "m-11",
    titre: "Distribution de repas chauds aux étudiants",
    association: "Main Tendue Tunisie",
    domaine: "solidarité",
    ville: "Sfax",
    lieu: "Résidence universitaire Sfax El Jadida",
    date: "2027-01-15",
    periode: "Journée complète",
    duree: 7,
    capacite: 22,
    placesRestantes: 10,
    image: "images/mission-solidarite.jpg",
    aLaUne: false,
    competences: ["Hygiène alimentaire", "Rapidité", "Bienveillance"],
    description: "Aidez les bénévoles cuisiniers à conditionner et servir des repas équilibrés pendant la période intense des examens universitaires."
  },
  {
    id: "m-12",
    titre: "Bibliothèque mobile et contes solidaires",
    association: "Ponts Culturels & Lecture",
    domaine: "culture",
    ville: "Nabeul",
    lieu: "Place publique de Korba",
    date: "2027-01-17",
    periode: "Week-end",
    duree: 4,
    capacite: 12,
    placesRestantes: 5,
    image: "images/mission-culture.jpg",
    aLaUne: false,
    competences: ["Lecture expressive", "Gestion de livres", "Animation"],
    description: "Installez les rayons de la bibliothèque itinérante en plein air, conseillez des ouvrages et animez une séance de lecture pour les plus jeunes."
  },
  {
    id: "m-13",
    titre: "Préservation des dunes et sentiers de Bizerte",
    association: "Bizerte Bleu Nature",
    domaine: "environnement",
    ville: "Bizerte",
    lieu: "Cap Blanc, Bizerte",
    date: "2027-01-20",
    periode: "Matin",
    duree: 5,
    capacite: 20,
    placesRestantes: 11,
    image: "images/mission-environnement.jpg",
    aLaUne: false,
    competences: ["Travail en plein air", "Écologie", "Esprit d'équipe"],
    description: "Participez au balisage écologique des sentiers côtiers et à l'installation de panneaux de sensibilisation pour protéger la flore littorale."
  },
  {
    id: "m-14",
    titre: "Club de lecture et théâtre pour collégiens",
    association: "Médina Arts & Culture",
    domaine: "culture",
    ville: "Mahdia",
    lieu: "Maison de la Culture de Mahdia",
    date: "2027-01-23",
    periode: "Après-midi",
    duree: 3,
    capacite: 14,
    placesRestantes: 6,
    image: "images/mission-culture.jpg",
    aLaUne: false,
    competences: ["Expression orale", "Théâtre", "Bienveillance"],
    description: "Encadrez des ateliers d'improvisation théâtrale et de prise de parole en public pour renforcer la confiance des jeunes."
  },
  {
    id: "m-15",
    titre: "Collecte de fournitures et kits scolaires",
    association: "Carthage Solidarité Jeunes",
    domaine: "solidarité",
    ville: "Tunis",
    lieu: "Campus El Manar, Tunis",
    date: "2027-01-25",
    periode: "Journée complète",
    duree: 6,
    capacite: 24,
    placesRestantes: 9,
    image: "images/mission-solidarite.jpg",
    aLaUne: false,
    competences: ["Accueil", "Tri", "Logistique"],
    description: "Rassemblez des cahiers, stylos et cartables neufs ou en bon état pour les distribuer aux écoles rurales avant le second semestre."
  },
  {
    id: "m-16",
    titre: "Atelier de préparation aux examens scientifiques",
    association: "Savoir Partagé",
    domaine: "éducation",
    ville: "Kairouan",
    lieu: "Centre Culturel des Jeunes, Kairouan",
    date: "2027-01-28",
    periode: "Week-end",
    duree: 4,
    capacite: 16,
    placesRestantes: 7,
    image: "images/mission-education.jpg",
    aLaUne: false,
    competences: ["Mathématiques", "Physique", "Pédagogie"],
    description: "Animez des séances de révision ciblées en mathématiques et physique pour les élèves préparant les examens nationaux."
  }
];

/* Données de démonstration initiales pour "Mes participations" */
const PARTICIPATIONS_DEMO = [
  {
    id: "part-demo-1",
    missionId: "m-05",
    nom: "Amira Mansouri",
    email: "amira.mansouri@polytechnicien.tn",
    disponibilite: "Matin (08h - 12h)",
    motivation: "Passionnée par l'écologie urbaine et le reboisement local.",
    dateInscription: "2026-11-18",
    statut: "à venir"
  },
  {
    id: "part-demo-2",
    missionId: "m-06",
    nom: "Amira Mansouri",
    email: "amira.mansouri@polytechnicien.tn",
    disponibilite: "Après-midi (14h - 18h)",
    motivation: "Partager mes connaissances informatiques avec les lycéens.",
    dateInscription: "2026-11-29",
    statut: "à venir"
  },
  {
    id: "part-demo-3",
    missionId: "m-04",
    nom: "Amira Mansouri",
    email: "amira.mansouri@polytechnicien.tn",
    disponibilite: "Week-end uniquement",
    motivation: "Animer des ateliers créatifs pour les enfants de la médina.",
    dateInscription: "2026-12-02",
    statut: "à venir"
  },
  {
    id: "part-demo-4",
    missionId: "m-01",
    nom: "Amira Mansouri",
    email: "amira.mansouri@polytechnicien.tn",
    disponibilite: "Matin (08h - 12h)",
    motivation: "Contribuer à la propreté des plages de Sousse avec mes camarades.",
    dateInscription: "2026-12-06",
    statut: "à venir"
  },
  {
    id: "part-demo-5",
    missionId: "m-03",
    nom: "Amira Mansouri",
    email: "amira.mansouri@polytechnicien.tn",
    disponibilite: "Journée complète",
    motivation: "Aider à la préparation des paniers solidaires d'hiver.",
    dateInscription: "2026-12-08",
    statut: "à venir"
  }
];

const CLE_PLACES = "volunteerhub_places_v2";
const CLE_PARTICIPATIONS = "volunteerhub_participations_v2";
const CLE_MESSAGES = "volunteerhub_messages_v1";

/* ------------------------------------------------------------
   2. ÉTAT APPLICATIF & PERSISTANCE LOCALSTORAGE
   ------------------------------------------------------------ */
let missions = [];
let participations = [];
let missionSelectionneeId = "m-01";
let filtreStatutParticipation = "toutes";
let participationAAnnulerId = null;
let brouillonInscription = null;

// État du carrousel
let carouselIndex = 0;
let carouselInterval = null;
let carouselEnPause = false;

/* Copie chaque objet : modifier une participation ne change pas les données de départ */
function copierParticipationsDemo() {
  return PARTICIPATIONS_DEMO.map(function (p) {
    return Object.assign({}, p);
  });
}

function chargerDonneesLocales() {
  // 1. Places restantes des missions
  let placesSauvees = null;
  try {
    const brutPlaces = localStorage.getItem(CLE_PLACES);
    if (brutPlaces) {
      placesSauvees = JSON.parse(brutPlaces);
    }
  } catch (e) {
    placesSauvees = null;
  }

  missions = MISSIONS_INITIALES.map(function (m) {
    const copie = Object.assign({}, m);
    if (placesSauvees && typeof placesSauvees[m.id] === "number") {
      copie.placesRestantes = placesSauvees[m.id];
    }
    return copie;
  });

  // 2. Participations
  try {
    const brutPart = localStorage.getItem(CLE_PARTICIPATIONS);
    if (brutPart) {
      participations = JSON.parse(brutPart);
    } else {
      participations = copierParticipationsDemo();
      localStorage.setItem(CLE_PARTICIPATIONS, JSON.stringify(participations));
    }
  } catch (e) {
    participations = copierParticipationsDemo();
  }
}

function sauvegarderPlaces() {
  const mapPlaces = {};
  for (const m of missions) {
    mapPlaces[m.id] = m.placesRestantes;
  }
  localStorage.setItem(CLE_PLACES, JSON.stringify(mapPlaces));
}

function sauvegarderParticipations() {
  localStorage.setItem(CLE_PARTICIPATIONS, JSON.stringify(participations));
}

/* Vrai si le jour de la mission est déjà passé */
function estMissionPassee(m) {
  const morceaux = m.date.split("-");
  const dateMission = new Date(morceaux[0], morceaux[1] - 1, morceaux[2]);
  const maintenant = new Date();
  const aujourdhui = new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate());
  return dateMission < aujourdhui;
}

/* Statut d'une participation, CALCULÉ à partir de la date de la mission :
   une mission dont le jour est passé est « terminée » automatiquement.
   Sinon on garde le statut enregistré (« à venir », ou « terminée » si
   l'étudiant a utilisé le bouton de démonstration « Marquer terminée »). */
function statutParticipation(p) {
  const m = trouverMissionParId(p.missionId);
  if (m && estMissionPassee(m)) return "terminée";
  return p.statut;
}

function trouverMissionParId(id) {
  for (const m of missions) {
    if (m.id === id) {
      return m;
    }
  }
  return null;
}

function formaterDateFr(dateStr) {
  const parties = dateStr.split("-");
  if (parties.length !== 3) return dateStr;
  const mois = [
    "janv.", "févr.", "mars", "avr.", "mai", "juin",
    "juil.", "août", "sept.", "oct.", "nov.", "déc."
  ];
  const mIdx = parseInt(parties[1], 10) - 1;
  return parties[2] + " " + (mois[mIdx] || parties[1]) + " " + parties[0];
}

/* ------------------------------------------------------------
   3. NAVIGATION ENTRE LES PAGES (VUES)
   ------------------------------------------------------------ */
function afficherPage(nomPage, ancreCible) {
  const pages = document.querySelectorAll(".page-view");
  const pageCibleId = nomPage === "contact" ? "page-associations" : "page-" + nomPage;

  for (const section of pages) {
    if (section.id === pageCibleId) {
      section.hidden = false;
      section.classList.add("is-visible");
    } else {
      section.hidden = true;
      section.classList.remove("is-visible");
    }
  }

  const liens = document.querySelectorAll(".menu-link");
  for (const lien of liens) {
    const pageLien = lien.getAttribute("data-page");
    if (pageLien === nomPage) {
      lien.classList.add("is-active");
    } else {
      lien.classList.remove("is-active");
    }
  }

  const nav = document.getElementById("navigation-principale");
  const btnMenu = document.getElementById("btn-menu-mobile");
  if (nav && btnMenu) {
    nav.classList.remove("is-open");
    btnMenu.setAttribute("aria-expanded", "false");
  }
  if (document.activeElement instanceof HTMLElement && document.activeElement.closest(".site-header")) {
    document.activeElement.blur();
  }

  if (nomPage === "accueil") {
    mettreAJourIndicateursAccueil();
    afficherMissionsRecommandees();
  } else if (nomPage === "missions") {
    appliquerFiltresCatalogue();
  } else if (nomPage === "inscription") {
    initialiserPageInscription(missionSelectionneeId);
  } else if (nomPage === "participations") {
    afficherParticipations();
  } else if (nomPage === "associations" || nomPage === "contact") {
    afficherAssociations();
  }

  // Scroll fluide en haut ou vers l'ancre (ex: #section-contact)
  if (ancreCible) {
    const el = document.getElementById(ancreCible);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ------------------------------------------------------------
   4. PAGE D'ACCUEIL : INDICATEURS, CARROUSEL & RECOMMANDATIONS
   ------------------------------------------------------------ */
function mettreAJourIndicateursAccueil() {
  let missionsDispo = 0;
  let totalPlaces = 0;
  const compteDomaines = {
    environnement: 0,
    "éducation": 0,
    "solidarité": 0,
    culture: 0
  };

  for (const m of missions) {
    if (m.placesRestantes > 0 && !estMissionPassee(m)) {
      missionsDispo += 1;
      totalPlaces += m.placesRestantes;
    }
    if (typeof compteDomaines[m.domaine] === "number") {
      compteDomaines[m.domaine] += 1;
    }
  }

  // Heures de bénévolat simulées (base fictive plateforme + heures terminées de l'utilisateur)
  const heuresPerso = calculerHeuresTerminees();
  const heuresPlateforme = 176 + heuresPerso;

  document.getElementById("kpi-missions-dispo").textContent = String(missionsDispo);
  document.getElementById("kpi-places-ouvertes").textContent = String(totalPlaces);
  document.getElementById("kpi-heures-benevolat").textContent = heuresPlateforme + " h";
  document.getElementById("kpi-associations").textContent = String(ASSOCIATIONS.length);
  document.getElementById("hero-nb-missions").textContent = missions.length + " missions locales (données fictives)";
  document.getElementById("nav-badge-participations").textContent = String(participations.length);

  document.getElementById("count-environnement").textContent = compteDomaines.environnement + " missions";
  document.getElementById("count-education").textContent = compteDomaines["éducation"] + " missions";
  document.getElementById("count-solidarite").textContent = compteDomaines["solidarité"] + " missions";
  document.getElementById("count-culture").textContent = compteDomaines.culture + " missions";
}

function initialiserCarrousel() {
  const track = document.getElementById("carousel-track");
  const dotsContainer = document.getElementById("carousel-dots");
  const missionsUne = missions.filter(function (m) {
    return m.aLaUne;
  });

  track.innerHTML = "";
  dotsContainer.innerHTML = "";

  missionsUne.forEach(function (mission, idx) {
    const slide = document.createElement("article");
    slide.className = "carousel-slide";

    const mediaDiv = document.createElement("div");
    mediaDiv.className = "carousel-slide-media";
    const img = document.createElement("img");
    img.src = mission.image;
    img.alt = mission.titre;
    img.title = mission.titre + " — " + mission.association;
    mediaDiv.appendChild(img);

    const bodyDiv = document.createElement("div");
    bodyDiv.className = "carousel-slide-body";

    const badge = document.createElement("span");
    badge.className = "badge-domain badge-" + mission.domaine;
    badge.textContent = mission.domaine;

    const titre = document.createElement("h3");
    titre.textContent = mission.titre;

    const desc = document.createElement("p");
    desc.textContent = mission.description;

    const meta = document.createElement("div");
    meta.className = "carousel-meta";
    meta.innerHTML =
      "<span><strong>Association :</strong> " + mission.association + "</span>" +
      "<span><strong>Lieu :</strong> " + mission.ville + "</span>" +
      "<span><strong>Date :</strong> " + formaterDateFr(mission.date) + " (" + mission.duree + " h)</span>";

    const actions = document.createElement("div");
    actions.className = "form-actions-row";

    const btnInscrire = document.createElement("button");
    btnInscrire.type = "button";
    btnInscrire.className = "btn btn-primary";
    btnInscrire.textContent = estMissionPassee(mission) ? "Mission passée" : mission.placesRestantes > 0 ? "Participer à cette mission" : "Mission complète";
    btnInscrire.disabled = mission.placesRestantes === 0 || estMissionPassee(mission);
    btnInscrire.addEventListener("click", function () {
      ouvrirInscriptionMission(mission.id);
    });

    const btnDetails = document.createElement("button");
    btnDetails.type = "button";
    btnDetails.className = "btn btn-outline";
    btnDetails.textContent = "Voir le détail";
    btnDetails.addEventListener("click", function () {
      ouvrirModaleMission(mission.id);
    });

    actions.appendChild(btnInscrire);
    actions.appendChild(btnDetails);

    bodyDiv.appendChild(badge);
    bodyDiv.appendChild(titre);
    bodyDiv.appendChild(desc);
    bodyDiv.appendChild(meta);
    bodyDiv.appendChild(actions);

    slide.appendChild(mediaDiv);
    slide.appendChild(bodyDiv);
    track.appendChild(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot" + (idx === 0 ? " is-active" : "");
    dot.setAttribute("aria-label", "Afficher la mission " + (idx + 1));
    dot.addEventListener("click", function () {
      allerASlide(idx);
    });
    dotsContainer.appendChild(dot);
  });

  demarrerAutoCarrousel();
}

function allerASlide(index) {
  const slides = document.querySelectorAll("#carousel-track .carousel-slide");
  const dots = document.querySelectorAll("#carousel-dots .carousel-dot");
  if (slides.length === 0) return;

  if (index < 0) {
    carouselIndex = slides.length - 1;
  } else if (index >= slides.length) {
    carouselIndex = 0;
  } else {
    carouselIndex = index;
  }

  const track = document.getElementById("carousel-track");
  track.style.transform = "translateX(-" + carouselIndex * 100 + "%)";

  dots.forEach(function (dot, i) {
    if (i === carouselIndex) {
      dot.classList.add("is-active");
    } else {
      dot.classList.remove("is-active");
    }
  });
}

function demarrerAutoCarrousel() {
  if (carouselInterval) {
    clearInterval(carouselInterval);
  }
  if (carouselEnPause) return;
  carouselInterval = setInterval(function () {
    allerASlide(carouselIndex + 1);
  }, 5000);
}

function creerCarteMissionElement(mission) {
  const card = document.createElement("article");
  card.className = "mission-card";

  // Média
  const media = document.createElement("div");
  media.className = "mission-card-media";

  const img = document.createElement("img");
  img.src = mission.image;
  img.alt = mission.titre;
  img.title = mission.titre;

  const badgeDom = document.createElement("span");
  badgeDom.className = "badge-domain badge-" + mission.domaine;
  badgeDom.textContent = mission.domaine;

  media.appendChild(img);
  media.appendChild(badgeDom);

  if (mission.placesRestantes === 0) {
    const badgeComplet = document.createElement("span");
    badgeComplet.className = "badge-complet";
    badgeComplet.textContent = "Complet";
    media.appendChild(badgeComplet);
  }

  // Corps
  const body = document.createElement("div");
  body.className = "mission-card-body";

  const assocP = document.createElement("p");
  assocP.className = "mission-assoc";
  assocP.textContent = mission.association;

  const h3 = document.createElement("h3");
  h3.textContent = mission.titre;

  const metaUl = document.createElement("ul");
  metaUl.className = "mission-meta-list";
  metaUl.innerHTML =
    "<li><strong>Ville :</strong> " + mission.ville + "</li>" +
    "<li><strong>Date :</strong> <time datetime='" + mission.date + "'>" + formaterDateFr(mission.date) + "</time></li>" +
    "<li><strong>Créneau :</strong> " + mission.periode + "</li>" +
    "<li><strong>Durée :</strong> " + mission.duree + " h</li>";

  // Barre de capacité
  const capBox = document.createElement("div");
  capBox.className = "capacity-box";

  const placesPrises = mission.capacite - mission.placesRestantes;
  const labelCap = document.createElement("div");
  labelCap.className = "capacity-label";

  const spanPlaces = document.createElement("span");
  if (mission.placesRestantes === 0) {
    spanPlaces.className = "is-full";
    spanPlaces.textContent = "0 place restante";
  } else if (mission.placesRestantes <= 4) {
    spanPlaces.className = "is-low";
    spanPlaces.textContent = "Plus que " + mission.placesRestantes + " places !";
  } else {
    spanPlaces.textContent = mission.placesRestantes + " places restantes";
  }

  const spanCap = document.createElement("span");
  spanCap.textContent = placesPrises + "/" + mission.capacite + " inscrits";

  labelCap.appendChild(spanPlaces);
  labelCap.appendChild(spanCap);

  const prog = document.createElement("progress");
  prog.value = placesPrises;
  prog.max = mission.capacite;

  capBox.appendChild(labelCap);
  capBox.appendChild(prog);

  // Actions
  const actionsDiv = document.createElement("div");
  actionsDiv.className = "mission-card-actions";

  const btnDetails = document.createElement("button");
  btnDetails.type = "button";
  btnDetails.className = "btn btn-outline btn-sm";
  btnDetails.textContent = "Détails";
  btnDetails.addEventListener("click", function () {
    ouvrirModaleMission(mission.id);
  });

  const btnSinscrire = document.createElement("button");
  btnSinscrire.type = "button";
  btnSinscrire.className = "btn btn-primary btn-sm";
  btnSinscrire.textContent = estMissionPassee(mission) ? "Passée" : mission.placesRestantes > 0 ? "S'inscrire" : "Complet";
  btnSinscrire.disabled = mission.placesRestantes === 0 || estMissionPassee(mission);
  btnSinscrire.addEventListener("click", function () {
    ouvrirInscriptionMission(mission.id);
  });

  actionsDiv.appendChild(btnDetails);
  actionsDiv.appendChild(btnSinscrire);

  body.appendChild(assocP);
  body.appendChild(h3);
  body.appendChild(metaUl);
  body.appendChild(capBox);
  body.appendChild(actionsDiv);

  card.appendChild(media);
  card.appendChild(body);
  return card;
}

function afficherMissionsRecommandees() {
  const grille = document.getElementById("accueil-missions-grid");
  grille.innerHTML = "";
  const selection = missions.slice(0, 4);
  for (const m of selection) {
    grille.appendChild(creerCarteMissionElement(m));
  }
}

/* ------------------------------------------------------------
   5. PAGE CATALOGUE DES MISSIONS (FILTRES & TRI)
   ------------------------------------------------------------ */
function remplirSelectVilles() {
  const selectVille = document.getElementById("filtre-ville");
  const villes = [];
  for (const m of missions) {
    if (villes.indexOf(m.ville) === -1) {
      villes.push(m.ville);
    }
  }
  villes.sort();

  for (const v of villes) {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    selectVille.appendChild(opt);
  }
}

function appliquerFiltresCatalogue() {
  const motCle = document.getElementById("filtre-recherche").value.trim().toLowerCase();
  const domaine = document.getElementById("filtre-domaine").value;
  const ville = document.getElementById("filtre-ville").value;
  const periode = document.getElementById("filtre-periode").value;
  const mois = document.getElementById("filtre-mois").value;
  const duree = document.getElementById("filtre-duree").value;
  const tri = document.getElementById("tri-missions").value;

  // Filtrage multicritère avec Array.filter()
  const resultats = missions.filter(function (m) {
    const texte = (m.titre + " " + m.association + " " + m.ville + " " + m.description).toLowerCase();
    const okMot = motCle === "" || texte.indexOf(motCle) !== -1;
    const okDomaine = domaine === "tous" || m.domaine === domaine;
    const okVille = ville === "toutes" || m.ville === ville;
    const okPeriode = periode === "toutes" || m.periode === periode;
    // Période en dates : "2026-12" correspond aux 7 premiers caractères de la date
    const okMois = mois === "toutes" || m.date.substring(0, 7) === mois;

    let okDuree = true;
    if (duree === "courte") okDuree = m.duree <= 3;
    else if (duree === "moyenne") okDuree = m.duree >= 4 && m.duree <= 5;
    else if (duree === "longue") okDuree = m.duree >= 6;

    return okMot && okDomaine && okVille && okPeriode && okMois && okDuree;
  });

  // Tri avec Array.sort()
  resultats.sort(function (a, b) {
    if (tri === "date-asc") {
      return a.date < b.date ? -1 : a.date > b.date ? 1 : 0;
    } else if (tri === "date-desc") {
      return a.date > b.date ? -1 : a.date < b.date ? 1 : 0;
    } else if (tri === "places-desc") {
      return b.placesRestantes - a.placesRestantes;
    }
    return 0;
  });

  const grille = document.getElementById("catalogue-missions-grid");
  const etatVide = document.getElementById("missions-vide");
  const compteur = document.getElementById("compteur-resultats");

  compteur.textContent = resultats.length + (resultats.length > 1 ? " missions trouvées" : " mission trouvée");
  grille.innerHTML = "";

  if (resultats.length === 0) {
    etatVide.hidden = false;
  } else {
    etatVide.hidden = true;
    for (const m of resultats) {
      grille.appendChild(creerCarteMissionElement(m));
    }
  }
}

function reinitialiserFiltresCatalogue() {
  document.getElementById("filtre-recherche").value = "";
  document.getElementById("filtre-domaine").value = "tous";
  document.getElementById("filtre-ville").value = "toutes";
  document.getElementById("filtre-periode").value = "toutes";
  document.getElementById("filtre-mois").value = "toutes";
  document.getElementById("filtre-duree").value = "toutes";
  document.getElementById("tri-missions").value = "date-asc";
  synchroniserPillsDomaine("tous");
  appliquerFiltresCatalogue();
}

function synchroniserPillsDomaine(domaine) {
  const pills = document.querySelectorAll("[data-quick-domain]");
  for (const pill of pills) {
    if (pill.getAttribute("data-quick-domain") === domaine) {
      pill.classList.add("is-active");
    } else {
      pill.classList.remove("is-active");
    }
  }
}

let toastTimer = null;
function afficherToast(message) {
  const toast = document.getElementById("toast-notification");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.hidden = true;
  }, 3500);
}

/* Modale <dialog> de détail rapide */
function ouvrirModaleMission(missionId) {
  const m = trouverMissionParId(missionId);
  if (!m) return;

  const dialog = document.getElementById("modal-mission");
  document.getElementById("modal-mission-titre").textContent = m.titre;

  const corps = document.getElementById("modal-mission-corps");
  corps.innerHTML = "";

  const img = document.createElement("img");
  img.src = m.image;
  img.alt = m.titre;

  const badge = document.createElement("span");
  badge.className = "badge-domain badge-" + m.domaine;
  badge.textContent = m.domaine;

  const pDesc = document.createElement("p");
  pDesc.textContent = m.description;

  const detailsDiv = document.createElement("div");
  detailsDiv.className = "detail-meta-box";
  detailsDiv.innerHTML =
    "<div><strong>Association :</strong> " + m.association + "</div>" +
    "<div><strong>Lieu :</strong> " + m.ville + " — " + m.lieu + "</div>" +
    "<div><strong>Date &amp; créneau :</strong> " + formaterDateFr(m.date) + " (" + m.periode + ")</div>" +
    "<div><strong>Durée estimée :</strong> " + m.duree + " heures</div>" +
    "<div><strong>Places restantes :</strong> " + m.placesRestantes + " / " + m.capacite + "</div>";

  const titreComp = document.createElement("p");
  titreComp.innerHTML = "<strong>Compétences utiles :</strong>";
  const ulComp = document.createElement("ul");
  ulComp.className = "skills-tags";
  for (const comp of m.competences) {
    const li = document.createElement("li");
    li.textContent = comp;
    ulComp.appendChild(li);
  }

  corps.appendChild(img);
  corps.appendChild(badge);
  corps.appendChild(pDesc);
  corps.appendChild(detailsDiv);
  corps.appendChild(titreComp);
  corps.appendChild(ulComp);

  const btnInscrire = document.getElementById("modal-btn-inscrire");
  btnInscrire.disabled = m.placesRestantes === 0 || estMissionPassee(m);
  btnInscrire.textContent = estMissionPassee(m) ? "Mission passée" : m.placesRestantes > 0 ? "S'inscrire à cette mission" : "Mission complète";
  btnInscrire.onclick = function () {
    dialog.close();
    ouvrirInscriptionMission(m.id);
  };

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "open");
  }
}

/* ------------------------------------------------------------
   6. PAGE INSCRIPTION À UNE MISSION (VALIDATION & DOUBLONS)
   ------------------------------------------------------------ */
function ouvrirInscriptionMission(missionId) {
  missionSelectionneeId = missionId;
  afficherPage("inscription");
}

function initialiserPageInscription(missionId) {
  const select = document.getElementById("inscription-mission-select");
  select.innerHTML = "";

  for (const m of missions) {
    const opt = document.createElement("option");
    opt.value = m.id;
    const etat = m.placesRestantes === 0 ? " [Complet]" : " (" + m.placesRestantes + " places)";
    opt.textContent = m.titre + " — " + m.ville + (estMissionPassee(m) ? " [Passée]" : etat);
    if (m.id === missionId) {
      opt.selected = true;
    }
    select.appendChild(opt);
  }

  missionSelectionneeId = select.value;
  afficherFicheMissionInscription(missionSelectionneeId);

  // Réinitialiser les états d'alerte et récap
  document.getElementById("insc-alerte-globale").hidden = true;
  document.getElementById("bloc-recap-inscription").hidden = true;
  document.getElementById("insc-confirmation").hidden = true;
  document.getElementById("form-inscription").hidden = false;
  mettreAJourStepper(1);
  effacerErreursInscription();
}

function mettreAJourStepper(etape) {
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById("step-" + i);
    if (!el) continue;
    if (i === etape) el.classList.add("is-active");
    else el.classList.remove("is-active");
  }
}

function afficherFicheMissionInscription(missionId) {
  const m = trouverMissionParId(missionId);
  const conteneur = document.getElementById("fiche-mission-detail");
  if (!m) return;

  const prises = m.capacite - m.placesRestantes;
  conteneur.innerHTML = "";

  const img = document.createElement("img");
  img.src = m.image;
  img.alt = m.titre;

  const badge = document.createElement("span");
  badge.className = "badge-domain badge-" + m.domaine;
  badge.textContent = m.domaine;

  const h2 = document.createElement("h2");
  h2.textContent = m.titre;

  const assoc = document.createElement("p");
  assoc.className = "mission-assoc";
  assoc.textContent = "Organisée par " + m.association;

  const desc = document.createElement("p");
  desc.textContent = m.description;

  const compTitre = document.createElement("h3");
  compTitre.textContent = "Compétences utiles";
  const ulComp = document.createElement("ul");
  ulComp.className = "skills-tags";
  for (const c of m.competences) {
    const li = document.createElement("li");
    li.textContent = c;
    ulComp.appendChild(li);
  }

  const metaBox = document.createElement("div");
  metaBox.className = "detail-meta-box";
  metaBox.innerHTML =
    "<div><strong>Date :</strong> <time datetime='" + m.date + "'>" + formaterDateFr(m.date) + "</time> (" + m.periode + ")</div>" +
    "<div><strong>Lieu :</strong> " + m.ville + " — " + m.lieu + "</div>" +
    "<div><strong>Durée :</strong> " + m.duree + " heures</div>" +
    "<div><strong>Places restantes :</strong> <strong id='detail-places-restantes'>" + m.placesRestantes + "</strong> / " + m.capacite + "</div>" +
    "<progress value='" + prises + "' max='" + m.capacite + "'></progress>";

  conteneur.appendChild(img);
  conteneur.appendChild(badge);
  conteneur.appendChild(h2);
  conteneur.appendChild(assoc);
  conteneur.appendChild(desc);
  conteneur.appendChild(compTitre);
  conteneur.appendChild(ulComp);
  conteneur.appendChild(metaBox);
}

function estEmailValide(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return regex.test(email);
}

function effacerErreursInscription() {
  const champs = ["insc-nom", "insc-email", "insc-disponibilite", "insc-motivation", "insc-engagement"];
  for (const id of champs) {
    const input = document.getElementById(id);
    const err = document.getElementById("err-" + id);
    if (input) input.classList.remove("input-error");
    if (err) err.textContent = "";
  }
}

function validerFormulaireInscription(event) {
  event.preventDefault();
  effacerErreursInscription();

  const alerte = document.getElementById("insc-alerte-globale");
  alerte.hidden = true;
  alerte.textContent = "";

  const missionId = document.getElementById("inscription-mission-select").value;
  const nom = document.getElementById("insc-nom").value.trim();
  const email = document.getElementById("insc-email").value.trim();
  const disponibilite = document.getElementById("insc-disponibilite").value;
  const motivation = document.getElementById("insc-motivation").value.trim();

  let valide = true;

  if (nom.length < 3) {
    document.getElementById("insc-nom").classList.add("input-error");
    document.getElementById("err-insc-nom").textContent = "Veuillez saisir votre nom complet (au moins 3 caractères).";
    valide = false;
  }

  if (!estEmailValide(email)) {
    document.getElementById("insc-email").classList.add("input-error");
    document.getElementById("err-insc-email").textContent = "Veuillez saisir une adresse e-mail valide (ex: nom@domaine.tn).";
    valide = false;
  }

  if (disponibilite === "") {
    document.getElementById("insc-disponibilite").classList.add("input-error");
    document.getElementById("err-insc-disponibilite").textContent = "Veuillez choisir votre disponibilité.";
    valide = false;
  }

  if (motivation.length < 15) {
    document.getElementById("insc-motivation").classList.add("input-error");
    document.getElementById("err-insc-motivation").textContent = "Votre motivation doit contenir au moins 15 caractères.";
    valide = false;
  } else if (motivation.length > 250) {
    document.getElementById("insc-motivation").classList.add("input-error");
    document.getElementById("err-insc-motivation").textContent = "Votre motivation ne doit pas dépasser 250 caractères.";
    valide = false;
  }

  const caseEngagement = document.getElementById("insc-engagement");
  if (!caseEngagement.checked) {
    document.getElementById("err-insc-engagement").textContent = "Veuillez cocher l'engagement de participation.";
    valide = false;
  }

  if (!valide) return;

  // Lecture du bouton radio sélectionné (cours JS p.40)
  let experienceChoisie = "Première mission";
  const radiosExp = document.getElementsByName("experience");
  for (const r of radiosExp) {
    if (r.checked) {
      experienceChoisie = r.value;
      break;
    }
  }

  const mission = trouverMissionParId(missionId);
  if (!mission) return;

  // Contrôle de la date
  if (estMissionPassee(mission)) {
    alerte.textContent = "Désolé, la date de cette mission est passée. Veuillez en choisir une autre.";
    alerte.hidden = false;
    return;
  }

  // Contrôle de la capacité
  if (mission.placesRestantes <= 0) {
    alerte.textContent = "Désolé, cette mission est complète (0 place restante). Veuillez en choisir une autre.";
    alerte.hidden = false;
    return;
  }

  // Contrôle des doublons (même mission déjà inscrite)
  const doublon = participations.some(function (p) {
    return p.missionId === missionId && p.email.toLowerCase() === email.toLowerCase();
  });

  if (doublon) {
    alerte.textContent = "Vous êtes déjà inscrit(e) à cette mission avec cette adresse e-mail (" + email + ").";
    alerte.hidden = false;
    return;
  }

  // Afficher le récapitulatif avant confirmation finale
  brouillonInscription = {
    missionId: missionId,
    nom: nom,
    email: email,
    disponibilite: disponibilite,
    motivation: motivation,
    experience: experienceChoisie
  };

  const recapList = document.getElementById("contenu-recap-inscription");
  recapList.innerHTML = "";

  const paires = [
    ["Mission", mission.titre],
    ["Association", mission.association],
    ["Date & lieu", formaterDateFr(mission.date) + " — " + mission.ville],
    ["Participant(e)", nom],
    ["E-mail", email],
    ["Expérience", experienceChoisie],
    ["Disponibilité", disponibilite],
    ["Motivation", motivation]
  ];

  for (const item of paires) {
    const dt = document.createElement("dt");
    dt.textContent = item[0] + " :";
    const dd = document.createElement("dd");
    dd.textContent = item[1];
    recapList.appendChild(dt);
    recapList.appendChild(dd);
  }

  document.getElementById("form-inscription").hidden = true;
  document.getElementById("bloc-recap-inscription").hidden = false;
  mettreAJourStepper(2);
}

function confirmerInscriptionLocale() {
  if (!brouillonInscription) return;
  const mission = trouverMissionParId(brouillonInscription.missionId);
  if (!mission || mission.placesRestantes <= 0 || estMissionPassee(mission)) return;

  const aujourdhui = new Date();
  const dateStr = aujourdhui.toISOString().substring(0, 10);

  const nouvelleParticipation = {
    id: "part-" + Date.now(),
    missionId: brouillonInscription.missionId,
    nom: brouillonInscription.nom,
    email: brouillonInscription.email,
    disponibilite: brouillonInscription.disponibilite,
    motivation: brouillonInscription.motivation,
    experience: brouillonInscription.experience,
    dateInscription: dateStr,
    statut: "à venir"
  };

  participations.push(nouvelleParticipation);
  mission.placesRestantes -= 1;

  sauvegarderParticipations();
  sauvegarderPlaces();
  mettreAJourIndicateursAccueil();

  // Rafraîchir l'affichage de la fiche et le select des missions
  afficherFicheMissionInscription(mission.id);
  const select = document.getElementById("inscription-mission-select");
  for (const opt of select.options) {
    if (opt.value === mission.id) {
      const etat = mission.placesRestantes === 0 ? " [Complet]" : " (" + mission.placesRestantes + " places)";
      opt.textContent = mission.titre + " — " + mission.ville + etat;
    }
  }

  document.getElementById("bloc-recap-inscription").hidden = true;
  document.getElementById("insc-confirmation-texte").textContent =
    "Votre inscription à « " + mission.titre + " » a bien été enregistrée localement dans votre navigateur. " +
    "Le nombre de places restantes est désormais de " + mission.placesRestantes + ". (Simulation sans envoi d'e-mail.)";
  document.getElementById("insc-confirmation").hidden = false;
  mettreAJourStepper(3);
  afficherToast("Inscription enregistrée localement !");

  document.getElementById("form-inscription").reset();
  document.getElementById("compteur-motivation").textContent = "0 / 250 caractères (min. 15)";
  brouillonInscription = null;
}

/* ------------------------------------------------------------
   7. PAGE MES PARTICIPATIONS (SUIVI & HEURES SIMULÉES)
   ------------------------------------------------------------ */
function calculerHeuresTerminees() {
  let total = 0;
  for (const p of participations) {
    if (statutParticipation(p) === "terminée") {
      const m = trouverMissionParId(p.missionId);
      if (m) total += m.duree;
    }
  }
  return total;
}

function afficherParticipations() {
  let nbAvenir = 0;
  let nbTerminees = 0;
  for (const p of participations) {
    if (statutParticipation(p) === "à venir") nbAvenir += 1;
    else if (statutParticipation(p) === "terminée") nbTerminees += 1;
  }

  const heures = calculerHeuresTerminees();
  document.getElementById("stat-total").textContent = String(participations.length);
  document.getElementById("stat-avenir").textContent = String(nbAvenir);
  document.getElementById("stat-terminees").textContent = String(nbTerminees);
  document.getElementById("stat-heures").textContent = heures + " h";

  const prog = document.getElementById("progress-objectif-heures");
  prog.value = Math.min(heures, 20);
  document.getElementById("texte-objectif-heures").textContent = "Objectif semestre : " + heures + " / 20 h";

  afficherBadgesImpact(heures);

  // Filtrage par statut
  const liste = participations.filter(function (p) {
    return filtreStatutParticipation === "toutes" || statutParticipation(p) === filtreStatutParticipation;
  });

  const tbody = document.getElementById("tbody-participations");
  const tableau = document.getElementById("tableau-participations").parentElement;
  const etatVide = document.getElementById("participations-vide");

  tbody.innerHTML = "";

  if (liste.length === 0) {
    tableau.hidden = true;
    etatVide.hidden = false;
    return;
  }

  tableau.hidden = false;
  etatVide.hidden = true;

  for (const p of liste) {
    const m = trouverMissionParId(p.missionId);
    if (!m) continue;

    const tr = document.createElement("tr");

    const tdMission = document.createElement("td");
    const strongTitre = document.createElement("strong");
    strongTitre.textContent = m.titre;
    tdMission.appendChild(strongTitre);

    const tdAssoc = document.createElement("td");
    tdAssoc.textContent = m.association;

    const tdDom = document.createElement("td");
    const badgeDom = document.createElement("span");
    badgeDom.className = "badge-domain badge-" + m.domaine;
    badgeDom.textContent = m.domaine;
    tdDom.appendChild(badgeDom);

    const tdDate = document.createElement("td");
    tdDate.textContent = formaterDateFr(m.date);

    const tdDuree = document.createElement("td");
    tdDuree.textContent = m.duree + " h";

    const tdDispo = document.createElement("td");
    tdDispo.textContent = p.disponibilite;

    const tdStatut = document.createElement("td");
    const badgeStat = document.createElement("span");
    badgeStat.className = "status-badge " + (statutParticipation(p) === "terminée" ? "status-terminee" : "status-avenir");
    badgeStat.textContent = statutParticipation(p) === "terminée" ? "Terminée" : "À venir";
    tdStatut.appendChild(badgeStat);

    const tdAct = document.createElement("td");
    const wrapAct = document.createElement("div");
    wrapAct.className = "table-actions";

    if (statutParticipation(p) === "à venir") {
      const btnAnnuler = document.createElement("button");
      btnAnnuler.type = "button";
      btnAnnuler.className = "btn btn-danger btn-sm";
      btnAnnuler.textContent = "Annuler";
      btnAnnuler.addEventListener("click", function () {
        demanderAnnulationParticipation(p.id, m.titre);
      });

      const btnTerminer = document.createElement("button");
      btnTerminer.type = "button";
      btnTerminer.className = "btn btn-outline btn-sm";
      btnTerminer.textContent = "Marquer terminée";
      btnTerminer.title = "Simulation : valider cette mission pour compter ses heures";
      btnTerminer.addEventListener("click", function () {
        p.statut = "terminée";
        sauvegarderParticipations();
        mettreAJourIndicateursAccueil();
        afficherParticipations();
      });

      wrapAct.appendChild(btnAnnuler);
      wrapAct.appendChild(btnTerminer);
    } else {
      const spanOk = document.createElement("small");
      spanOk.textContent = "Heures validées";
      wrapAct.appendChild(spanOk);
    }

    tdAct.appendChild(wrapAct);

    tr.appendChild(tdMission);
    tr.appendChild(tdAssoc);
    tr.appendChild(tdDom);
    tr.appendChild(tdDate);
    tr.appendChild(tdDuree);
    tr.appendChild(tdDispo);
    tr.appendChild(tdStatut);
    tr.appendChild(tdAct);

    tbody.appendChild(tr);
  }
}

function afficherBadgesImpact(heures) {
  const grille = document.getElementById("grille-badges-benevole");
  if (!grille) return;

  const paliers = [
    {
      titre: "Premier Pas",
      seuil: 1,
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/></svg>',
      classe: "dd-env"
    },
    {
      titre: "Cœur Solidaire",
      seuil: 5,
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
      classe: "dd-sol"
    },
    {
      titre: "Ambassadeur Campus",
      seuil: 12,
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
      classe: "dd-edu"
    },
    {
      titre: "Héros VolunteerHub",
      seuil: 20,
      svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      classe: "dd-all"
    }
  ];

  grille.innerHTML = "";
  for (const p of paliers) {
    const debloque = heures >= p.seuil;
    const div = document.createElement("article");
    div.className = "impact-badge" + (debloque ? " is-unlocked" : "");

    const spanIcon = document.createElement("span");
    spanIcon.className = "impact-badge-icon " + p.classe;
    spanIcon.innerHTML = p.svg;

    const info = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = p.titre;
    const small = document.createElement("small");
    small.textContent = debloque ? "Débloqué (" + p.seuil + " h+)" : "Objectif : " + p.seuil + " h";

    info.appendChild(strong);
    info.appendChild(small);
    div.appendChild(spanIcon);
    div.appendChild(info);
    grille.appendChild(div);
  }
}

function ouvrirAttestationSimulee() {
  if (participations.length === 0) {
    afficherToast("Aucune participation enregistrée.");
    return;
  }

  // Sans compte utilisateur, on prend la personne de la dernière inscription
  const benevole = participations[participations.length - 1];
  const terminees = participations.filter(function (p) {
    return p.email.toLowerCase() === benevole.email.toLowerCase() && statutParticipation(p) === "terminée";
  });

  if (terminees.length === 0) {
    afficherToast("Aucune mission terminée pour " + benevole.nom + ".");
    return;
  }

  let heures = 0;
  for (const p of terminees) {
    const m = trouverMissionParId(p.missionId);
    if (m) heures += m.duree;
  }
  const nbTerminees = terminees.length;
  const nomBenevole = benevole.nom;
  const dateJour = new Date().toLocaleDateString("fr-FR");

  const contenu = document.getElementById("contenu-attestation");
  contenu.innerHTML = "";

  const crest = document.createElement("div");
  crest.className = "attestation-crest";
  crest.innerHTML =
    '<svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">' +
    '<rect width="36" height="36" rx="10" fill="#006bb6"/>' +
    '<path d="M18 27.2C18 27.2 9.5 21.8 9.5 15.2C9.5 12.4 11.7 10.2 14.4 10.2C16.1 10.2 17.4 11 18 12.2C18.6 11 19.9 10.2 21.6 10.2C24.3 10.2 26.5 12.4 26.5 15.2C26.5 21.8 18 27.2 18 27.2Z" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="18" cy="16.5" r="2.1" fill="#ffffff"/></svg>';

  const h3 = document.createElement("h3");
  h3.textContent = "Certificat d'Engagement Solidaire";

  const pIntro = document.createElement("p");
  pIntro.textContent = "VolunteerHub atteste (à titre de simulation pédagogique) que :";

  const pNom = document.createElement("p");
  pNom.className = "attestation-recipient";
  pNom.textContent = nomBenevole;

  const pDetail = document.createElement("p");
  pDetail.textContent = "a validé " + nbTerminees + " mission(s) solidaire(s) locale(s) pour un total de :";

  const badgeH = document.createElement("div");
  badgeH.className = "attestation-hours";
  badgeH.textContent = heures + " heures de bénévolat";

  const pDate = document.createElement("p");
  pDate.className = "attestation-seal";
  pDate.innerHTML = "<small>Délivré localement le " + dateJour + " &bull; Polytechnique Sousse</small>";

  contenu.appendChild(crest);
  contenu.appendChild(h3);
  contenu.appendChild(pIntro);
  contenu.appendChild(pNom);
  contenu.appendChild(pDetail);
  contenu.appendChild(badgeH);
  contenu.appendChild(pDate);

  const dialog = document.getElementById("modal-attestation");
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "open");
  }
}

function demanderAnnulationParticipation(participationId, titreMission) {
  participationAAnnulerId = participationId;
  const dialog = document.getElementById("modal-annulation");
  document.getElementById("modal-annul-message").textContent =
    "Voulez-vous vraiment annuler votre inscription à la mission « " + titreMission + " » ? Une place sera libérée.";

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "open");
  }
}

function executerAnnulationParticipation() {
  if (!participationAAnnulerId) return;

  const index = participations.findIndex(function (p) {
    return p.id === participationAAnnulerId;
  });

  if (index !== -1) {
    const part = participations[index];
    const mission = trouverMissionParId(part.missionId);
    if (mission && mission.placesRestantes < mission.capacite) {
      mission.placesRestantes += 1;
    }
    participations.splice(index, 1);
    sauvegarderParticipations();
    sauvegarderPlaces();
    mettreAJourIndicateursAccueil();
    afficherParticipations();
    afficherToast("Participation annulée et place libérée.");
  }

  participationAAnnulerId = null;
  const dialog = document.getElementById("modal-annulation");
  if (typeof dialog.close === "function") {
    dialog.close();
  } else {
    dialog.removeAttribute("open");
  }
}

/* ------------------------------------------------------------
   8. PAGE ASSOCIATIONS & CONTACT
   ------------------------------------------------------------ */
function afficherAssociations() {
  const recherche = document.getElementById("recherche-association").value.trim().toLowerCase();
  const domaine = document.getElementById("filtre-assoc-domaine").value;

  const filtrees = ASSOCIATIONS.filter(function (a) {
    const texte = (a.nom + " " + a.ville + " " + a.description).toLowerCase();
    const okNom = recherche === "" || texte.indexOf(recherche) !== -1;
    const okDom = domaine === "tous" || a.domaine === domaine;
    return okNom && okDom;
  });

  const grille = document.getElementById("grille-associations");
  const vide = document.getElementById("associations-vide");
  grille.innerHTML = "";

  if (filtrees.length === 0) {
    vide.hidden = false;
    return;
  }

  vide.hidden = true;

  for (const assoc of filtrees) {
    const card = document.createElement("article");
    card.className = "assoc-card";

    const header = document.createElement("div");
    header.className = "assoc-header";

    const avatar = document.createElement("div");
    avatar.className = "assoc-avatar";
    avatar.style.backgroundColor = assoc.couleur;
    avatar.textContent = assoc.initiales;

    const titleWrap = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = assoc.nom;
    const pCity = document.createElement("p");
    pCity.className = "assoc-city";
    pCity.textContent = "Ville : " + assoc.ville;
    titleWrap.appendChild(h3);
    titleWrap.appendChild(pCity);

    header.appendChild(avatar);
    header.appendChild(titleWrap);

    const badge = document.createElement("span");
    badge.className = "badge-domain badge-" + assoc.domaine;
    badge.style.alignSelf = "flex-start";
    badge.textContent = assoc.domaine;

    const desc = document.createElement("p");
    desc.textContent = assoc.description;

    const actTitre = document.createElement("strong");
    actTitre.textContent = "Activités principales :";

    const ul = document.createElement("ul");
    ul.className = "assoc-activities";
    for (const act of assoc.activites) {
      const li = document.createElement("li");
      li.textContent = act;
      ul.appendChild(li);
    }

    const btnVoirMissions = document.createElement("button");
    btnVoirMissions.type = "button";
    btnVoirMissions.className = "btn btn-outline btn-sm";
    btnVoirMissions.style.marginTop = "auto";
    btnVoirMissions.textContent = "Voir ses missions";
    btnVoirMissions.addEventListener("click", function () {
      reinitialiserFiltresCatalogue();
      document.getElementById("filtre-recherche").value = assoc.nom;
      afficherPage("missions");
    });

    card.appendChild(header);
    card.appendChild(badge);
    card.appendChild(desc);
    card.appendChild(actTitre);
    card.appendChild(ul);
    card.appendChild(btnVoirMissions);

    grille.appendChild(card);
  }
}

function validerFormulaireContact(event) {
  event.preventDefault();

  const champs = ["contact-nom", "contact-email", "contact-sujet", "contact-message"];
  for (const id of champs) {
    document.getElementById(id).classList.remove("input-error");
    document.getElementById("err-" + id).textContent = "";
  }
  document.getElementById("contact-confirmation").hidden = true;

  const nom = document.getElementById("contact-nom").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const sujet = document.getElementById("contact-sujet").value;
  const message = document.getElementById("contact-message").value.trim();

  let valide = true;

  if (nom.length < 2) {
    document.getElementById("contact-nom").classList.add("input-error");
    document.getElementById("err-contact-nom").textContent = "Veuillez indiquer votre nom.";
    valide = false;
  }

  if (!estEmailValide(email)) {
    document.getElementById("contact-email").classList.add("input-error");
    document.getElementById("err-contact-email").textContent = "Adresse e-mail invalide.";
    valide = false;
  }

  if (sujet === "") {
    document.getElementById("contact-sujet").classList.add("input-error");
    document.getElementById("err-contact-sujet").textContent = "Veuillez sélectionner un sujet.";
    valide = false;
  }

  if (message.length < 10) {
    document.getElementById("contact-message").classList.add("input-error");
    document.getElementById("err-contact-message").textContent = "Votre message doit comporter au moins 10 caractères.";
    valide = false;
  }

  if (!valide) return;

  // Enregistrement local simulé (LocalStorage)
  try {
    const brut = localStorage.getItem(CLE_MESSAGES);
    const msgs = brut ? JSON.parse(brut) : [];
    msgs.push({
      nom: nom,
      email: email,
      sujet: sujet,
      message: message,
      date: new Date().toISOString()
    });
    localStorage.setItem(CLE_MESSAGES, JSON.stringify(msgs));
  } catch (e) {
    // Ignore si stockage bloqué
  }

  document.getElementById("contact-confirmation-texte").textContent =
    "Merci " + nom + " ! Votre message (« " + sujet + " ») a été enregistré localement en démonstration. Aucun e-mail réel n'a été envoyé.";
  document.getElementById("contact-confirmation").hidden = false;
  document.getElementById("form-contact").reset();
}

/* ------------------------------------------------------------
   9. INITIALISATION DES ÉVÉNEMENTS AU CHARGEMENT DU DOM
   ------------------------------------------------------------ */
document.addEventListener("DOMContentLoaded", function () {
  chargerDonneesLocales();
  remplirSelectVilles();
  mettreAJourIndicateursAccueil();
  initialiserCarrousel();
  afficherMissionsRecommandees();

  // Menu mobile
  const btnMenu = document.getElementById("btn-menu-mobile");
  const nav = document.getElementById("navigation-principale");
  btnMenu.addEventListener("click", function () {
    const ouvert = nav.classList.toggle("is-open");
    btnMenu.setAttribute("aria-expanded", String(ouvert));
  });

  // Liens de navigation (header + footer)
  const liensNav = document.querySelectorAll("[data-page]");
  for (const lien of liensNav) {
    lien.addEventListener("click", function (e) {
      e.preventDefault();
      const page = lien.getAttribute("data-page");
      if (page === "contact") {
        afficherPage("contact", "section-contact");
      } else {
        afficherPage(page);
      }
    });
  }

  // Boutons de redirection interne [data-goto]
  const boutonsGoto = document.querySelectorAll("[data-goto]");
  for (const btn of boutonsGoto) {
    btn.addEventListener("click", function () {
      afficherPage(btn.getAttribute("data-goto"));
    });
  }

  // Bouton CTA bannière "Trouver une mission"
  document.getElementById("btn-trouver-mission").addEventListener("click", function () {
    afficherPage("missions");
  });

  // Clic sur les cartes de domaines sur l'accueil -> filtre le catalogue
  const cartesDomaine = document.querySelectorAll("[data-domain-filter]");
  for (const carte of cartesDomaine) {
    carte.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        carte.click();
      }
    });
    carte.addEventListener("click", function () {
      const domaine = carte.getAttribute("data-domain-filter");
      reinitialiserFiltresCatalogue();
      document.getElementById("filtre-domaine").value = domaine;
      synchroniserPillsDomaine(domaine); // bouton rapide actif = domaine choisi (et plus « Toutes »)
      afficherPage("missions");
    });
  }

  // Contrôles du carrousel
  document.getElementById("carousel-prev").addEventListener("click", function () {
    allerASlide(carouselIndex - 1);
    demarrerAutoCarrousel();
  });

  document.getElementById("carousel-next").addEventListener("click", function () {
    allerASlide(carouselIndex + 1);
    demarrerAutoCarrousel();
  });

  const btnToggleCarousel = document.getElementById("carousel-toggle");
  btnToggleCarousel.addEventListener("click", function () {
    carouselEnPause = !carouselEnPause;
    if (carouselEnPause) {
      clearInterval(carouselInterval);
      btnToggleCarousel.innerHTML = "&#9654;";
      btnToggleCarousel.setAttribute("aria-label", "Reprendre le carrousel");
    } else {
      btnToggleCarousel.innerHTML = "&#10074;&#10074;";
      btnToggleCarousel.setAttribute("aria-label", "Mettre en pause le carrousel");
      demarrerAutoCarrousel();
    }
  });

  const carouselWrapper = document.getElementById("carousel-a-la-une");
  carouselWrapper.addEventListener("mouseenter", function () {
    if (carouselInterval) clearInterval(carouselInterval);
  });
  carouselWrapper.addEventListener("mouseleave", function () {
    if (!carouselEnPause) demarrerAutoCarrousel();
  });

  // Événements filtres du catalogue
  const quickPills = document.querySelectorAll("[data-quick-domain]");
  for (const pill of quickPills) {
    pill.addEventListener("click", function () {
      const dom = pill.getAttribute("data-quick-domain");
      document.getElementById("filtre-domaine").value = dom;
      synchroniserPillsDomaine(dom);
      appliquerFiltresCatalogue();
    });
  }

  document.getElementById("filtre-recherche").addEventListener("input", appliquerFiltresCatalogue);
  document.getElementById("filtre-domaine").addEventListener("change", function (e) {
    synchroniserPillsDomaine(e.target.value);
    appliquerFiltresCatalogue();
  });
  document.getElementById("filtre-ville").addEventListener("change", appliquerFiltresCatalogue);
  document.getElementById("filtre-periode").addEventListener("change", appliquerFiltresCatalogue);
  document.getElementById("filtre-mois").addEventListener("change", appliquerFiltresCatalogue);
  document.getElementById("filtre-duree").addEventListener("change", appliquerFiltresCatalogue);
  document.getElementById("tri-missions").addEventListener("change", appliquerFiltresCatalogue);
  document.getElementById("btn-reset-filtres").addEventListener("click", reinitialiserFiltresCatalogue);
  document.getElementById("btn-reset-vide").addEventListener("click", reinitialiserFiltresCatalogue);

  // Modale détails mission
  const modalMission = document.getElementById("modal-mission");
  document.getElementById("modal-close-btn").addEventListener("click", function () {
    modalMission.close();
  });
  document.getElementById("modal-btn-fermer").addEventListener("click", function () {
    modalMission.close();
  });

  // Page Inscription
  document.getElementById("inscription-mission-select").addEventListener("change", function (e) {
    missionSelectionneeId = e.target.value;
    afficherFicheMissionInscription(missionSelectionneeId);
    document.getElementById("insc-alerte-globale").hidden = true;
  });

  const txtMotivation = document.getElementById("insc-motivation");
  txtMotivation.addEventListener("input", function () {
    const len = txtMotivation.value.length;
    const compteur = document.getElementById("compteur-motivation");
    compteur.textContent = len + " / 250 caractères (min. 15)";
    compteur.style.color = len > 250 ? "var(--erreur)" : "var(--texte-secondaire)";
  });

  document.getElementById("form-inscription").addEventListener("submit", validerFormulaireInscription);
  document.getElementById("btn-reset-insc").addEventListener("click", function () {
    effacerErreursInscription();
    document.getElementById("insc-alerte-globale").hidden = true;
    document.getElementById("compteur-motivation").textContent = "0 / 250 caractères (min. 15)";
  });

  document.getElementById("btn-modifier-insc").addEventListener("click", function () {
    document.getElementById("bloc-recap-inscription").hidden = true;
    document.getElementById("form-inscription").hidden = false;
    mettreAJourStepper(1);
  });
  document.getElementById("btn-confirmer-insc").addEventListener("click", confirmerInscriptionLocale);

  // Page Mes participations
  const ongletsStatut = document.querySelectorAll("[data-statut-filter]");
  for (const tab of ongletsStatut) {
    tab.addEventListener("click", function () {
      for (const t of ongletsStatut) t.classList.remove("is-active");
      tab.classList.add("is-active");
      filtreStatutParticipation = tab.getAttribute("data-statut-filter");
      afficherParticipations();
    });
  }

  document.getElementById("btn-reset-demo").addEventListener("click", function () {
    localStorage.removeItem(CLE_PLACES);
    localStorage.removeItem(CLE_PARTICIPATIONS);
    chargerDonneesLocales();
    mettreAJourIndicateursAccueil();
    afficherParticipations();
    initialiserCarrousel();
    afficherMissionsRecommandees();
  });

  // Modale confirmation d'annulation
  const modalAnnul = document.getElementById("modal-annulation");
  document.getElementById("annul-close-btn").addEventListener("click", function () {
    modalAnnul.close();
  });
  document.getElementById("annul-btn-non").addEventListener("click", function () {
    modalAnnul.close();
  });
  document.getElementById("annul-btn-oui").addEventListener("click", executerAnnulationParticipation);

  // Modale attestation simulée
  const modalAttest = document.getElementById("modal-attestation");
  document.getElementById("btn-ouvrir-attestation").addEventListener("click", ouvrirAttestationSimulee);
  document.getElementById("attest-close-btn").addEventListener("click", function () {
    modalAttest.close();
  });
  document.getElementById("attest-btn-fermer").addEventListener("click", function () {
    modalAttest.close();
  });
  document.getElementById("attest-btn-imprimer").addEventListener("click", function () {
    window.print();
  });

  // Page Associations & Contact
  document.getElementById("recherche-association").addEventListener("input", afficherAssociations);
  document.getElementById("filtre-assoc-domaine").addEventListener("change", afficherAssociations);
  document.getElementById("form-contact").addEventListener("submit", validerFormulaireContact);
  document.getElementById("btn-reset-contact").addEventListener("click", function () {
    const champs = ["contact-nom", "contact-email", "contact-sujet", "contact-message"];
    for (const id of champs) {
      document.getElementById(id).classList.remove("input-error");
      document.getElementById("err-" + id).textContent = "";
    }
    document.getElementById("contact-confirmation").hidden = true;
  });

  // Bouton retour en haut
  const btnRetourHaut = document.getElementById("btn-retour-haut");
  if (btnRetourHaut) {
    window.addEventListener("scroll", function () {
      btnRetourHaut.hidden = window.scrollY < 300;
    });
    btnRetourHaut.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Liens rapides par domaine (menu déroulant & pied de page)
  document.querySelectorAll("[data-goto-domain]").forEach(function (lien) {
    lien.addEventListener("click", function (e) {
      e.preventDefault();
      const domaine = lien.getAttribute("data-goto-domain");
      const selectDomaine = document.getElementById("filtre-domaine");
      reinitialiserFiltresCatalogue();
      if (selectDomaine && domaine) {
        selectDomaine.value = domaine;
        synchroniserPillsDomaine(domaine);
      }
      afficherPage("missions");
    });
  });

  // Menu déroulant « Associations » : même filtrage par domaine que le menu « Missions »
  document.querySelectorAll("[data-assoc-domain]").forEach(function (lien) {
    lien.addEventListener("click", function (e) {
      e.preventDefault();
      const domaine = lien.getAttribute("data-assoc-domain");
      document.getElementById("filtre-assoc-domaine").value = domaine;
      document.getElementById("recherche-association").value = "";
      afficherPage("associations");
    });
  });
});