import type { Question, Topic } from "./questions";

/** French translations of the same questions, with the same ids. The live game asks them in English. */
export const questionsFr: Record<Topic, Question[]> = {
  football: [
    { id: "fq282", question: "Quel pays a remporté la toute première Coupe du monde de la FIFA, en 1930?", options: ["Uruguay", "Argentine", "Brésil", "Italie"], answer: "Uruguay" },
    { id: "fq164", question: "Comment appelle-t-on le fait de faire passer le ballon entre les jambes d’un adversaire?", options: ["Petit pont", "Rabona", "Panenka", "Piqué"], answer: "Petit pont" },
    { id: "fq156", question: "Quel club espagnol est célèbre pour la devise « Plus qu’un club »?", options: ["Real Madrid", "FC Barcelone", "Valence", "Real Betis"], answer: "FC Barcelone" },
    { id: "fq141", question: "À quelle distance du but se trouve le point de penalty?", options: ["5,5 m", "11 m", "16,5 m", "22 m"], answer: "11 m" },
    { id: "fq153", question: "Quel club anglais joue en rouge et porte le surnom de « Diables rouges »?", options: ["Liverpool", "Chelsea", "Manchester United", "Arsenal"], answer: "Manchester United" },
  ],
  music: [
    { id: "mq013", question: "De quel pays vient le reggae, connu pour son rythme détendu à contretemps?", options: ["Jamaïque", "Nigéria", "Brésil", "Cuba"], answer: "Jamaïque" },
    { id: "mq002", question: "Combien de touches compte habituellement un piano de taille standard?", options: ["76", "88", "52", "100"], answer: "88" },
    { id: "mq088", question: "Quel groupe suédois a gagné l’Eurovision 1974 avec « Waterloo »?", options: ["ABBA", "Roxette", "Ace of Base", "A-ha"], answer: "ABBA" },
    { id: "mq065", question: "Quel « roi du rock and roll » habitait le manoir de Graceland?", options: ["Elvis Presley", "Chuck Berry", "Buddy Holly", "Little Richard"], answer: "Elvis Presley" },
    { id: "mq058", question: "Quel groupe avait pour chanteur Freddie Mercury, auteur de « Bohemian Rhapsody »?", options: ["Queen", "The Who", "Pink Floyd", "Aerosmith"], answer: "Queen" },
  ],
  bible: [
    { id: "q347", question: "Quel métier Jésus exerçait-il avant de commencer son ministère public?", options: ["Pêcheur", "Berger", "Charpentier", "Potier"], answer: "Charpentier", source: "Marc 6:3" },
    { id: "q350", question: "Qu’est-ce qu’Ésaü, affamé, a vendu à Jacob contre un plat de ragoût?", options: ["Son droit d’aînesse", "Son troupeau", "Sa tente", "Sa part des terres"], answer: "Son droit d’aînesse", source: "Genèse 25:29-34" },
    { id: "q361", question: "Qui a oint Saül d’huile et l’a désigné premier roi d’Israël?", options: ["Samuel", "Éli", "Nathan", "Gad"], answer: "Samuel", source: "1 Samuel 10:1" },
    { id: "q352", question: "Quel vêtement Jacob a-t-il offert à Joseph, rendant ses frères jaloux?", options: ["Une tunique multicolore", "Une couronne d’or", "Une ceinture ornée", "Un anneau d’argent"], answer: "Une tunique multicolore", source: "Genèse 37:3-4" },
    { id: "q344", question: "Comment commence le Notre Père, la prière enseignée par Jésus?", options: ["Notre Père aux cieux", "Dieu tout-puissant", "Maître de la création", "Saint d’Israël"], answer: "Notre Père aux cieux", source: "Matthieu 6:9" },
  ],
};
