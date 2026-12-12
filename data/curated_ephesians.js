// Every statement here must be checkable against the KJV text of Ephesians.
// Verse references in parentheses (chapter:verse) become links in the site.
// A letter: its "incidents" are the sections of the letter.
(window.CURATED = window.CURATED || {}).ephesians = {
  chapterSummaries: [
    "Paul writes to the saints at Ephesus; he hath chosen us in him before the foundation of the world; in whom we have redemption through his blood (1:1–14); Paul prays that they may know the exceeding greatness of his power, which he wrought in Christ, when he raised him from the dead (1:15–23).",
    "You hath he quickened, who were dead in trespasses and sins; by grace are ye saved through faith; not of works (2:1–10); ye that were far off are made nigh by the blood of Christ, who hath broken down the middle wall of partition (2:11–22).",
    "Paul, the prisoner of Jesus Christ for you Gentiles: the mystery, that the Gentiles should be fellowheirs (3:1–13); Paul bows his knees, that they may know the love of Christ, which passeth knowledge (3:14–21).",
    "Walk worthy of the vocation: one Lord, one faith, one baptism (4:1–16); put off the old man and put on the new man; be ye kind one to another, tenderhearted, forgiving one another (4:17–32).",
    "Walk in love; walk as children of light; redeeming the time (5:1–21); wives and husbands, as Christ also loved the church (5:22–33).",
    "Children, obey your parents; servants and masters (6:1–9); put on the whole armour of God (6:10–20); Tychicus will make known all things (6:21–24)."
  ],

  characters: [
    { id: "paul", name: "Paul", aliases: ["Paul"], role: "An apostle of Jesus Christ by the will of God (1:1)",
      summary: "He writes to the saints which are at Ephesus (1:1). I Paul, the prisoner of Jesus Christ for you Gentiles (3:1). By revelation the mystery was made known unto him; unto me, who am less than the least of all saints, is this grace given (3:3, 3:8). He is an ambassador in bonds (6:20)." },
    { id: "jesus", name: "Jesus Christ", aliases: ["Jesus"], role: "Head over all things to the church (1:22)",
      summary: "In whom we have redemption through his blood (1:7). God raised him from the dead, and set him at his own right hand (1:17–20). He is our peace, who hath broken down the middle wall of partition (2:14). Jesus Christ himself being the chief corner stone (2:20). Christ also loved the church, and gave himself for it (5:25)." },
    { id: "tychicus", name: "Tychicus", aliases: ["Tychicus"], role: "A beloved brother and faithful minister in the Lord (6:21)",
      summary: "Paul sends him that they might know his affairs, and that he might comfort their hearts (6:21–22)." },
    { id: "devil", name: "The devil", aliases: ["devil"], role: "Named in Paul's charge (4:27)",
      summary: "Neither give place to the devil (4:27). Put on the whole armour of God, that ye may be able to stand against the wiles of the devil (6:11)." }
  ],

  incidents: [
    { id: "e001", title: "Chosen in him", ch: 1, v1: 1, v2: 14, chars: ["paul", "jesus"], summary: "Paul writes to the saints at Ephesus. He hath chosen us in him before the foundation of the world, predestinated us unto the adoption of children. In whom we have redemption through his blood; ye were sealed with that holy Spirit of promise." },
    { id: "e002", title: "The exceeding greatness of his power", ch: 1, v1: 15, v2: 23, chars: ["paul", "jesus"], summary: "Paul prays that the eyes of their understanding be enlightened, to know the hope of his calling and the exceeding greatness of his power, which he wrought in Christ, when he raised him from the dead, and gave him to be the head over all things to the church." },
    { id: "e003", title: "By grace are ye saved", ch: 2, v1: 1, v2: 10, chars: ["jesus"], summary: "You were dead in trespasses and sins; God, who is rich in mercy, hath quickened us together with Christ. By grace are ye saved through faith; it is the gift of God: not of works. We are his workmanship." },
    { id: "e004", title: "The middle wall of partition", ch: 2, v1: 11, v2: 22, chars: ["jesus"], summary: "Ye were without Christ, aliens from the commonwealth of Israel; now ye are made nigh by the blood of Christ. He is our peace, who hath broken down the middle wall of partition. Ye are fellowcitizens with the saints; Jesus Christ himself being the chief corner stone." },
    { id: "e005", title: "The mystery", ch: 3, v1: 1, v2: 13, chars: ["paul", "jesus"], summary: "I Paul, the prisoner of Jesus Christ for you Gentiles: by revelation the mystery was made known, that the Gentiles should be fellowheirs. Unto me, who am less than the least of all saints, is this grace given, to preach the unsearchable riches of Christ." },
    { id: "e006", title: "The love of Christ, which passeth knowledge", ch: 3, v1: 14, v2: 21, chars: ["paul", "jesus"], summary: "I bow my knees unto the Father, that Christ may dwell in your hearts by faith; that ye may know the love of Christ, which passeth knowledge. Unto him that is able to do exceeding abundantly above all that we ask or think." },
    { id: "e007", title: "One Lord, one faith, one baptism", ch: 4, v1: 1, v2: 16, chars: ["paul"], summary: "Walk worthy of the vocation; keep the unity of the Spirit. One body, one Spirit, one Lord, one faith, one baptism, one God and Father of all. He gave some, apostles; prophets; evangelists; pastors and teachers. Speaking the truth in love." },
    { id: "e008", title: "The new man", ch: 4, v1: 17, v2: 32, chars: ["jesus", "devil"], summary: "Walk not as other Gentiles. Put off the old man; put on the new man. Be ye angry, and sin not: let not the sun go down upon your wrath: neither give place to the devil. Be ye kind one to another, tenderhearted, forgiving one another." },
    { id: "e009", title: "Children of light", ch: 5, v1: 1, v2: 21, chars: [], summary: "Be ye followers of God, and walk in love. Ye were sometimes darkness, but now are ye light in the Lord. Awake thou that sleepest. Redeeming the time, because the days are evil. Be filled with the Spirit." },
    { id: "e010", title: "As Christ loved the church", ch: 5, v1: 22, v2: 33, chars: [], summary: "Wives, submit yourselves unto your own husbands; husbands, love your wives, even as Christ also loved the church, and gave himself for it. They two shall be one flesh: this is a great mystery." },
    { id: "e011", title: "Children and servants", ch: 6, v1: 1, v2: 9, chars: [], summary: "Children, obey your parents; Honour thy father and mother, the first commandment with promise. Fathers, provoke not your children to wrath. Servants, be obedient as unto Christ; masters, forbear threatening." },
    { id: "e012", title: "The whole armour of God", ch: 6, v1: 10, v2: 24, chars: ["devil", "paul", "tychicus"], summary: "Put on the whole armour of God, that ye may stand against the wiles of the devil: the girdle of truth, the breastplate of righteousness, the shield of faith, the helmet of salvation, the sword of the Spirit. Pray for me, an ambassador in bonds. Tychicus shall make known to you all things." }
  ],

  places: [
    "Ephesus"
  ],

  spans: []
};
