import type { CaseStudy } from "@/lib/case-study";
import { phone, wide } from "../sojourn-orders-media";

// Version française de content/case-studies/sojourn-orders.ts (mêmes sources, mêmes exclusions, mêmes vérifications
// du 2 déc. 2026). L’application elle-même est en anglais : les enregistrements le montrent, et le texte le dit.
const img = (name: string) => `/images/work/sojourn-orders/${name}.jpg`;

const newOrder = phone("new-order", "Dave, sur un chantier, ouvre New order, touche une commande récente de ciment qui remplit l’article, le coût, la livraison, le chantier et le fournisseur, choisit Materials pour l’usage, puis l’envoie. La commande affiche son numéro de bon et qu’elle attend Sam ou Mark");
const offline = phone("offline", "Le formulaire rempli, le téléphone perd le réseau et indique que les nouvelles commandes partiront au retour du réseau. Dave l’envoie quand même : Saved on your phone. Le réseau revient, l’application dit que la commande est partie, et l’accueil la montre en attente");
const pairStaff = phone("pair-staff", "Le téléphone du personnel de chantier : Dave envoie une commande de bois de 285 £, qui attend Sam ou Mark, puis passe à Approved avec Go ahead and order it", "Chantier");
const pairApprover = phone("pair-approver", "Le téléphone de l’approbateur : la liste Approvals de Mark, où arrive la commande de bois de Dave. Mark la glisse vers la droite, elle est approuvée, et il en reste trois en attente", "Approbateur");
const deliveries = phone("deliveries", "Livraisons : une location de mini-pelle en retard et le ciment du jour. Dave touche Arrived sur le ciment et l’application demande le reçu quand ce sera possible");
const reports = phone("reports", "Les rapports de l’administrateur : les dépenses approuvées et les commandes du mois, puis de l’année, avec les dépenses par mois, l’état des commandes et les dépenses par chantier");
const theme = phone("theme", "L’accueil qui passe du thème clair au thème sombre, puis revient, selon le réglage du téléphone. Le mode sombre repose sur le bleu marine de Sojourn");
const approve = phone("approve", "La liste Approvals de Mark avec trois commandes en attente. Il glisse le tuyau de cuivre vers la droite : la carte devient verte avec Approve, disparaît, et Approved £186 for Priya propose Undo. Il en reste deux");
const reject = phone("reject", "Mark glisse la commande de peinture vers la gauche. Elle revient en place pendant qu’un panneau demande pourquoi, avec des raisons à choisir. Il choisit Get another quote et la refuse : la personne est avisée");
const form = phone("form", "Une commande remplie. Plus bas, Add if you like regroupe la priorité, une photo de la soumission et une note. Dave ajoute une note pour l’approbateur");
const route = phone("route", "Pendant que Dave tape un coût, New order dit ce qui va se passer : 40 £ est approuvé tout de suite, 420 £ va à Sam ou Mark, et 3 000 £ va à Sam, le seul dont la limite le couvre");
const lock = phone("lock", "Mark revient dans l’application après une absence. Elle demande son NIP à 4 chiffres, puis s’ouvre sur Approvals");
const desktop = wide("desktop", "Sur une fenêtre large, la barre du bas devient une colonne latérale. L’administrateur approuve le tuyau de cuivre avec son bouton, puis ouvre Deliveries, où il est attendu demain, et le compteur d’approbations passe à 2");

export const sojournOrdersFr: CaseStudy = {
  quickLook: {
    headline: "Fini les surprises sur la facture.",
    lede: "Des bons de commande demandés du chantier, approuvés d’un glissement.",
    role: "Projet client. Je l’ai conçue de bout en bout et construite avec Claude Code.",
    keyDecision: 2,
    playable: {
      game: "approve",
      note: "Une petite reconstitution de l’écran Approbations de l’application, avec des commandes fictives et des limites données en exemple. Rien n’est envoyé. L’application est en anglais.",
    },
    clipsNote: "Enregistré dans une copie de l’application, en anglais, avec des personnes, des chantiers et des commandes fictifs.",
    groups: [
      {
        title: "Plus rapide qu’acheter directement",
        layout: "ways",
        scenes: [
          { title: "Demander du chantier", caption: "Une commande récente remplit le formulaire. On dit à quoi elle sert, et on envoie.", media: [newOrder] },
          { title: "Pas de réseau", caption: "Enregistrée sur le téléphone, et envoyée toute seule au retour du réseau.", media: [offline] },
        ],
      },
      {
        title: "Décider en mouvement",
        layout: "ways",
        scenes: [
          {
            title: "Demander et approuver",
            caption: "Envoyée du chantier, glissée à droite en route, approuvée sur les deux téléphones.",
            media: [pairStaff, pairApprover],
          },
        ],
      },
      {
        title: "Suivre jusqu’à la facture",
        layout: "return",
        scenes: [
          { title: "Livraisons", caption: "Les retards d’abord. Un toucher à l’arrivée.", media: [deliveries] },
          { title: "Rapports", caption: "Les dépenses par mois et par chantier, pour le propriétaire.", media: [reports] },
        ],
      },
      {
        title: "Un seul système, sur chaque écran",
        layout: "system",
        scenes: [
          { title: "Clair et sombre", caption: "Le mode sombre repose sur le bleu marine de Sojourn et suit le téléphone.", media: [theme] },
          { title: "Du téléphone à l’ordinateur", caption: "Sur grand écran, la barre du bas devient une colonne latérale.", media: [desktop] },
        ],
      },
    ],
    proof: {
      results: [
        { value: "11", label: "personnes l’utilisent : 7 employés, 3 approbateurs, 1 administrateur (23 nov. 2026)" },
        { value: "3 580 £", label: "de commandes traitées, au 23 nov. 2026" },
        { value: "16 nov.", label: "2026 : en ligne pour tout le personnel de Sojourn" },
        { value: "1 toucher", label: "ou un glissement pour approuver" },
      ],
      facts: [
        { label: "J’ai conçu", value: "Le produit, chaque écran et le design system, à partir de la marque de Sojourn." },
        { label: "J’ai construit avec l’IA", value: "L’application, ses règles d’approbation dans la base de données et la mise en ligne, avec Claude Code." },
        { label: "Avec", value: "Le propriétaire de Sojourn, qui a fixé les règles et l’a façonnée par l’usage réel." },
      ],
    },
  },
  headline: "Fini les surprises sur la facture.",
  status: "En ligne",
  liveUrl: "https://orders.sojournapps.co.uk",
  liveLabel: "Voir Sojourn Orders",
  roles: ["Projet client", "Conçu de bout en bout", "Construit avec l’IA (Claude Code)", "Mis en production"],
  summary: {
    problem:
      "Chez Sojourn, une entreprise de construction britannique, le personnel achetait du matériel sans approbation, et le propriétaire l’apprenait à l’arrivée de la facture. Passer par l’approbation était plus lent qu’acheter directement.",
    did:
      "J’ai conçu et construit une application mobile pour les bons de commande : créer une commande en quelques réponses, l’approuver d’un toucher ou d’un glissement, et suivre ce qui arrive. Je l’ai construite avec Claude Code, du premier croquis à l’application en ligne.",
    result:
      "En ligne depuis le 16 novembre 2026, avec tout le personnel de Sojourn dessus : 7 employés, 3 approbateurs et 1 administrateur. Elle avait traité 3 580 £ de commandes au 23 novembre.",
  },
  metrics: [
    { value: "11", label: "personnes l’utilisent : 7 employés, 3 approbateurs et 1 administrateur (23 nov. 2026)" },
    { value: "3 580 £", label: "de commandes traitées, au 23 nov. 2026" },
    { value: "16 nov.", label: "2026 : en ligne pour tout le personnel de Sojourn" },
    { value: "1 toucher", label: "ou un glissement pour approuver, depuis la liste" },
  ],
  hero: { clip: desktop, phoneClip: approve },
  clipsNote: "Enregistré dans une copie de l’application, en anglais, avec des personnes, des chantiers et des commandes fictifs.",
  meta: [
    { label: "Client", value: "Sojourn Limited, une entreprise de construction britannique" },
    { label: "Rôle", value: "Designer de produits et développeur (avec l’IA)" },
    { label: "Équipe", value: "Moi, en lien direct avec le propriétaire" },
    { label: "Période", value: "Oct. 2026 – aujourd’hui; en ligne depuis le 16 nov. 2026" },
    { label: "Plateforme", value: "Application web installable (PWA) pour téléphone et ordinateur" },
  ],

  context: {
    takeaway: "Le personnel n’ignorait pas le processus. C’est le processus qui ignorait leur lieu de travail.",
    body: [
      "Les équipes de Sojourn travaillent sur des chantiers. Elles ont besoin de matériel le jour même, portent des gants, le soleil tombe sur l’écran et le réseau va et vient. Un long formulaire, ou un appel pour relancer un responsable, perd toujours face à un achat direct.",
      "Le propriétaire découvrait donc les dépenses à l’arrivée de la facture, sans savoir qui avait demandé, pourquoi, ni qui avait dit oui. Je me suis fixé un objectif simple : faire du chemin approuvé le chemin le plus facile. Si créer une commande n’est pas plus rapide qu’un texto, personne ne l’utilisera.",
    ],
    constraints: [
      "Le personnel de chantier ouvre rarement une application et ne retient pas les mots de passe",
      "Gants, plein soleil et 4G instable sur les chantiers",
      "Les approbateurs décident en mouvement, souvent entre deux appels ou au volant",
      "Les règles liées à l’argent devaient tenir même si quelqu’un contournait l’application",
    ],
  },

  flows: {
    takeaway: "Cinq moments, tels que l’application fonctionne aujourd’hui.",
    items: [
      {
        title: "Demander du chantier",
        what: "On touche une commande récente : l’article, le coût, la livraison, le chantier et le fournisseur se remplissent. On dit à quoi elle sert, et on envoie. La commande reçoit son numéro de bon et indique qui elle attend.",
        why: "La plupart des commandes répètent celles de la semaine dernière. Tout retaper était ce que le personnel détestait le plus.",
        media: [newOrder],
      },
      {
        title: "Demander et approuver",
        what: "La commande arrive sur le téléphone de l’approbateur, qui est sorti. Un glissement à droite l’approuve, et la personne qui l’a demandée la voit passer à « approuvée », avec la prochaine étape.",
        why: "Le chemin approuvé doit être plus rapide qu’acheter directement, des deux côtés.",
        media: [pairStaff, pairApprover],
      },
      {
        title: "Livraisons",
        what: "Les commandes approuvées encore à recevoir ou à récupérer, les retards d’abord. Un toucher en marque une comme arrivée, et l’application demande le reçu quand il y a du temps.",
        why: "La trace ne s’arrête pas à l’approbation : le propriétaire doit savoir ce qui est arrivé, et ce que ça a coûté.",
        media: [deliveries],
      },
      {
        title: "Rapports",
        what: "Les dépenses approuvées et les commandes sur n’importe quelle période, puis les dépenses par mois, l’état des commandes et les dépenses par chantier.",
        why: "Le propriétaire voulait une trace, pas une course. Des résumés hebdomadaires et mensuels arrivent aussi par courriel.",
        media: [reports],
      },
      {
        title: "Clair et sombre",
        what: "Chaque écran suit le réglage clair ou sombre du téléphone. Le mode sombre repose sur le bleu marine de Sojourn.",
        why: "Plein soleil sur le chantier, cabine sombre à 6 h : l’application s’accorde au téléphone.",
        media: [theme],
      },
    ],
  },

  team: {
    takeaway: "Un petit projet, un seul designer-développeur, façonné chaque semaine par la personne qui paie les factures.",
    members: [
      {
        name: "Chukwuemeka Iheonye",
        role: "Designer de produits et développeur",
        owned:
          "Définir les besoins avec le propriétaire, le design system, chaque écran et parcours, le développement avec Claude Code, les tests, la sécurité et la mise en ligne.",
        me: true,
      },
      {
        name: "Le propriétaire de Sojourn",
        role: "Client et administrateur",
        owned: "Les règles et limites d’approbation, les retours d’usage réel, et le dernier mot sur des choix comme le verrouillage et la connexion.",
      },
    ],
  },

  insights: {
    takeaway: "Quatre types de personnes utilisent l’application, et chacune avait un besoin différent.",
    items: [
      {
        title: "Le personnel de chantier veut retourner au travail",
        body: "Il redoute les formulaires et les reproches. Le moyen le plus rapide de le convaincre, c’est de demander moins : quoi, combien environ, livraison ou cueillette, et pour quand.",
      },
      {
        title: "Le personnel de bureau recommande les mêmes choses",
        body: "Retaper la commande de la semaine dernière est ce qu’il déteste le plus. « Commander à nouveau » remplit l’article, le coût, le chantier et le fournisseur d’un seul toucher.",
      },
      {
        title: "Les approbateurs décident en quelques secondes, mais ont besoin de contexte",
        body: "Ils sont occupés et souvent au volant. La carte doit dire qui, quoi, combien, pour quel chantier et pour quand, pour décider sans rien ouvrir.",
      },
      {
        title: "Le propriétaire veut une trace, pas une course",
        body: "Les dépenses par chantier et par personne, qui a approuvé quoi, et un résumé hebdomadaire par courriel, sans ouvrir l’application.",
      },
    ],
  },

  decisions: {
    takeaway: "Chaque décision passait le même test : est-ce plus rapide qu’un texto?",
    items: [
      {
        title: "Quatre questions, puis « Ajouter si vous voulez »",
        context:
          "Le premier écran Nouvelle commande affichait huit champs une fois « Plus de détails » ouvert. Le propriétaire l’a trouvé brouillon et intimidant.",
        options: ["Un long formulaire", "Un assistant en plusieurs étapes", "Quatre réponses obligatoires, le reste rangé"],
        choice:
          "Ce dont vous avez besoin, le coût approximatif, livraison ou cueillette, et pour quand. Le reste se trouve dans une liste « Ajouter si vous voulez »; chaque ligne montre sa valeur et ouvre un panneau. Avant la mise en ligne, le propriétaire a aussi rendu obligatoire « À quoi ça sert? », et Sojourn exige le chantier et le fournisseur, deux interrupteurs dans les Réglages, pour que chaque commande puisse être suivie.",
        why: "Quatre réponses gardaient le formulaire facile à apprendre. Les trois autres donnent au propriétaire une trace par chantier, par fournisseur et par type de dépense. Photographier la soumission est souvent plus rapide que taper les détails, alors c’est dans la liste.",
        tradeoff: "Sept réponses, c’est plus que quatre : « Commander à nouveau » en remplit la plupart d’un seul toucher à partir d’une commande récente, et le compte chez un fournisseur n’est demandé qu’une fois, pour tout le monde.",
        illustration: {
          caption: "« Ajouter si vous voulez » regroupe la priorité, une photo de la soumission et une note, chacune dans son panneau.",
          clip: form,
        },
      },
      {
        title: "Des règles d’approbation selon le montant, pas une chaîne fixe",
        context: "Les petites commandes ne devraient attendre personne, et les grosses ne devraient pas dépendre d’une seule personne.",
        options: ["N’importe quel approbateur", "Une séquence fixe d’approbateurs", "Des règles selon le montant"],
        choice:
          "Sous un certain seuil, les commandes sont approuvées immédiatement. Au-dessus, tout approbateur dont la limite couvre le montant peut approuver, et les plus grosses commandes demandent deux approbations. Les commandes d’un administrateur attendent dans ses propres approbations, et lui seul peut en décider. L’administrateur peut modifier les montants dans les Réglages.",
        why: "La plupart des commandes sont petites et courantes, donc la plupart n’attendent jamais. Les règles vivent dans la base de données : elles tiennent même si quelqu’un contourne l’application.",
        tradeoff: "Plus de règles à expliquer, donc Nouvelle commande dit ce qui va se passer pendant qu’on tape le coût, et chaque commande indique qui elle attend, par exemple « En attente de Sam ou Mark ».",
        illustration: {
          caption: "Selon le coût, Nouvelle commande dit qui va l’approuver, ou qu’elle est approuvée tout de suite.",
          clip: route,
        },
      },
      {
        title: "Connexion par code texto, puis un NIP seulement là où l’argent circule",
        context: "Le personnel de chantier consulte rarement ses courriels et déteste les mots de passe. Mais le téléphone d’un approbateur peut approuver des dépenses.",
        choice:
          "Le personnel se connecte une fois avec un code reçu par texto. Les approbateurs et administrateurs choisissent aussi un NIP à 4 chiffres, avec Face ID ou l’empreinte en option, et l’application se verrouille après 30 minutes d’absence. Le personnel de chantier peut activer le verrou, sans jamais y être obligé.",
        why: "Le verrou protège contre un téléphone prêté sans ralentir les personnes qui ne font que créer des commandes. Le propriétaire a choisi cette option plutôt que de tout verrouiller, à chaque ouverture.",
        tradeoff: "Deux étapes de connexion pour les approbateurs, donc l’écran du NIP offre toujours un retour clair.",
        illustration: { caption: "Retour après une absence : le NIP de l’approbateur, puis directement les approbations.", clip: lock },
      },
      {
        title: "Glisser à droite pour approuver, à gauche pour refuser",
        context: "Les approbateurs décident entre deux appels. Viser un bouton sur un téléphone en mouvement est lent.",
        choice:
          "On glisse une carte vers la droite pour approuver. Le propriétaire a ensuite demandé de glisser vers la gauche pour refuser, par symétrie. Les cartes suivent le doigt et montrent quand le relâcher déclenchera l’action, et les boutons Approuver et Refuser restent sur chaque carte pour qui ne glisse pas.",
        why: "C’est le geste le plus rapide sur un téléphone, et les boutons gardent l’ensemble accessible.",
        tradeoff: "Il s’agit d’argent, alors le mouvement reste sobre plutôt que ludique. Un refus ne peut pas être annulé, alors glisser à gauche demande d’abord pourquoi, tandis qu’une approbation peut être annulée pendant quelques secondes.",
        illustration: { caption: "Un glissement à gauche : la carte revient en place pendant qu’un panneau demande pourquoi, avec des raisons à choisir.", clip: reject },
      },
      {
        title: "Pas de réseau, c’est normal, pas une erreur",
        context: "Sur un chantier, la connexion tombe en plein milieu d’une commande.",
        choice:
          "Les brouillons s’enregistrent sur le téléphone pendant la saisie. Une commande envoyée sans réseau affiche « Enregistrée sur votre téléphone », et part toute seule quand la connexion revient.",
        why: "Rien de ce qui est saisi sur le chantier n’est perdu, donc personne n’abandonne pour acheter directement.",
        tradeoff: "L’application a dû cesser de se recharger seule après les mises à jour, car un rechargement effaçait la saisie. Elle attend maintenant un toucher sur « Mise à jour prête ».",
        illustration: { caption: "Pas de réseau : enregistrée sur le téléphone, puis envoyée toute seule au retour du réseau.", clip: offline },
      },
      {
        title: "Les alertes sur le téléphone d’abord, le courriel en renfort",
        context: "Au départ, chaque commande envoyait un courriel à chaque approbateur, puis à la personne qui l’avait demandée à chaque étape. C’était bruyant, et ça aurait vite dépassé l’allocation gratuite du service de courriel.",
        choice:
          "Une alerte va au téléphone. Elle n’est envoyée par courriel que si le téléphone ne peut pas la recevoir : notifications désactivées, aucun téléphone configuré ou échec de l’envoi. Un courriel à 7 h dit ce qui attend chaque personne ce jour-là, et seulement s’il y a quelque chose. Un administrateur peut couper l’un ou l’autre canal pour tout le monde.",
        why: "Les personnes qui agissent sur les alertes ont leur téléphone sur elles. Le courriel reste le filet de sécurité, pour que rien ne se perde.",
        tradeoff: "Quelqu’un qui coupe les notifications reçoit plus de courriels, alors chacun garde ses propres interrupteurs dans Plus.",
      },
    ],
  },

  evolution: {
    takeaway: "Construite en quelques semaines, puis remodelée par les retours du propriétaire une fois entre ses mains.",
    items: [
      {
        date: "Oct. 2026",
        title: "Brief, marque et moteur d’approbation",
        body: "Le brief produit, un design system tiré du site web et du logo de Sojourn, et les règles d’approbation écrites comme fonctions de base de données.",
      },
      {
        date: "Oct. 2026",
        title: "Tous les écrans, les alertes et le verrou",
        body: "Connexion, Accueil, Nouvelle commande, Approbations, Livraisons et Administration. Puis les notifications push, les courriels et un résumé à 7 h, les conseils de démarrage et le verrou par NIP.",
      },
      {
        date: "Oct. 2026",
        title: "Les retours du propriétaire",
        body: "Nouvelle commande est passée à quatre questions. Les cartes ont été repensées pour que chaque type d’information ait son propre style, les glissements ont été ajoutés, et chaque écran a été vérifié selon les lignes directrices d’Apple pour l’iPhone.",
      },
      {
        date: "Oct. 2026",
        title: "Sécurité et rapidité",
        body: "Une revue de sécurité de bout en bout, et une refonte pour que le téléphone réponde d’abord et le réseau ensuite.",
      },
      {
        date: "4–6 nov. 2026",
        title: "Prête pour de vraies personnes",
        body: "Une dernière vérification de sécurité avant toute utilisation, des résumés hebdomadaires et mensuels par courriel pour le propriétaire, et un passage à Cloudflare à orders.sojournapps.co.uk.",
      },
      {
        date: "11–15 nov. 2026",
        title: "Suivre chaque commande",
        body: "Chaque commande dit maintenant à quoi elle sert, le fournisseur peut être rendu obligatoire comme le chantier, et le compte chez un fournisseur n’est demandé qu’une fois, pour tout le monde. Les alertes vont d’abord au téléphone, le numéro de bon est en haut de chaque commande, et les administrateurs peuvent annuler la dernière étape d’une commande.",
      },
      {
        date: "16 nov. 2026",
        title: "En ligne",
        body: "En ligne à orders.sojournapps.co.uk. Tout le personnel de Sojourn l’utilise maintenant.",
      },
    ],
  },

  mobile: {
    takeaway: "Pensée pour un seul pouce, des gants et le plein soleil.",
    intro:
      "Une action principale par écran, à portée de pouce. Chaque commande indique la prochaine étape. Les écrans ci-dessous utilisent des données de démonstration : les personnes, chantiers, fournisseurs et montants sont fictifs. L’application est en anglais.",
    shots: [
      { src: img("signin"), alt: "Connexion : votre numéro de mobile et un bouton pour recevoir un code par texto. Pas de mot de passe", caption: "Connexion avec un code par texto. Pas de mot de passe." },
      { src: img("tips"), alt: "Panneau de conseils de démarrage : commander en moins de 30 secondes, avec un aperçu du formulaire", caption: "Trois conseils courts à la première connexion." },
      { src: img("home"), alt: "Accueil : vos commandes, avec leur statut, la prochaine étape et un bouton Nouvelle commande", caption: "L’accueil commence par ce qui se passe ensuite." },
      { src: img("new-empty"), alt: "Nouvelle commande : ce dont vous avez besoin, à quoi ça sert et le coût, avec des commandes récentes à recommander", caption: "Les commandes récentes à un toucher." },
      { src: img("new-suggest"), alt: "Nouvelle commande qui suggère du bois pendant la saisie : un article que l’équipe commande, et des formats d’une liste de matériaux", caption: "Des suggestions tirées des commandes de l’équipe et d’une liste de matériaux." },
      { src: img("order"), alt: "Une commande approuvée : son numéro de bon avec un bouton Copier, Approuvée, et des boutons pour livrée et passée", caption: "Le numéro de bon à donner au fournisseur, puis la prochaine étape." },
      { src: img("approvals-dark"), alt: "Approbations en mode sombre, sur le bleu marine de Sojourn", caption: "Le mode sombre, construit sur le bleu marine de Sojourn." },
      { src: img("people"), alt: "Les personnes, pour l’administrateur, regroupées en administrateurs, approbateurs et personnel, avec ce que chacun peut approuver", caption: "Les personnes et leurs limites, pour l’administrateur." },
    ],
  },

  designSystem: {
    takeaway: "Neuf couleurs tirées du site de Sojourn, et une règle : l’ambre veut dire « on y va ».",
    colors: [
      { name: "Ambre", value: "#FFB923", usage: "Une action principale par écran, avec du texte marine" },
      { name: "Marine", value: "#021828", usage: "Structure : actions secondaires, puces, mode sombre" },
      { name: "Encre", value: "#212529", usage: "Texte" },
      { name: "Gris", value: "#636363", usage: "Texte secondaire (6:1 sur blanc)" },
      { name: "Vert", value: "#166534", usage: "Approuvé seulement" },
      { name: "Rouge", value: "#B91C1C", usage: "Refusé seulement" },
    ],
    type: {
      family: "Plus Jakarta Sans",
      notes: "Une seule famille, choisie plutôt que Manrope (trop fine en extérieur) et Geist (trop technique). La police est fournie avec l’application au lieu d’être chargée depuis Google.",
    },
    components: [
      { name: "Carte de commande", states: ["En attente", "Info demandée", "Approuvée", "En retard"] },
      { name: "Carte d’approbation", states: ["Au repos", "Glissement", "Va approuver", "Va refuser"] },
      { name: "Panneau", states: ["Sélecteur", "Calendrier", "Recherche"] },
      { name: "Bouton", states: ["Principal", "Secondaire", "Appuyé", "Désactivé"] },
    ],
    motion:
      "Sobre, pas mignon. Le mouvement explique ce qui a changé et ne décore jamais. Il respecte le réglage « réduire les animations » du téléphone.",
  },

  accessibility: {
    takeaway: "Être utilisable dehors et d’une seule main était le point de départ, pas un bonus.",
    done: [
      { title: "De grandes cibles", body: "Les boutons et les lignes de liste mesurent au moins 48 px de haut, y compris les petits boutons, et le bouton principal 56 px. Les jours du calendrier mesurent 44 px." },
      { title: "Le statut ne repose jamais sur la couleur", body: "Chaque statut a une icône et un mot, et le vert et le rouge ne servent qu’à « approuvé » et « refusé »." },
      { title: "Vérifiée à chaque changement", body: "Des vérifications automatiques WCAG 2.1 AA tournent sur chaque écran, en mode clair et sombre, sans aucune violation tolérée." },
      { title: "Animations réduites", body: "Les glissements et les panneaux respectent le réglage « réduire les animations » du téléphone." },
      { title: "Des mots simples", body: "Pas de jargon comme « réquisition » ou « ligne de commande ». Les boutons nomment le résultat : « Approuver 420 £ », « Envoyer pour approbation »." },
    ],
    gaps: [
      {
        title: "Les interrupteurs",
        body: "Les interrupteurs des notifications, du verrou et des règles de l’administrateur mesurent 52 × 32 px sur un téléphone (mesuré le 2 déc. 2026). C’est conforme au niveau AA des WCAG, mais pas à la règle de 48 px de l’application. Correction : faire de toute la ligne la zone tactile, d’au moins 48 px de haut.",
      },
    ],
  },

  build: {
    takeaway: "Je l’ai conçue et construite avec Claude Code, avec des garde-fous pour garder un code fiable.",
    intro:
      "C’est l’exemple le plus clair de ma façon de travailler aujourd’hui : les décisions de design écrites d’abord, puis construites et testées avec l’IA, puis vérifiées sur de vrais téléphones.",
    notes: {
      stack: "Next.js et React en TypeScript, avec Tailwind, sur Supabase (Postgres) et Cloudflare. Une application web installable, pour téléphone et ordinateur.",
      built: "Toute l’application : chaque écran, les règles d’approbation dans la base de données, les alertes sur le téléphone avec le courriel en renfort, les rapports du propriétaire, et une mise en service qui ne demande aucun terminal.",
      hard:
        "Pas de réseau sur le chantier. Les brouillons s’enregistrent sur le téléphone pendant la saisie, et une commande envoyée hors ligne attend sur le téléphone, puis part toute seule quand le réseau revient. Les téléphones sont partagés sur le chantier, alors une commande en attente n’est envoyée que par la personne qui l’a créée, et chacune porte son propre identifiant pour qu’un nouvel essai ne crée jamais de doublon.",
    },
    stats: [
      { value: "206", label: "commits jusqu’à la mise en ligne, au 15 nov. 2026" },
      { value: "108", label: "décisions consignées, chacune avec sa raison" },
    ],
    steps: [
      {
        title: "Écrire le produit d’abord",
        body: "Un brief produit, un design system et un journal des décisions, pour que chaque choix ait une raison à laquelle l’IA et moi pouvons nous référer.",
      },
      {
        title: "Mettre les règles dans la base de données",
        body: "Les limites d’approbation et ce que chacun peut voir sont appliqués par des fonctions Postgres et la sécurité au niveau des lignes, jamais seulement par les écrans.",
      },
      {
        title: "Tester comme un téléphone de chantier",
        body: "Les parcours sont testés au format téléphone, en mode clair et sombre, avec des vérifications d’accessibilité, en plus de tests pour les règles de la base de données.",
      },
      {
        title: "Mettre en ligne sans terminal",
        body: "Le propriétaire n’est pas technique, donc l’installation tient en un script collé dans une page web, avec des clés générées dans le navigateur.",
      },
    ],
  },

  outcomes: {
    takeaway: "En ligne, et prête à grandir avec l’entreprise.",
    items: [
      "En ligne à orders.sojournapps.co.uk depuis le 16 novembre 2026, utilisée par tout le personnel de Sojourn : 7 employés, 3 approbateurs et 1 administrateur",
      "3 580 £ de commandes traitées au 23 novembre 2026",
      "Une application installable, qui se place sur l’écran d’accueil comme n’importe quelle autre",
      "Des commandes créées en quelques réponses, la plupart remplies par « Commander à nouveau », avec des brouillons qui survivent à l’absence de réseau",
      "Des règles d’approbation selon le montant que le propriétaire peut changer sans moi",
      "Des alertes sur le téléphone d’abord, un courriel seulement quand elles ne passent pas, et un résumé à 7 h de ce qui attend",
      "Des résumés hebdomadaires et mensuels par courriel pour le propriétaire",
      "Une revue de sécurité de bout en bout avant l’arrivée de vraies personnes",
    ],
  },

  reflection: {
    takeaway: "Les meilleurs retours venaient de la personne qui paie les factures.",
    learned: [
      "« Est-ce plus rapide qu’un texto? » s’est révélé un meilleur test de design que n’importe quelle liste de contrôle.",
      "Les retours d’usage réel ont changé plus de choses que mes propres revues : le formulaire en quatre questions et le glissement pour refuser venaient tous deux du propriétaire.",
      "Écrire les décisions a rendu le développement avec l’IA plus sûr, car chaque changement avait une raison à vérifier.",
    ],
    next: {
      title: "Lire les factures à votre place",
      body: "La prochaine idée : lire automatiquement les photos de factures et les comparer à la commande approuvée, pour que le propriétaire voie tout écart d’un coup d’œil.",
    },
  },
};
