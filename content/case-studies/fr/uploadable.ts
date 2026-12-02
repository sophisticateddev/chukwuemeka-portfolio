import type { CaseStudy } from "@/lib/case-study";
import { phone, wide } from "../uploadable-media";

// Version française de content/case-studies/uploadable.ts (mêmes sources, mêmes vérifications du 1er déc. 2026).
// L’application elle-même est en anglais : les enregistrements le montrent, et le texte le dit.
const img = (name: string) => `/images/work/uploadable/${name}.jpg`;

const fits = phone("fits", "On choisit Canada IRCC, ce qui règle la limite à 4 Mo, on ajoute deux relevés, on vérifie les mois, on crée le PDF et on voit qu’il respecte la limite avec 3,25 Mo et les vérifications pour IRCC");
const months = phone("months", "Ajout de quatre relevés aux noms différents, classés par mois, avec avril signalé comme manquant, puis ajout d’avril : tous les mois de février à juin y sont");
const fix = phone("fix", "Ajout d’un relevé verrouillé par un mot de passe, saisie du mot de passe, puis obtention d’un PDF sans mot de passe qui respecte la limite");
const client = phone("adviser-client", "Le téléphone d’un client : il ouvre le lien de son conseiller, ajoute un relevé et un passeport, coche qu’il sait de qui vient le lien, puis envoie les fichiers verrouillés", "Client");
const inbox = phone("adviser-inbox", "Le téléphone du conseiller : une boîte de réception vide, puis l’arrivée des fichiers du client, et le message qui s’ouvre avec la liste de ce qui a été envoyé et de ce qui manque", "Conseiller");
const theme = phone("theme", "Le même écran des documents qui passe du thème clair au thème sombre, puis revient, selon le réglage de l’appareil");
const hero = wide("hero", "L’application sur une fenêtre large : on choisit Canada IRCC, on ajoute deux relevés, on vérifie les mois, on crée le PDF et on voit qu’il respecte la limite de 4 Mo");
const heroPhone = phone("hero-phone", "Sur téléphone : on ouvre Combine bank statements depuis l’accueil, on choisit deux relevés et on obtient un seul PDF qui respecte la limite de 4 Mo");
const compare = phone("compare", "Saisie d’une limite de 0,5 Mo et choix d’un relevé, qui ressort en noir et blanc et le dit, puis ouverture et comparaison de la première page avant et après");
const split = phone("split", "Saisie d’une limite de 0,1 Mo, trop petite même en noir et blanc, proposition de diviser le fichier en parties, puis deux parties qui respectent chacune la limite");
const desktop = wide("desktop", "L’écran des documents sur une fenêtre large : les relevés dans une colonne, les pages de l’un d’eux à droite, et une page retirée, ce qui fait passer le compte de 12 à 11 pages");

export const uploadableFr: CaseStudy = {
  quickLook: {
    headline: "Sous la limite. Sur votre appareil.",
    lede: "Vos fichiers ne le quittent que si vous choisissez de les envoyer, verrouillés, à votre conseiller.",
    role: "Mon propre produit. Je l’ai conçu de bout en bout et construit avec Claude Code.",
    keyDecision: 3,
    playable: { game: "fit", note: "Résultats réels de compression d’Uploadable sur un relevé fictif, mesurés dans Chrome. Rien n’est téléversé ici. L’application est en anglais." },
    clipsNote: "Enregistré dans l’application, en anglais, avec des relevés fictifs d’une « Example Bank ».",
    groups: [
      {
        title: "Se faire accepter",
        layout: "ways",
        scenes: [
          { title: "Sous la limite", caption: "On choisit la destination, et la limite est réglée.", media: [fits] },
          { title: "Chaque mois, dans l’ordre", caption: "Des noms de fichiers en désordre, classés. Un mois manquant se voit avant que quelqu’un d’autre le remarque.", media: [months] },
          { title: "Corriger un PDF refusé", caption: "Un relevé verrouillé, déverrouillé sur votre appareil.", media: [fix] },
        ],
      },
      {
        title: "À vous de choisir d’envoyer",
        layout: "ways",
        scenes: [
          {
            title: "Envoyer à mon conseiller",
            caption: "Facultatif. Les fichiers sont verrouillés sur le téléphone du client : seule la clé du conseiller les ouvre.",
            media: [client, inbox],
          },
        ],
      },
      {
        title: "Un système, tous les écrans",
        layout: "system",
        scenes: [
          { title: "Clair et sombre", caption: "Les deux suivent le réglage de l’appareil.", media: [theme] },
          { title: "Du téléphone à l’ordinateur", caption: "Sur une fenêtre large, les documents se répartissent en deux volets.", media: [desktop] },
        ],
      },
    ],
    proof: {
      results: [
        { value: "2 200+", label: "visiteurs, du 24 oct. au 23 nov. 2026" },
        { value: "9", label: "outils, de la combinaison de relevés à la correction d’un PDF" },
        { value: "7", label: "destinations avec leur limite intégrée" },
        { value: "< 1 jour", label: "du premier commit de l’application à la mise en ligne" },
      ],
      facts: [
        { label: "J’ai conçu", value: "Le produit, chaque écran et le design system." },
        { label: "J’ai construit avec l’IA", value: "L’application et son moteur PDF, avec Claude Code." },
        { label: "Avec", value: "Personne d’autre : c’est mon propre produit." },
      ],
    },
  },
  headline: "Sous la limite. Sur votre appareil.",
  status: "En ligne",
  liveUrl: "https://uploadablepdf.com",
  roles: ["Mon propre produit", "Conçu de bout en bout", "Construit avec l’IA (Claude Code)", "Mis en production"],
  summary: {
    problem:
      "Les portails de demandes officielles limitent la taille des fichiers. Pour téléverser mes documents, je devais combiner des fichiers, retirer des pages et passer sous une limite que je choisissais, et aucun outil ne faisait les trois.",
    did:
      "J’ai conçu et construit Uploadable avec Claude Code : combiner, alléger, corriger et compresser relevés et documents pour un portail précis, entièrement sur l’appareil de la personne.",
    result:
      "En ligne moins d’une journée après le premier commit de l’application, avec plus de 2 200 visiteurs entre le 24 octobre et le 23 novembre 2026. Les fichiers restent sur l’appareil, sauf si un client choisit de les envoyer, verrouillés, à son conseiller.",
  },
  metrics: [
    { value: "2 200+", label: "visiteurs, du 24 oct. au 23 nov. 2026" },
    { value: "< 1 jour", label: "du premier commit de l’application au site en ligne" },
    { value: "9", label: "outils, de la combinaison de relevés à la correction d’un PDF" },
    { value: "7", label: "destinations avec leur limite de téléversement intégrée" },
  ],
  hero: { clip: hero, phoneClip: heroPhone },
  clipsNote: "Enregistré dans l’application, en anglais, avec des relevés fictifs d’une « Example Bank ».",
  meta: [
    { label: "Rôle", value: "Fondateur · design et front-end (avec l’IA)" },
    { label: "Équipe", value: "Moi seul" },
    { label: "Période", value: "D’abord un classeur de relevés bancaires, puis l’application : premier commit le 26 oct. 2026, en ligne le lendemain matin" },
    { label: "Plateforme", value: "Web, sur téléphone et ordinateur, rien à installer" },
  ],

  origin: {
    takeaway: "Tout a commencé devant une page de téléversement qui refusait mes documents.",
    body: [
      "Je devais téléverser des documents pour une demande officielle, et le site imposait une limite de taille. Je devais réunir des fichiers, retirer des pages et obtenir un résultat assez léger pour une limite que je choisissais moi-même. Je n’ai trouvé aucun outil qui faisait les trois.",
      "J’utilisais iLovePDF. C’est une excellente plateforme, mais pas pour cet usage : elle compressait au maximum, sans possibilité de fixer une limite. J’ai donc d’abord construit un classeur de relevés bancaires pour moi, puis je l’ai transformé en Uploadable, pour toutes les personnes bloquées devant la même page. Tout se fait sur votre propre appareil, donc vos relevés bancaires et vos documents ne sont jamais envoyés à personne, pas même à moi, sauf si vous choisissez de les envoyer, verrouillés, à votre conseiller.",
    ],
  },

  flows: {
    takeaway: "Six moments, tels que l’application fonctionne aujourd’hui.",
    items: [
      {
        title: "Sous la limite",
        what: "On choisit la destination des documents, on les ajoute et on crée le PDF. La limite est réglée pour vous, et le résultat dit s’il la respecte.",
        why: "Personne ne devrait avoir à chercher une limite, ni à se demander si un fichier va passer.",
        media: [fits],
      },
      {
        title: "Chaque mois, dans l’ordre",
        what: "Les relevés aux noms différents sont classés par mois. Un mois manquant apparaît sur la grille des mois, et l’ajouter comble le trou.",
        why: "Un mois manquant peut faire échouer une demande : il doit se voir avant que l’agent le remarque.",
        media: [months],
      },
      {
        title: "Corriger un PDF refusé",
        what: "On ajoute un relevé verrouillé par un mot de passe et on le tape une fois. On obtient une copie sans mot de passe qui respecte toujours la limite. L’application précise que la signature numérique de la banque n’est pas conservée.",
        why: "Les portails refusent les mots de passe, et le message d’erreur dit rarement pourquoi. Le mot de passe sert sur l’appareil et n’est jamais conservé.",
        media: [fix],
      },
      {
        title: "Quand ça ne passe pas, diviser",
        what: "Si la limite demandée est trop petite même en noir et blanc, l’application propose de diviser le fichier en parties qui respectent chacune la limite.",
        why: "Une personne devra lire les pages. Diviser garde chaque page lisible, là où compresser davantage les rendrait floues.",
        media: [split],
      },
      {
        title: "Envoyer à mon conseiller",
        what: "Le conseiller crée une fois un lien et une boîte de réception. Le client ouvre le lien, ajoute ses fichiers, coche qu’il sait de qui il vient et envoie. Les fichiers sont verrouillés sur le téléphone du client, et le conseiller les ouvre depuis sa propre boîte de réception.",
        why: "Le conseiller reçoit des documents complets et prêts à téléverser. La seule fois où un fichier quitte l’appareil, il ne peut pas être lu en chemin : seule la clé du conseiller l’ouvre.",
        media: [client, inbox],
      },
      {
        title: "Clair et sombre",
        what: "Les mêmes écrans suivent le réglage clair ou sombre de l’appareil.",
        why: "Il le suit par défaut, de sorte que l’application s’accorde au téléphone sur lequel elle est ouverte.",
        media: [theme],
      },
    ],
  },

  context: {
    takeaway: "Le vrai besoin n’est pas « compresser un PDF ». C’est « faire accepter cette demande ».",
    body: [
      "Les portails d’immigration, de prêt hypothécaire et de location ont chacun leurs règles : une limite de taille par fichier, des types de fichiers acceptés, pas de mot de passe, pas de champs de formulaire, et parfois des règles sur les noms de fichiers. Les gens arrivent avec un an de relevés bancaires, une lettre de référence, des photos de leur passeport prises au téléphone, et une échéance.",
      "Les outils PDF généralistes ont tendance à traiter chacune de ces tâches séparément, et beaucoup envoient vos fichiers sur leurs serveurs pour le faire. Celui que j’utilisais compressait au maximum, sans que je puisse fixer une limite.",
    ],
    constraints: [
      "Les relevés bancaires et les passeports font partie des fichiers les plus privés",
      "Le résultat doit rester lisible pour la personne qui étudie la demande",
      "Beaucoup de gens font ça sur leur téléphone",
      "Ne jamais modifier un montant ou un mot sur un relevé",
    ],
  },

  insights: {
    takeaway: "Ce qui fait échouer un téléversement est rarement ce qu’un outil PDF corrige.",
    items: [
      {
        title: "La limite dépend de la destination",
        body: "4 Mo pour le compte sécurisé d’IRCC au Canada, 5 Mo pour ImmiAccount en Australie, 2 Mo pour le National Visa Center américain. Personne ne devrait avoir à chercher, ni à compresser plus que nécessaire.",
      },
      {
        title: "Un mois manquant peut faire échouer une demande",
        body: "Les relevés arrivent avec des noms comme « stmt-202212.pdf » ou « eStatement Sep 2022 ». Les remettre dans l’ordre des dates, et signaler un trou avant l’agent, compte autant que la taille du fichier.",
      },
      {
        title: "Les refus viennent souvent du fichier, pas de sa taille",
        body: "Les relevés bancaires arrivent souvent avec un mot de passe, et les formulaires avec des champs à remplir. Les portails refusent les deux, et le message d’erreur dit rarement pourquoi.",
      },
      {
        title: "Il faut pouvoir lui confier ses relevés",
        body: "Dire « nous ne gardons pas vos fichiers » ne suffit pas. La promesse doit pouvoir être vérifiée par chacun.",
      },
    ],
  },

  decisions: {
    takeaway: "Les décisions derrière le produit, chacune au service d’un téléversement accepté.",
    items: [
      {
        title: "Tout se passe sur votre appareil",
        context: "Les outils PDF populaires, y compris celui que j’utilisais, envoient vos fichiers sur leurs serveurs pour les traiter.",
        options: ["Traiter sur un serveur", "Traiter dans le navigateur"],
        choice:
          "Tout le moteur tourne dans le navigateur. Combiner, retirer des pages, corriger et compresser n’envoient jamais un document nulle part, rien de tiers ne se charge, et seules des préférences comme la dernière destination sont mémorisées.",
        why: "C’est la seule promesse vérifiable : une fois l’application ouverte, coupez le Wi‑Fi et les données mobiles, et l’ajout de fichiers comme l’enregistrement fonctionnent toujours.",
        tradeoff: "L’application ne suit personne. J’ai même désactivé le script d’analyse de Cloudflare, et les tests de production échouent s’il revient.",
      },
      {
        title: "Envoyer à un conseiller est un choix, verrouillé d’abord",
        context: "Le lien d’un conseiller disait déjà au client quoi rassembler. L’étape suivante était de lui permettre de l’envoyer, ce qui est la seule fois où un fichier quitte l’appareil.",
        choice:
          "C’est facultatif pour chaque lien, et le client coche qu’il sait qui l’a créé. Chaque fichier et sa description sont verrouillés sur son appareil avec une clé que seul le conseiller détient, grâce au chiffrement intégré au navigateur. Le serveur ne garde que les octets verrouillés et les supprime après 14 jours.",
        why: "L’exception reste aussi petite que possible : quelque chose que les gens voient et choisissent, pas un changement discret de la promesse.",
        tradeoff:
          "Il y a désormais un serveur. Si un conseiller perd sa clé, personne ne peut ouvrir les fichiers, pas même moi. Le nom du conseiller dans un lien n’est pas vérifié : le client est donc invité à n’envoyer qu’à quelqu’un qu’il connaît. C’est gratuit pour l’instant.",
      },
      {
        title: "Respecter la limite choisie, pas viser le plus petit fichier possible",
        context: "Compresser un relevé au maximum peut le rendre difficile à lire, ce qui va à l’encontre du but.",
        choice:
          "Les fichiers qui respectent déjà la limite restent tels quels. Sinon, les images sont d’abord réduites, puis les pages passent en noir et blanc net. Les pages ne sont pas reconstruites sous 200 ppp d’elles-mêmes : si ça ne passe toujours pas, l’application propose de diviser le fichier en parties, et ne rend les pages plus floues que si vous choisissez « Make it smaller ».",
        why: "Le but est le fichier le plus lisible qui respecte la limite, parce qu’une personne devra le lire.",
        tradeoff: "Le noir et blanc retire la couleur, alors l’écran de résultat le dit clairement et permet de comparer avec l’original avant d’enregistrer.",
        illustration: {
          caption: "Une limite de 0,5 Mo : le résultat dit qu’il est en noir et blanc, et « Compare » montre la page avant et après.",
          clip: compare,
        },
      },
      {
        title: "Choisir la destination, et les règles suivent",
        context: "Chaque portail a ses règles, et la plupart des gens ne les connaissent pas.",
        choice:
          "On choisit une destination, comme IRCC, un visa britannique ou un prêt hypothécaire, et la limite est réglée. Chaque fichier est vérifié selon les règles de cette destination : taille, type, mot de passe et champs de formulaire, et nom de fichier quand le portail le limite. Chaque règle renvoie à sa source.",
        why: "« Est-ce que ce sera accepté? » devient une liste de crochets.",
        tradeoff: "Les règles demandent des sources et de l’entretien. Quand aucune page officielle n’en donne une, la source est un guide de praticien, et c’est indiqué.",
      },
      {
        title: "Un verdict clair comme résultat",
        context: "Après la création du fichier, une seule question compte : est-ce que ça va passer?",
        choice:
          "L’écran de résultat commence par un grand verdict, « Respecte la limite de 4 Mo », à côté de la première page du fichier, puis les vérifications. C’est le seul moment appuyé d’une interface par ailleurs sobre.",
        why: "Tout le reste sert cette réponse.",
      },
      {
        title: "Ne jamais modifier le contenu d’un relevé",
        context: "Un outil capable de changer des montants pourrait servir à falsifier un document.",
        choice: "Uploadable peut ordonner des fichiers, retirer des pages entières et réduire la taille. Il ne peut jamais modifier un texte ou un montant.",
        why: "L’outil reste honnête, et c’est une promesse sur laquelle les gens et les agents peuvent compter.",
      },
    ],
  },

  evolution: {
    takeaway: "Du premier commit à un produit en ligne en moins d’une journée, puis façonné par de vrais téléphones et des revues.",
    items: [
      {
        date: "26 oct. 2026",
        title: "Plan, moteur, application et pages d’accueil",
        body: "À partir de mon classeur de relevés bancaires d’un seul fichier, j’ai écrit un plan et un journal des décisions et construit un design system, déplacé le moteur PDF dans un processus en arrière-plan avec des tests qui prouvent qu’il reproduit le classeur, puis construit l’application en trois étapes et des pages rapides pour chaque destination.",
      },
      {
        date: "27 oct. 2026",
        title: "En ligne à uploadablepdf.com",
        body: "En-têtes de sécurité et vérifications automatiques, puis le domaine en ligne le lendemain matin. Le même jour : le glisser-déposer pour réordonner, et un accueil qui commence par les outils.",
      },
      {
        date: "28 oct. 2026",
        title: "Corriger ce que de vrais iPhone ont révélé",
        body: "Les dossiers de photos échouaient sur certains iPhone. La cause : Safari chargeait le moteur deux fois.",
      },
      {
        date: "Fin oct. 2026",
        title: "D’autres outils",
        body: "Diviser un PDF, Surligner des lignes, Fusionner et compresser, et demander ce qu’est chaque fichier au lieu de supposer que tout PDF est un relevé bancaire.",
      },
      {
        date: "Nov. 2026",
        title: "Des rondes de revue",
        body: "Une meilleure mise en page sur téléphone et l’annulation, les sources officielles citées pour chaque limite, une compression plus fine, et un mot de passe retiré d’un relevé verrouillé sans transformer ses pages en images.",
      },
      {
        date: "24–25 nov. 2026",
        title: "Envoyer à mon conseiller",
        body: "Les liens de configuration sont devenus un outil de collecte de documents : le conseiller crée un lien et une boîte de réception, et un client peut envoyer ses fichiers, verrouillés sur son propre appareil. C’est facultatif et gratuit pour l’instant.",
      },
      {
        date: "25–26 nov. 2026",
        title: "Des pages pour les gens, et pour la recherche",
        body: "Une page pour les conseillers, des illustrations au trait épuré, et un guide propre à chaque page de destination, pour qu’aucune ne ressemble à une quasi-copie d’une autre.",
      },
    ],
  },

  web: {
    takeaway: "Une interface calme, à la manière d’Apple, où le seul moment appuyé est le verdict.",
    intro:
      "Les écrans ci-dessous utilisent des relevés de test générés, d’une « Example Bank » fictive, jamais les vrais documents de quelqu’un. L’outil est en anglais.",
    illustration: {
      caption: "Sur une fenêtre large, les documents se répartissent en deux volets : les relevés à gauche, les pages de l’un d’eux à droite.",
      clip: desktop,
    },
    shots: [
      { src: img("home-desktop"), alt: "Page d’accueil d’Uploadable : rendre vos documents assez légers pour les téléverser, avec neuf outils", caption: "L’accueil commence par les outils, chacun avec son résultat en mots simples." },
      { src: img("documents-dark"), alt: "Écran des documents d’Uploadable en mode sombre : neuf relevés classés par mois, avec mai 2024 signalé comme manquant", caption: "Les relevés classés par mois, avec une grille qui montre tout mois manquant." },
      { src: img("advisers-desktop"), alt: "La page pour les conseillers : arrêtez de relancer vos clients pour leurs documents, avec l’écran du client à côté du titre", caption: "Une page pour les conseillers, avec l’écran du client à côté du titre." },
    ],
  },

  mobile: {
    takeaway: "Beaucoup de gens font ça sur leur téléphone, alors chaque étape tient sur un écran.",
    shots: [
      { src: img("home-mobile"), alt: "Page d’accueil d’Uploadable sur téléphone, avec la liste des outils", caption: "Les outils d’abord, un écran chacun." },
      { src: img("app-start-mobile"), alt: "Choix de la destination : Canada IRCC, 4 Mo par fichier", caption: "On choisit la destination, et la limite est réglée." },
      { src: img("export-light"), alt: "Écran de résultat : respecte la limite de 4 Mo avec 3,25 Mo, avec les vérifications pour IRCC", caption: "Un verdict, puis les vérifications." },
      { src: img("ircc-mobile-dark"), alt: "La page Canada IRCC en mode sombre", caption: "Une page pour chaque destination, en mode clair et sombre." },
    ],
  },

  accessibility: {
    takeaway: "Clair pour tout le monde, sous pression, sur n’importe quel appareil.",
    done: [
      { title: "Des mots simples", body: "L’interface parle de « limite de téléversement » et de « relevés bancaires », jamais de termes techniques comme « rastériser »." },
      { title: "Des chiffres qui ne sautent pas", body: "Les tailles utilisent des chiffres à chasse fixe, pour qu’un nombre qui change ne déplace jamais la mise en page." },
      { title: "De grandes cibles", body: "Les boutons, les champs et les onglets des étapes principales mesurent au moins 44 × 44 px." },
      { title: "Réordonner sans souris", body: "Documents et pages se déplacent par glisser-déposer, par appui long sur écran tactile, ou avec Alt et une flèche." },
      { title: "Des pages d’accueil rapides", body: "Elles n’envoient aucun JavaScript à part le changement de thème, et sont vérifiées pour obtenir au moins 95 sur Lighthouse, sur téléphone et ordinateur." },
    ],
    gaps: [
      {
        title: "Deux petits boutons d’aide",
        body: "Sur la page de création de liens du conseiller, deux boutons « ? » mesurent 24 × 24 px sur téléphone (mesuré le 1er déc. 2026). Correctif : garder l’icône et agrandir la zone tactile à 44 × 44 px.",
      },
    ],
  },

  build: {
    takeaway: "Construit avec Claude Code, avec des tests qui tiennent l’IA à mon prototype et à la promesse de confidentialité.",
    intro: "J’ai travaillé par phases : planifier, construire, vérifier, réviser. Chaque phase devait passer ses vérifications avant la suivante.",
    notes: {
      stack: "Astro et React en TypeScript, avec pdf-lib et pdf.js dans un Web Worker, hébergé sur Cloudflare.",
      built: "Tout : les pages d’accueil, l’application en trois étapes, le moteur PDF, le design system, et les tests qui la tiennent à sa promesse de confidentialité.",
      hard:
        "Les photos et les fichiers combinés échouaient sur certains iPhone. Safari lançait en silence une deuxième copie vide du moteur PDF, et c’est elle qui répondait en premier; Chrome ne l’a jamais montré. Je l’ai reproduit dans WebKit, j’ai fait démarrer le moteur une seule fois, et j’ai ajouté une vérification au build pour que ça ne revienne pas.",
    },
    stats: [
      { value: "80", label: "commits le premier mois, jusqu’au 26 nov. 2026" },
      { value: "135", label: "décisions consignées, chacune avec sa raison" },
    ],
    steps: [
      { title: "Planifier chaque phase d’abord", body: "Un plan écrit avec des critères d’acceptation, approuvé avant tout code, et un journal des décisions avec une raison pour chaque choix." },
      { title: "Reproduire le comportement, puis le prouver", body: "Le moteur a été repris de mon propre classeur de relevés bancaires, puis comparé à celui-ci sur un ensemble de relevés générés, pour la taille comme pour la lisibilité." },
      {
        title: "Rendre la promesse de confidentialité testable",
        body: "La compilation échoue si une adresse tierce apparaît dans le site, et les tests en ligne échouent si un script d’analyse est injecté. Pour l’envoi à un conseiller, un test prouve que ce qui atteint le serveur ne contient ni texte, ni nom de fichier, ni en-tête PDF.",
      },
      { title: "Réviser avant de publier", body: "Chaque phase se terminait par une revue de code, chaque remarque étant corrigée ou consignée avec une raison." },
    ],
  },

  outcomes: {
    takeaway: "Un outil dont j’avais besoin, aujourd’hui visité par des milliers de personnes devant la même page.",
    items: [
      "En ligne à uploadablepdf.com, gratuit, sans compte et sans rien à installer",
      "Plus de 2 200 visiteurs du 24 octobre au 23 novembre 2026, selon les statistiques côté serveur de Cloudflare",
      "Neuf outils, de la combinaison de relevés à la correction d’un PDF refusé",
      "Limites et vérifications intégrées pour le Canada, l’Australie, le Royaume-Uni, les États-Unis, les visas Schengen, et les demandes de prêt hypothécaire ou de location",
      "Rien ne quitte l’appareil de la personne, sauf si elle choisit de l’envoyer, verrouillé, à son conseiller",
    ],
  },

  reflection: {
    takeaway: "Les meilleurs produits que j’ai construits partaient d’un problème que j’avais moi-même.",
    learned: [
      "Être le premier utilisateur a accéléré chaque décision : je savais exactement ce qu’on ressent devant un téléversement refusé.",
      "Une promesse de confidentialité ne vaut que si chacun peut la vérifier, et si des tests empêchent de la briser.",
      "Construire avec l’IA allait le plus vite quand mon propre prototype fonctionnel et des décisions écrites fixaient le niveau à atteindre.",
    ],
  },
};
