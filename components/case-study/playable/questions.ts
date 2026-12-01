// Real questions from Character Guess (production commit da1053b), word for word. The ids are the game's own.
// Each answer was checked. Left out: anything that can go out of date (records, title counts) or be disputed.

export type Topic = "football" | "music" | "bible";

export type Question = { id: string; question: string; options: string[]; answer: string; source?: string };

export const topics: Topic[] = ["football", "music", "bible"];

export const topicEmoji: Record<Topic, string> = { football: "⚽", music: "🎵", bible: "📖" };

export const questions: Record<Topic, Question[]> = {
  football: [
    {
      id: "fq282",
      question: "Which country won the first-ever FIFA World Cup in 1930?",
      options: ["Uruguay", "Argentina", "Brazil", "Italy"],
      answer: "Uruguay",
    },
    {
      id: "fq164",
      question: "What is it called when a player kicks the ball through an opponent's legs?",
      options: ["Nutmeg", "Rabona", "Panenka", "Chip"],
      answer: "Nutmeg",
    },
    {
      id: "fq156",
      question: "Which Spanish club is famously known by the motto \"More than a club\"?",
      options: ["Real Madrid", "FC Barcelona", "Valencia", "Real Betis"],
      answer: "FC Barcelona",
    },
    {
      id: "fq141",
      question: "How far from the goal is the penalty spot, where a penalty kick is taken?",
      options: ["6 yards", "12 yards", "18 yards", "24 yards"],
      answer: "12 yards",
    },
    {
      id: "fq153",
      question: "Which English club plays in red and is nicknamed \"The Red Devils\"?",
      options: ["Liverpool", "Chelsea", "Manchester United", "Arsenal"],
      answer: "Manchester United",
    },
  ],
  music: [
    {
      id: "mq013",
      question: "Reggae music, known for its relaxed offbeat rhythm, originated in which country?",
      options: ["Jamaica", "Nigeria", "Brazil", "Cuba"],
      answer: "Jamaica",
    },
    {
      id: "mq002",
      question: "What is the standard number of keys on a full-size piano?",
      options: ["76", "88", "52", "100"],
      answer: "88",
    },
    {
      id: "mq088",
      question: "Which Swedish pop group won Eurovision in 1974 with the song \"Waterloo\"?",
      options: ["ABBA", "Roxette", "Ace of Base", "A-ha"],
      answer: "ABBA",
    },
    {
      id: "mq065",
      question: "Which singer, known as the \"King of Rock and Roll,\" lived at a mansion called Graceland?",
      options: ["Elvis Presley", "Chuck Berry", "Buddy Holly", "Little Richard"],
      answer: "Elvis Presley",
    },
    {
      id: "mq058",
      question: "Which rock band's frontman, Freddie Mercury, wrote the operatic hit \"Bohemian Rhapsody\"?",
      options: ["Queen", "The Who", "Pink Floyd", "Aerosmith"],
      answer: "Queen",
    },
  ],
  bible: [
    {
      id: "q347",
      question: "What trade did Jesus work in before he began his public ministry?",
      options: ["Fisherman", "Shepherd", "Carpenter", "Potter"],
      answer: "Carpenter",
      source: "Mark 6:3",
    },
    {
      id: "q350",
      question: "What did Esau sell to his brother Jacob in exchange for a bowl of stew when he was famished?",
      options: ["His birthright", "His flock", "His tent", "His inheritance of land"],
      answer: "His birthright",
      source: "Genesis 25:29-34",
    },
    {
      id: "q361",
      question: "Who anointed Saul with oil and told him he would become Israel's first king?",
      options: ["Samuel", "Eli", "Nathan", "Gad"],
      answer: "Samuel",
      source: "1 Samuel 10:1",
    },
    {
      id: "q352",
      question: "What special garment did Jacob give his son Joseph that provoked his brothers' jealousy?",
      options: ["A coat of many colors", "A golden crown", "A jeweled belt", "A silver ring"],
      answer: "A coat of many colors",
      source: "Genesis 37:3-4",
    },
    {
      id: "q344",
      question: "How does the Lord's Prayer, which Jesus taught his followers, begin?",
      options: ["Our Father in heaven", "Almighty God above", "Lord of all creation", "Holy One of Israel"],
      answer: "Our Father in heaven",
      source: "Matthew 6:9",
    },
  ],
};
