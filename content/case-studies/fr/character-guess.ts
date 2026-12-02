import type { CaseStudy } from "@/lib/case-study";
import { characterGuess } from "../character-guess";
import { phone, screen, wide } from "../character-guess-media";

const host = phone("multiplayer-host", "Le multijoueur sur le téléphone de l’hôte : création d’un salon, arrivée d’un joueur, puis les deux devinent le personnage", "Hôte");
const friend = phone("multiplayer-guest", "Le multijoueur sur le deuxième téléphone : rejoindre avec le code du salon et taper une réponse", "Ami");
const daily = phone("daily", "Le défi du jour : l’ouvrir, répondre à la première question, voir la carte suivante, puis la dernière réponse et le score");
const whoAmI = phone("whoami", "Qui suis-je? : le premier indice, le chrono qui s’écoule, un deuxième indice et la réponse");
const levelUp = phone("levelup", "Montée de niveau : ouvrir un niveau sur la carte, le terminer et débloquer le suivant");
const league = phone("league", "Le tableau de la ligue de la semaine, puis l’écran du vainqueur en fin de semaine");
const theme = phone("theme", "La même carte des niveaux et la même question qui passent du thème sombre au thème clair");
const desktop = wide("desktop", "La fenêtre du jeu qui s’élargit du téléphone à l’ordinateur, où la barre du bas devient une barre latérale");
const hero = wide("hero", "L’accueil du jeu sur ordinateur : choisir Football, une carte arrive, puis deux bonnes réponses");
const heroPhone = phone("hero-phone", "Le jeu sur téléphone : ouvrir un niveau de physique sur la carte, une carte arrive, puis deux bonnes réponses");
const round = phone("round", "Choisir Crypto sur l’accueil, répondre à la première carte, puis à la dernière, avec le score et une invitation à créer un compte");
const guest = phone("guest", "La carte Football d’un invité avec des niveaux verrouillés, la fin du deuxième niveau gratuit, puis la page d’inscription pour le troisième");
const topics = phone("topics", "Passer de la carte des niveaux Bible à celle du football, qui a ses propres rangs et niveaux débloqués, puis revenir");
const feedback = phone("feedback", "Une bonne réponse qui passe au vert, la carte suivante qui arrive, puis une mauvaise réponse en rouge avec la bonne affichée");

export const characterGuessFr: CaseStudy = {
  quickLook: {
    headline: "La soirée de jeux en famille, en multijoueur.",
    role: "Cofondateur et designer de produits. J’ai tout conçu de bout en bout et construit le front-end avec Claude Code.",
    keyDecision: 1,
    playable: { note: "Une petite reconstitution du vrai jeu, avec de vraies questions traduites. En ligne, les questions du jeu sont en anglais." },
    clipsNote: "Enregistré dans le jeu, en anglais, avec des joueurs de démonstration.",
    groups: [
      {
        title: "Trois façons de jouer",
        layout: "ways",
        scenes: [
          { title: "Multijoueur", caption: "Partagez le code du salon, puis devinez le premier.", media: [host, friend] },
          { title: "Défi du jour", caption: "Sept questions par jour et une série à garder.", media: [daily] },
          { title: "Qui suis-je?", caption: "Cinq indices, une réponse. Devinez tôt, gagnez plus d’étoiles.", media: [whoAmI] },
        ],
      },
      {
        title: "Des raisons de revenir",
        layout: "return",
        scenes: [
          { title: "Montée de niveau", caption: "Réussissez un niveau pour débloquer le suivant.", media: [levelUp] },
          { title: "Ligue hebdomadaire", caption: "Terminez en tête et montez d’une ligue.", media: [league] },
        ],
      },
      {
        title: "Un système, tous les écrans",
        layout: "system",
        scenes: [
          { title: "Clair et sombre", caption: "Les deux thèmes suivent le réglage de l’appareil.", media: [theme] },
          { title: "Du téléphone à l’ordinateur", caption: "Sur grand écran, la barre du bas passe sur le côté.", media: [desktop] },
        ],
      },
    ],
    proof: {
      results: [
        { value: "100+", label: "joueurs bêta, tous par bouche-à-oreille" },
        { value: "3 000+", label: "questions dans 6 thèmes en ligne" },
        { value: "50", label: "niveaux par thème" },
        { value: "320px–4K", label: "un seul design system adaptatif" },
      ],
      facts: [
        { label: "J’ai conçu", value: "Le produit, chaque écran et le design system." },
        { label: "J’ai construit avec l’IA", value: "Le front-end, avec Claude Code." },
        { label: "Avec", value: "Patrick Aziken (backend et QA) et Gideon Idam (produit et marketing)." },
      ],
    },
  },
  headline: "Une soirée de jeux en famille, devenue un jeu multijoueur en direct pour plus de 100 joueurs.",
  status: "Bêta en ligne",
  liveUrl: "https://characterguess.com",
  liveLabel: "Voir le jeu en ligne",
  roles: ["Conçu de bout en bout", "Construit avec l’IA (Claude Code)", "Mis en production", "Équipe de trois"],
  summary: {
    problem:
      "Notre jeu préféré des soirées en famille, deviner des personnages à partir de citations, ne fonctionnait que dans la même pièce, avec quelqu’un prêt à écrire les indices.",
    did:
      "J’ai conçu le produit de bout en bout, puis construit le front-end avec Claude Code, en équipe avec nos responsables du backend et du produit, du prototype jusqu’à une application Web en ligne.",
    result:
      "Un jeu en ligne et installable, avec 6 thèmes, 50 niveaux chacun et plus de 100 joueurs bêta, qui s’est fait connaître uniquement par le bouche-à-oreille. 30 d’entre eux sont revenus jouer (2 décembre 2026).",
  },
  metrics: [
    { value: "100+", label: "joueurs bêta, tous par bouche-à-oreille" },
    { value: "3 000+", label: "questions dans 6 thèmes en ligne" },
    { value: "50", label: "niveaux par thème" },
    { value: "320px–4K", label: "un seul design system adaptatif" },
  ],
  hero: { clip: hero, phoneClip: heroPhone },
  clipsNote: "Enregistré dans le jeu, en anglais, avec des joueurs de démonstration.",
  meta: [
    { label: "Rôle", value: "Cofondateur · design produit et front-end (avec l’IA)" },
    { label: "Équipe", value: "Nous trois : design, ingénierie et produit" },
    { label: "Période", value: "août 2025 – aujourd’hui" },
    { label: "Livraison", value: "Travail commencé en août 2025 · en ligne les 10 et 11 juillet 2026" },
    { label: "Plateforme", value: "Application Web installable (PWA) : mobile, tablette, ordinateur" },
  ],

  origin: {
    takeaway: "Tout a commencé autour de notre table, et c’est toujours le test que chaque fonctionnalité doit réussir.",
    body: [
      "Lors de nos soirées de jeux en famille, ma femme écrivait des citations et des indices sur des personnages, et nous devinions à tour de rôle qui les avait prononcés. Ça marchait à tous les coups. Enfants, adultes, cousins compétitifs : tout le monde se prenait au jeu, parce qu’un bon indice vous donne l’impression d’être malin à l’instant où ça fait tilt.",
      "Le problème, c’est que ça ne fonctionnait que dans cette pièce, et seulement si quelqu’un se chargeait d’écrire les indices. Je voulais capturer cette sensation dans quelque chose que n’importe qui pourrait ouvrir sur un téléphone, jouer en deux minutes et partager avec ses proches.",
    ],
  },

  flows: {
    takeaway: "Six moments qui en font un jeu, tel qu’on y joue aujourd’hui.",
    items: [
      {
        title: "Choisir un thème, jouer une partie",
        what: "On choisit l’un des six thèmes sur l’accueil et dix questions arrivent aussitôt sur un paquet de cartes. Sans compte.",
        why: "Les gens voulaient jouer dès qu’on leur partageait un lien : la première partie précède donc toute inscription.",
        media: [round],
      },
      {
        title: "Défi du jour",
        what: "Sept questions, choisies selon la date, qui se terminent par des étoiles, un score et une série.",
        why: "Une courte partie qui change chaque jour donne une raison de revenir, et une série à protéger.",
        media: [daily],
      },
      {
        title: "Qui suis-je?",
        what: "Les indices sur un personnage arrivent un par un, au rythme d’un chrono. On n’a droit qu’à une réponse.",
        why: "On retrouve le moment « oh, je sais! » des soirées de jeux, et deviner tôt rapporte plus d’étoiles.",
        media: [whoAmI],
      },
      {
        title: "Multijoueur",
        what: "Un joueur crée un salon et partage le code. Les autres le rejoignent sur leur propre téléphone, et chacun cherche à nommer en premier le personnage derrière la citation.",
        why: "C’est la soirée de jeux d’origine, sans avoir besoin d’être dans la même pièce ni de quelqu’un pour écrire les indices.",
        media: [host, friend],
      },
      {
        title: "Montée de niveau",
        what: "Un niveau réussi ouvre le suivant sur la carte, avec son propre nom de rang.",
        why: "La progression se lit comme un chemin, pas comme une liste : on voit ce qu’on a fait et ce qui vient.",
        media: [levelUp],
      },
      {
        title: "Ligue hebdomadaire",
        what: "Les joueurs s’affrontent dans de petits classements hebdomadaires. À la fin de la semaine, les premiers montent d’une ligue.",
        why: "Un classement mondial unique ne motive que les meilleurs. De petites ligues offrent à chacun une course qu’il peut gagner.",
        media: [league],
      },
    ],
  },

  context: {
    takeaway: "Le défi : qu’un jeu d’apprentissage ait l’air d’un jeu de société, pour les 10 à 70 ans, sur n’importe quel appareil.",
    body: [
      "La plupart des jeux de connaissances tombent dans l’un de deux pièges : éducatifs mais ennuyeux, ou amusants mais superficiels. Nous voulions la curiosité qu’éveille un bon indice, la compétition d’un classement, et des contenus qui comptent vraiment pour les gens, en commençant par la Bible et le football.",
      "Notre public est inhabituellement large : familles, groupes de jeunes d’Église, fans de football, salles de classe. La plupart jouent sur téléphone avec des données mobiles : le jeu devait donc être rapide, léger et fonctionner sans passer par une boutique d’applications.",
    ],
    constraints: [
      "Seulement trois personnes, sans testeur dédié ni budget marketing",
      "De jeunes joueurs : consentement parental et sécurité dès le premier jour",
      "Doit tolérer une connexion instable sur des téléphones d’entrée de gamme et être superbe sur ordinateur",
      "Le contenu doit pouvoir s’étendre à de nouvelles catégories sans refonte",
    ],
  },

  team: {
    takeaway: "Trois personnes, des responsabilités claires. J’étais responsable de l’expérience de bout en bout et j’ai construit le front-end avec l’IA.",
    members: [
      {
        name: "Chukwuemeka Iheonye",
        role: "Cofondateur · designer de produits et développeur assisté par l’IA",
        owned: "Direction produit et UX, design system, chaque écran et chaque parcours, développement front-end avec Claude Code, accessibilité.",
        me: true,
      },
      {
        name: "Patrick Aziken",
        role: "Backend, DevOps et QA",
        owned: "API et base de données, chaîne de déploiement (dev → bêta → production), surveillance, tests de bout en bout.",
      },
      {
        name: "Gideon Idam",
        role: "Chef de produit et marketing",
        owned: "Feuille de route et priorités, programme bêta, croissance de la communauté et retours des joueurs.",
      },
    ],
  },

  insights: {
    takeaway: "Ce que les soirées de jeux et la première bêta nous ont appris est devenu nos règles de design.",
    items: [
      {
        title: "La première partie doit avoir lieu avant toute inscription",
        body: "Les gens voulaient jouer dès qu’on leur partageait un lien. Demander un compte d’abord rompait le charme : les invités peuvent donc jouer tout de suite.",
      },
      {
        title: "Les indices valent mieux que les questions",
        body: "Révéler les indices un par un recréait le moment « oh, je sais! » des soirées de jeux. Les réponses rapides rapportent plus de points, ce qui récompense la connaissance sans pénaliser les lecteurs plus lents.",
      },
      {
        title: "Tout le monde ne peut pas être premier",
        body: "Un classement mondial unique ne motive que les meilleurs. Des ligues hebdomadaires plus petites offrent à chacun une course qu’il peut vraiment gagner.",
      },
      {
        title: "La maîtrise se mesure par thème",
        body: "Un expert de la Bible est souvent un débutant en football. Traiter la progression comme un score unique rendait les nouvelles catégories inutiles pour les experts.",
      },
    ],
  },

  decisions: {
    takeaway: "Les décisions derrière les écrans. Chacune a sacrifié quelque chose, volontairement.",
    items: [
      {
        title: "Laisser les invités jouer d’abord, puis demander",
        context: "Les nouveaux joueurs arrivent souvent par un lien partagé dans une discussion de famille ou d’Église. Un mur d’inscription à ce moment-là tue le plaisir.",
        options: ["Exiger un compte dès le départ", "Jeu illimité pour les invités", "Jeu limité pour les invités, puis une raison de s’inscrire"],
        choice: "Au début, on proposait aux invités de s’inscrire après trois parties. Depuis août 2026, ils ont deux niveaux gratuits par thème, plus le multijoueur, et un compte gratuit ouvre le reste.",
        why: "Commencer ne coûte rien : on peut essayer le jeu d’abord. Le changement d’août visait les inscriptions : quand tout était ouvert, les invités se sentaient à l’aise et ne voyaient aucune raison de créer un compte.",
        tradeoff: "Plus de complexité : la progression d’un invité doit passer à un nouveau compte, et le défi du jour et Qui suis-je? en demandent désormais un.",
        illustration: { caption: "La fin du deuxième niveau gratuit mène au troisième.", clip: guest },
      },
      {
        title: "Rester un quiz, pas un jeu de dessin",
        context: "À mesure que le carnet de produit grossissait, nous étions tentés par des fonctionnalités de dessin et de soirée (croquis sur canevas, dessin en chaîne, mode projection).",
        options: ["Pivoter vers un jeu de dessin façon Pictionary", "Garder le choix multiple fondé sur les indices"],
        choice: "Garder le cœur indice-réponse et retirer toutes les propositions de dessin de la feuille de route.",
        why: "Les indices fonctionnent pour tous les âges, sur tous les téléphones, en quelques secondes, et le contenu s’adapte à n’importe quelle catégorie. Le dessin aurait doublé le produit.",
        tradeoff: "Nous avons renoncé à une part de chaos festif en échange d’une boucle de jeu plus nette et plus accessible.",
      },
      {
        title: "Geler les fonctionnalités de la V1 pour consolider les fondations",
        context: "Après 11 sprints, les retours des testeurs étaient clairs : les nouvelles fonctionnalités arrivaient plus vite que les anciennes ne devenaient solides.",
        choice: "Plus aucune nouvelle fonctionnalité dans la V1. Seulement des corrections de bogues, les retours des testeurs et des finitions. Tout le reste est passé au carnet de la V2.",
        why: "La confiance, c’est le produit. Un jeu qui vous fait perdre votre série une fois n’aura pas de seconde chance.",
        tradeoff: "Certaines fonctionnalités attendues ont patienté des mois, une conversation difficile avec nos joueurs les plus engagés.",
      },
      {
        title: "Des design tokens plutôt que des couleurs codées en dur",
        context: "La première refonte utilisait des superpositions blanches codées en dur, ce qui rendait impossible un vrai mode clair.",
        choice: "Un système de tokens sémantiques (surface en verre, bordure, séparateur, texte d’emphase haute, moyenne et faible) qui se résout selon le thème.",
        why: "Les composants ne se soucient plus du thème. Le mode clair est passé d’une réécriture à un simple changement de tokens.",
        tradeoff: "Une migration ponctuelle sur tous les écrans, mais chaque composant depuis se construit plus vite.",
        illustration: { caption: "Les mêmes écrans, selon le réglage de l’appareil.", clip: theme },
      },
      {
        title: "Une progression distincte pour chaque thème",
        context: "Avec un score d’XP unique, une Légende de la Bible commencerait aussi le football en Légende, ce qui vide une nouvelle catégorie de son sens.",
        choice: "Des XP séparés par catégorie, avec des noms de rang assortis au thème (de Seeker à Legend pour la Bible, de Rookie à Legend pour le football).",
        why: "Chaque nouvelle catégorie devient un nouveau parcours, et c’est exactement ce qui pousse à explorer.",
        illustration: { caption: "Changer de thème change toute la carte : rangs, étoiles et niveaux débloqués.", clip: topics },
      },
      {
        title: "Générer le son en code, pas en fichiers audio",
        context: "La bibliothèque audio ajoutait 180 Ko et une douzaine de téléchargements, pénible sur les téléphones d’entrée de gamme qu’utilisent beaucoup de nos joueurs.",
        choice: "Les 12 effets sonores sont synthétisés dans le navigateur avec la Web Audio API.",
        why: "Aucune requête réseau, une lecture instantanée et une application plus légère. Le son ne se lance jamais tout seul, et les joueurs le règlent dans les paramètres.",
        tradeoff: "Les sons synthétisés sont plus simples qu’un son produit : nous les avons réglés pour qu’ils soient ludiques plutôt que réalistes.",
      },
    ],
  },

  evolution: {
    takeaway: "La V1 n’est pas arrivée terminée. Voici ce qui a changé en cours de route, et pourquoi.",
    items: [
      { date: "août 2025", title: "Un prototype en quelques jours", body: "Une première version jouable générée avec un constructeur d’applications IA, pour tester la boucle de jeu lors de nos soirées avant d’investir dans le design." },
      { date: "mars 2026", title: "Ouvrir la porte", body: "Jeu en invité avec une invitation à s’inscrire après trois parties, plus le consentement parental pour les jeunes joueurs." },
      { date: "avr. 2026", title: "Rendre le jeu équitable", body: "Les scores, les pièces et le multijoueur sont passés à une logique vérifiée par le serveur pour empêcher la triche, tout en laissant les invités rejoindre des salons. Des plafonds quotidiens de pièces ont mis fin à l’accumulation abusive." },
      { date: "avr. 2026", title: "Geler et stabiliser", body: "Gel des fonctionnalités de la V1 au sprint 11; le format quiz conservé; le carnet de produit transféré à la V2." },
      { date: "mai 2026", title: "Maîtriser la plateforme", body: "Passage d’un backend hébergé à notre propre API et base de données, pour que la plateforme puisse évoluer sans limites imposées par un fournisseur." },
      { date: "mai 2026", title: "Des mises en production fiables", body: "Des environnements distincts de développement, de bêta et de production, la surveillance des erreurs, et un parcours de réinitialisation du mot de passe plus clair." },
      { date: "juin 2026", title: "La refonte", body: "Un langage visuel en cartes de verre, des thèmes clair et sombre, le football, des ligues hebdomadaires, des notifications et une application qui se met à jour toute seule." },
      { date: "juil. 2026", title: "La version 1.0 en ligne", body: "La première version étiquetée a été mise en production les 10 et 11 juillet." },
      { date: "août 2026", title: "Six thèmes, nouvelles règles", body: "Ajout des thèmes Crypto, Musique, Littérature et Physique, de deux niveaux gratuits par thème pour les invités, des vies et de ligues en petits groupes hebdomadaires." },
      { date: "oct. 2026", title: "Un jeu qui ressemble à un jeu", body: "Les niveaux sont passés à un paquet de cartes, l’accueil s’ouvre sur une partie ouverte à tous, et les ligues ont gagné un écran du vainqueur." },
    ],
  },

  mobile: {
    takeaway: "Conçu pour le pouce : la navigation et les réponses sont à portée d’une seule main.",
    intro:
      "La plupart des joueurs sont sur téléphone, souvent d’une main, sur un canapé ou en groupe. La navigation se trouve dans une barre en bas, les réponses sont des cibles pleine largeur, et les retours sont instantanés et lisibles à bout de bras. Les captures d’écran sont en anglais.",
    shots: [
      { src: screen("map-mobile-dark"), alt: "La carte des niveaux Bible avec une série de quatre jours, le défi du jour, Qui suis-je? et des niveaux étoilés", caption: "Votre parcours : un chemin, pas une liste." },
      { src: screen("question-mobile-dark"), alt: "Une question sur une carte avec un compte à rebours, un multiplicateur de vitesse et quatre réponses", caption: "La question, le chrono et quatre grandes cibles." },
      { src: screen("answer-mobile-light"), alt: "Une bonne réponse en mode clair, en vert, avec le passage biblique d’où elle vient", caption: "Un retour instantané, avec la source." },
      { src: screen("league-mobile-dark"), alt: "Le tableau de la ligue Argent avec la zone de promotion et les jours restants", caption: "Une course hebdomadaire qu’on peut gagner." },
      { src: screen("lobby-mobile-dark"), alt: "Salon multijoueur pour lancer une partie ou rejoindre avec un code", caption: "Le multijoueur en deux touches." },
      { src: screen("achievements-mobile-dark"), alt: "Les succès, huit sur dix débloqués", caption: "Des objectifs pour chaque style de jeu." },
      { src: screen("settings-mobile-dark"), alt: "Les réglages du son, des animations, des messages, des explications et du mode clair ou sombre", caption: "Son, animations et thème : à vous de choisir." },
    ],
  },

  web: {
    takeaway: "Sur les grands écrans, la navigation passe dans une barre latérale et le jeu reste centré.",
    intro:
      "Sous 1024 px, une barre en bas garde la navigation à portée de pouce. Au-delà, une barre latérale fixe prend le relais. La carte de question ne s’étire jamais sur un écran large : elle reste dans une colonne lisible, pour que vos yeux n’aient pas à voyager.",
    illustration: { caption: "Une même mise en page, du téléphone à l’ordinateur.", clip: desktop },
    shots: [
      { src: screen("map-desktop-dark"), alt: "Carte des niveaux sur ordinateur avec navigation latérale en mode sombre", caption: "Navigation latérale à partir de 1024 px." },
      { src: screen("question-desktop-dark"), alt: "Carte de question sur ordinateur dans une colonne centrée", caption: "Mode concentration : une seule colonne lisible." },
      { src: screen("map-desktop-light"), alt: "Carte des niveaux sur ordinateur en mode clair", caption: "Le même écran en mode clair, piloté par les tokens." },
    ],
  },

  designSystem: {
    takeaway: "Un seul système de tokens alimente les deux thèmes et chaque écran, du téléphone à l’ordinateur.",
    colors: [
      { name: "Violet", value: "#7C3AED", usage: "Actions principales, progression" },
      { name: "Magenta", value: "#D946EF", usage: "Partenaire de dégradé pour les mises en valeur" },
      { name: "Or", value: "#F59E0B", usage: "Récompenses, pièces, succès" },
      { name: "Nuit", value: "#0C0821", usage: "Fond du thème sombre" },
      { name: "Lavande", value: "#F5F2FF", usage: "Fond du thème clair" },
      { name: "Succès", value: "#10B981", usage: "Bonnes réponses" },
      { name: "Erreur", value: "#EF4444", usage: "Mauvaises réponses, actions destructrices" },
    ],
    type: {
      family: "Fredoka et Nunito",
      specimen: "fredoka",
      notes: "Fredoka pour les titres et les chiffres, Nunito pour tout ce qui se lit. Chaleureux en grand, lisible en petit.",
    },
    tokens: characterGuess.designSystem?.tokens?.map((token) => ({
      name: token.name,
      light: token.light.replace(/^ink (\d+)%$/, "encre $1\u00a0%"),
      dark: token.dark.replace(/^white (\d+)%$/, "blanc $1\u00a0%"),
    })),
    components: [
      { name: "Carte de question", states: ["Distribuée", "Ouverte", "Répondue", "Écartée"] },
      { name: "Option de réponse", states: ["Par défaut", "Appuyée", "Correcte", "Incorrecte", "Désactivée"] },
      { name: "Tuile de niveau", states: ["En cours", "Débloquée", "Terminée (1 à 3 étoiles)", "Verrouillée"] },
      { name: "Barre de temps", states: ["Calme", "Urgente", "Écoulée"] },
      { name: "Navigation", states: ["Barre du bas (mobile)", "Barre latérale (ordinateur)", "Tiroir Plus"] },
      { name: "Récompenses", states: ["Anneau de pièces", "Notification de succès", "Niveau débloqué", "Badge de ligue"] },
    ],
    motion:
      "Vingt animations nommées partagent une même courbe de décélération, dont l’arrivée de la question, la réaction à la réponse, les points, la révélation du personnage et le glissement des indices. La carte suivante arrive pendant que la précédente s’écarte. Quand un appareil demande moins d’animations, elles se réduisent à presque rien.",
    motionIllustration: { caption: "Bonne réponse, carte suivante, mauvaise réponse.", clip: feedback },
  },

  accessibility: {
    takeaway: "Visé : les WCAG 2.2 AA. Puis un audit honnête pour cette étude de cas.",
    done: [
      { title: "Des cibles qu’on peut vraiment toucher", body: "Les commandes mesurent au moins 44×44 px, et les boutons de réponse au moins 48 px de haut." },
      { title: "Lisible dans les deux thèmes", body: "Le texte trop pâle relevé par un audit précédent est corrigé : le texte secondaire atteint maintenant au moins 4,9:1." },
      { title: "Clavier", body: "Des contours de focus visibles, un lien d’évitement sur les écrans principaux et un ordre de tabulation logique." },
      { title: "Lecteurs d’écran", body: "Des boutons libellés et des annonces en direct pour les scores, les pièces et les étapes. Les erreurs de formulaire sont annoncées." },
      { title: "Animations et son", body: "La réduction des mouvements raccourcit les animations et coupe les confettis en solo. Le son ne se lance jamais tout seul et peut être désactivé." },
    ],
    gaps: [
      { title: "Repères de l’écran de question", body: "L’écran de jeu n’a ni repère principal, ni titre de page, ni lien d’évitement : au clavier ou avec un lecteur d’écran, impossible d’aller directement à la question. La correction : le même repère, le même titre et le même lien que sur les autres écrans." },
      { title: "Focus du sélecteur de thème", body: "Le sélecteur de thème ne prend pas le focus clavier et ne se ferme pas avec Échap. La correction : en faire une vraie fenêtre de dialogue." },
      { title: "Commandes imbriquées sur la carte", body: "Les cartes Défi du jour et Qui suis-je? placent un bouton dans un bouton, et la page a deux repères principaux. La correction : une seule commande par carte et un seul repère." },
      { title: "Confettis en multijoueur", body: "Les confettis de fin de partie multijoueur s’affichent même pour les personnes qui demandent moins d’animations. La correction : la même vérification qu’en solo." },
    ],
  },

  build: {
    takeaway: "L’IA écrit le code vite. Mon travail, c’est de décider ce qui est juste, et de le prouver.",
    intro:
      "Character Guess a commencé comme un prototype généré par l’IA dans Lovable, puis est passé à Claude Code une fois que nous savions que le jeu valait la peine d’être bien construit. Je conçois dans le navigateur, je donne mes consignes à Claude en langage courant, et je traite tout ce qu’il écrit comme une demande de fusion venant d’un junior rapide et sûr de lui : utile, et assez souvent dans l’erreur pour que rien ne parte en production sans vérification.",
    notes: {
      stack: "React, Vite et TypeScript, avec Tailwind et Framer Motion, installable comme application web. Patrick a construit le backend avec Hono et Postgres.",
      built: "Le front-end : chaque écran, du paquet de cartes aux salles multijoueurs et aux ligues, le design system avec ses deux thèmes, et les sons, générés en code.",
      hard:
        "Les joueurs pouvaient voir 5 vies alors qu’il leur en restait 1, parce qu’un horodatage n’était jamais mis à jour après une mauvaise réponse. Je l’ai reproduit avec une base de données locale, j’ai fait du serveur la seule source des vies, et j’ai demandé à l’IA de ne jamais les calculer à l’écran.",
    },
    stats: [
      { value: "1 041", label: "commits dans la version en ligne (nov. 2026)" },
      { value: "686", label: "de ma main" },
      { value: "586", label: "coécrits avec Claude" },
      { value: "56", label: "fichiers de tests unitaires, plus des tests E2E Playwright" },
    ],
    steps: [
      { title: "Prototyper pour apprendre", body: "Un prototype généré par l’IA nous a permis de tester la boucle de jeu lors de vraies soirées en quelques jours, avant de concevoir quoi que ce soit de soigné." },
      { title: "Rédiger les consignes comme un designer", body: "Chaque requête porte le problème de l’utilisateur, l’écran et l’état concernés, la contrainte qui compte (navigation mobile, mode sombre, chiffres gérés par le serveur) et la façon dont nous saurons que ça marche. Les consignes de correction partent du signalement du joueur, pas de mon hypothèse sur la cause." },
      { title: "Des composants issus du système", body: "Les nouvelles interfaces sont construites à partir des design tokens et des composants existants, jamais avec des couleurs ponctuelles. Un skill de projet indique à Claude les pièges avant qu’il écrive une ligne : le z-index de la barre du bas, la hauteur des panneaux sur les petits téléphones, et ne jamais calculer les pièces ou les vies côté client." },
      { title: "Reproduire, puis corriger", body: "Claude doit reproduire un bogue avant de le corriger, retrouver son origine dans l’historique git et expliquer la cause dans le commit. La plupart des commits de correction se lisent comme un court rapport d’incident." },
      { title: "Vérifier dans le navigateur", body: "Une vérification de types réussie ne suffit pas. Les changements sont vérifiés en direct dans le navigateur, sur les vrais parcours, avant d’être considérés comme terminés." },
      { title: "Relire et publier", body: "Patrick relit les changements backend et d’infrastructure. Chaque envoi sur la branche de développement lance la vérification des types, le lint, la vérification des traductions, les tests unitaires et les parcours Playwright avant le déploiement. Les versions passent ensuite à la bêta, puis à la production." },
    ],
    setup: [
      {
        title: "Une mémoire partagée",
        items: [
          "Une banque de mémoire de contexte, de décisions, de modèles et de journaux de session que chaque session d’IA lit en premier",
          "Une règle : la banque de mémoire est mise à jour avant qu’une tâche soit considérée comme terminée",
          "Un journal des décisions qui consigne le pourquoi, pas seulement le quoi, pour que l’IA ne défasse pas des choix délibérés",
        ],
      },
      {
        title: "Des garde-fous dans le code",
        items: [
          "TypeScript strict côté front-end et backend, vérifié en intégration continue",
          "Des tests unitaires pour la logique de jeu et les affirmations de contenu, Playwright pour les vrais parcours utilisateurs",
          "Une vérification qui échoue s’il manque du texte en espagnol ou en français (le sélecteur de langue est désactivé pour l’instant)",
        ],
      },
      {
        title: "Des mises en production sûres",
        items: [
          "Des environnements distincts de développement, de bêta et de production, chacun avec sa base de données",
          "Des migrations idempotentes et vérifiées par somme de contrôle, qui échouent vite avant un déploiement",
          "Le suivi des erreurs avec Sentry, et une version GitHub publiée seulement après vérification de la production",
        ],
      },
    ],
    mistakes: [
      {
        title: "Elle annonçait des catégories qui n’existent pas",
        wrong: "Les textes de la page d’accueil et les métadonnées de recherche écrits par l’IA promettaient Histoire, Géographie et Sciences. Aucune n’était jouable, et Sciences n’existait même pas.",
        caught: "J’ai vérifié chaque chiffre et chaque catégorie annoncés sur la page par rapport aux données de l’API en direct, ligne par ligne.",
        guardrail: "Un test fait désormais échouer l’intégration continue si la description pour les moteurs de recherche nomme une catégorie qui n’est pas en ligne. C’est l’extrait ci-dessous.",
      },
      {
        title: "Une correction de « sécurité des types » a cassé la passation d’hôte",
        wrong: "Claude a ajouté une conversion en uuid à un appel de base de données dont le paramètre est du texte. Chaque tentative de reprendre l’animation d’un salon multijoueur échouait.",
        caught: "En testant localement une nouvelle étape de connexion, j’ai obtenu une erreur 422 inattendue. L’historique git montrait que la version précédente était correcte : la correction l’a rétablie.",
      },
      {
        title: "Les vies affichaient une recharge complète qui n’avait jamais eu lieu",
        wrong: "Le nouveau système de cœurs ne mettait jamais à jour son horodatage de régénération : après une mauvaise réponse, les joueurs pouvaient voir 5 vies alors qu’il leur en restait 1.",
        caught: "Reproduit sur une base Postgres locale : passer de 5 vies à 1 affichait toujours 5.",
        guardrail: "Les vies sont désormais gérées par le serveur, et le skill de projet interdit à l’IA de les calculer côté client.",
      },
      {
        title: "Du code qui passait la vérification des types mais plantait",
        wrong: "Une propriété oubliée dans une déstructuration faisait planter la démo de la page d’accueil, et un lien de partage défini dans une fonction de rappel faisait planter les salons multijoueurs. Les deux passaient le compilateur.",
        caught: "En parcourant les vrais parcours dans le navigateur, et c’est pour cela que la vérification dans le navigateur est une étape, pas un bonus.",
      },
      {
        title: "Des restes du prototype en production",
        wrong: "Le favicon en forme de cœur de Lovable était toujours livré, et son plugin de développement embarquait une ancienne version de Tailwind qui cassait la compilation après une mise à jour.",
        caught: "Un aperçu de lien WhatsApp affichait le logo de quelqu’un d’autre, et le serveur de développement échouait avec des erreurs PostCSS.",
        guardrail: "Les icônes ont été remplacées par les vrais éléments de la marque, et le plugin supprimé.",
      },
      {
        title: "La mémoire de l’IA était périmée",
        wrong: "La banque de mémoire avait 33 jours et plus de 60 commits de retard sur le code : les nouvelles sessions travaillaient à partir d’une image obsolète du produit.",
        caught: "En comparant la documentation à l’historique git, j’ai trouvé plus de 60 commits dont la banque de mémoire ignorait tout.",
        guardrail: "Mettre à jour la banque de mémoire fait désormais partie de la définition de « terminé ».",
      },
    ],
    snippet: characterGuess.build?.snippet && {
      ...characterGuess.build.snippet,
      caption:
        "Écrit après avoir repéré des textes marketing générés par l’IA qui promettaient des catégories que nous n’avions pas construites. Si quiconque, humain ou IA, remet une catégorie non publiée dans la description pour les moteurs de recherche, l’intégration continue échoue avant la mise en ligne.",
    },
  },

  outcomes: {
    takeaway: "Un vrai produit, utilisé par de vraies personnes, construit par une équipe de trois.",
    items: [
      "En ligne sur characterguess.com avec plus de 100 joueurs bêta, venus uniquement par le bouche-à-oreille",
      "6 thèmes en ligne, 450 personnages, plus de 3 000 questions et 50 niveaux par thème",
      "Installable comme une application sur téléphone, avec des mises à jour automatiques",
      "Une chaîne de mise en production fiable, avec des environnements distincts de développement, de bêta et de production",
      "Des retours toujours positifs de la part de familles, de groupes d’Église et de fans de football",
    ],
  },

  testimonials: [],

  reflection: {
    takeaway: "Ce que je me dirais le premier jour, et la suite.",
    learned: [
      "Livrer moins, plus tôt. Le gel des fonctionnalités a amélioré le produit plus que n’importe quelle fonctionnalité ajoutée.",
      "Commencer par les tokens. Le passage au mode clair n’aurait rien coûté si les tokens sémantiques avaient existé dès le premier écran.",
      "L’IA rend la construction rapide; ce sont les décisions qui la rendent bonne. Le journal des décisions écrit a compté autant que le code.",
      "Auditer son propre travail. Les problèmes de contraste signalés dans la première version de cette étude sont corrigés; une nouvelle vérification en a trouvé quatre autres.",
    ],
    next: {
      title: "La V2 arrive",
      body: "Nous reconstruisons Character Guess comme une plateforme : une nouvelle application joueur, un tableau de bord d’administration du contenu, un site vitrine et une API dédiée, prêts pour le multijoueur en temps réel à grande échelle, un mode classe et beaucoup plus de catégories.",
    },
  },
};
