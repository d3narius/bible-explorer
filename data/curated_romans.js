// Every statement here must be checkable against the KJV text of Romans.
// Verse references in parentheses (chapter:verse) become links in the site.
// Romans is a letter: its "incidents" are the sections of the letter, and its
// characters are the people it names.
(window.CURATED = window.CURATED || {}).romans = {
  chapterSummaries: [
    "Paul, called to be an apostle, writes to all that be in Rome (1:1–7); I am not ashamed of the gospel of Christ: The just shall live by faith (1:16–17); the wrath of God against them who changed the truth of God into a lie (1:18–32).",
    "Thou art inexcusable, O man, that judgest; there is no respect of persons with God (2:1–16); he is a Jew, which is one inwardly; circumcision is that of the heart (2:17–29).",
    "There is none righteous, no, not one; all have sinned, and come short of the glory of God (3:9–23); a man is justified by faith without the deeds of the law (3:21–31).",
    "Abraham believed God, and it was counted unto him for righteousness (4:1–8); he is the father of all them that believe (4:9–17); being about an hundred years old, he staggered not at the promise (4:18–25).",
    "Being justified by faith, we have peace with God; while we were yet sinners, Christ died for us (5:1–11); as by one man sin entered into the world, so by the obedience of one shall many be made righteous (5:12–21).",
    "Shall we continue in sin, that grace may abound? God forbid; we are buried with him by baptism into death (6:1–14); the wages of sin is death; but the gift of God is eternal life (6:15–23).",
    "We are become dead to the law by the body of Christ (7:1–6); the good that I would I do not; O wretched man that I am! (7:7–25).",
    "There is therefore now no condemnation to them which are in Christ Jesus (8:1–17); all things work together for good to them that love God; If God be for us, who can be against us? nothing shall separate us from the love of God (8:18–39).",
    "Paul's sorrow for his kinsmen; the children of the promise; Jacob have I loved, but Esau have I hated (9:1–13); Hath not the potter power over the clay? (9:14–33).",
    "If thou shalt confess with thy mouth the Lord Jesus, thou shalt be saved; faith cometh by hearing (10:1–21).",
    "God hath not cast away his people; a remnant according to the election of grace (11:1–10); the wild olive graffed in; all Israel shall be saved; O the depth of the riches (11:11–36).",
    "Present your bodies a living sacrifice; be not conformed to this world; many members in one body; overcome evil with good (12:1–21).",
    "Let every soul be subject unto the higher powers (13:1–7); love is the fulfilling of the law; the night is far spent, the day is at hand (13:8–14).",
    "Him that is weak in the faith receive ye; we shall all stand before the judgment seat of Christ; the kingdom of God is not meat and drink (14:1–23).",
    "We that are strong ought to bear the infirmities of the weak (15:1–13); Paul's ministry to the Gentiles, and his journey to Jerusalem and Spain (15:14–33).",
    "Paul commends Phebe and greets Priscilla and Aquila and many others (16:1–16); the God of peace shall bruise Satan under your feet shortly; Tertius, who wrote this epistle, and others salute you (16:17–27)."
  ],

  characters: [
    { id: "paul", name: "Paul", aliases: ["Paul"], role: "A servant of Jesus Christ, called to be an apostle (1:1)",
      summary: "He writes to all that be in Rome, and long purposed to come unto them (1:7–13). I am not ashamed of the gospel of Christ (1:16). He has great heaviness for his kinsmen according to the flesh (9:1–3). He is an Israelite, of the seed of Abraham, of the tribe of Benjamin (11:1), the apostle of the Gentiles (11:13). He goes unto Jerusalem to minister unto the saints, and will come by Rome into Spain (15:25–28)." },
    { id: "jesus", name: "Jesus Christ", aliases: ["Jesus"], role: "Made of the seed of David according to the flesh (1:3)",
      summary: "Declared to be the Son of God with power by the resurrection from the dead (1:4). God hath set him forth to be a propitiation through faith in his blood (3:25). He was delivered for our offences, and was raised again for our justification (4:25). While we were yet sinners, Christ died for us (5:8). Christ is the end of the law for righteousness to every one that believeth (10:4)." },
    { id: "abraham", name: "Abraham", aliases: ["Abraham"], role: "Abraham our father (4:1)",
      summary: "Romans says Abraham believed God, and it was counted unto him for righteousness (4:3). He received the sign of circumcision, a seal of the righteousness of the faith which he had yet being uncircumcised (4:11). Being about an hundred years old, he staggered not at the promise of God (4:19–20). In Isaac shall thy seed be called (9:7)." },
    { id: "sara", name: "Sara", aliases: ["Sara"], role: "Named in the word of promise (9:9)",
      summary: "Romans speaks of the deadness of Sara's womb (4:19) and quotes the word of promise, At this time will I come, and Sara shall have a son (9:9)." },
    { id: "isaac", name: "Isaac", aliases: ["Isaac"], role: "Our father Isaac (9:10)",
      summary: "In Isaac shall thy seed be called (9:7). Rebecca conceived by one, even by our father Isaac (9:10)." },
    { id: "rebecca", name: "Rebecca", aliases: ["Rebecca"], role: "Conceived by Isaac (9:10)",
      summary: "When Rebecca had conceived, it was said unto her, before the children were born, The elder shall serve the younger (9:10–12)." },
    { id: "jacob", name: "Jacob", aliases: ["Jacob"], role: "Named in the scripture Romans quotes (9:13)",
      summary: "As it is written, Jacob have I loved, but Esau have I hated (9:13). The Deliverer shall turn away ungodliness from Jacob (11:26)." },
    { id: "esau", name: "Esau", aliases: ["Esau"], role: "Named in the scripture Romans quotes (9:13)",
      summary: "As it is written, Jacob have I loved, but Esau have I hated (9:13)." },
    { id: "adam", name: "Adam", aliases: ["Adam"], role: "By one man sin entered into the world (5:12)",
      summary: "Romans says death reigned from Adam to Moses, even over them that had not sinned after the similitude of Adam's transgression, who is the figure of him that was to come (5:14)." },
    { id: "moses", name: "Moses", aliases: ["Moses"], role: "Named in Romans' argument (5:14)",
      summary: "Death reigned from Adam to Moses (5:14). He saith to Moses, I will have mercy on whom I will have mercy (9:15). Moses describeth the righteousness which is of the law (10:5)." },
    { id: "pharaoh", name: "Pharaoh", aliases: ["Pharaoh"], role: "Named in the scripture Romans quotes (9:17)",
      summary: "The scripture saith unto Pharaoh, Even for this same purpose have I raised thee up, that I might shew my power in thee (9:17)." },
    { id: "david", name: "David", aliases: ["David"], role: "Of whose seed Christ was made (1:3)",
      summary: "Jesus Christ was made of the seed of David according to the flesh (1:3). David describeth the blessedness of the man, unto whom God imputeth righteousness without works (4:6)." },
    { id: "elias", name: "Elias", aliases: ["Elias"], role: "Named in Romans' argument (11:2)",
      summary: "Elias said, I am left alone; the answer of God was, I have reserved to myself seven thousand men, who have not bowed the knee to the image of Baal (11:2–4)." },
    { id: "phebe", name: "Phebe", aliases: ["Phebe"], role: "A servant of the church at Cenchrea (16:1)",
      summary: "Paul commends her: receive her in the Lord, for she hath been a succourer of many, and of myself also (16:1–2)." },
    { id: "aquila-priscilla", name: "Priscilla and Aquila", aliases: ["Priscilla", "Aquila"], role: "Paul's helpers in Christ Jesus (16:3)",
      summary: "They have for Paul's life laid down their own necks; greet the church that is in their house (16:3–5)." },
    { id: "timotheus", name: "Timotheus", aliases: ["Timotheus"], role: "Paul's workfellow (16:21)",
      summary: "Timotheus my workfellow salutes you (16:21)." },
    { id: "tertius", name: "Tertius", aliases: ["Tertius"], role: "Who wrote this epistle (16:22)",
      summary: "I Tertius, who wrote this epistle, salute you in the Lord (16:22)." },
    { id: "gaius", name: "Gaius", aliases: ["Gaius"], role: "Paul's host, and of the whole church (16:23)",
      summary: "Gaius mine host, and of the whole church, saluteth you (16:23)." },
    { id: "erastus", name: "Erastus", aliases: ["Erastus"], role: "The chamberlain of the city (16:23)",
      summary: "Erastus the chamberlain of the city saluteth you (16:23)." }
  ],

  incidents: [
    { id: "r001", title: "To all that be in Rome", ch: 1, v1: 1, v2: 7, chars: ["paul", "jesus", "david"], summary: "Paul, separated unto the gospel of God concerning his Son Jesus Christ, of the seed of David, declared to be the Son of God by the resurrection, writes to them that be in Rome: Grace to you and peace." },
    { id: "r002", title: "Not ashamed of the gospel", ch: 1, v1: 8, v2: 17, chars: ["paul"], summary: "Your faith is spoken of throughout the whole world; I long to see you. I am debtor both to the Greeks, and to the Barbarians. The gospel of Christ is the power of God unto salvation: The just shall live by faith." },
    { id: "r003", title: "The wrath of God revealed", ch: 1, v1: 18, v2: 32, chars: [], summary: "The invisible things of him are clearly seen. When they knew God, they glorified him not as God, and changed the truth of God into a lie; God gave them up to uncleanness and a reprobate mind." },
    { id: "r004", title: "No respect of persons", ch: 2, v1: 1, v2: 16, chars: ["jesus"], summary: "Thou art inexcusable, O man, that judgest. God will render to every man according to his deeds, to the Jew first, and also to the Gentile. Not the hearers of the law are just before God, but the doers." },
    { id: "r005", title: "A Jew inwardly", ch: 2, v1: 17, v2: 29, chars: [], summary: "Thou that preachest a man should not steal, dost thou steal? He is not a Jew, which is one outwardly; circumcision is that of the heart, in the spirit." },
    { id: "r006", title: "None righteous", ch: 3, v1: 1, v2: 20, chars: [], summary: "Unto the Jews were committed the oracles of God. Let God be true, but every man a liar. There is none righteous, no, not one. By the deeds of the law there shall no flesh be justified." },
    { id: "r007", title: "Justified freely by his grace", ch: 3, v1: 21, v2: 31, chars: ["jesus"], summary: "The righteousness of God without the law is manifested by faith of Jesus Christ. All have sinned, and come short of the glory of God; being justified freely by his grace. Do we then make void the law through faith? God forbid." },
    { id: "r008", title: "Abraham believed God", ch: 4, v1: 1, v2: 25, chars: ["abraham", "david", "sara", "jesus"], summary: "Abraham believed God, and it was counted unto him for righteousness, before he was circumcised; he is the father of all them that believe. Being about an hundred years old, against hope he believed in hope; it was written for us also." },
    { id: "r009", title: "Peace with God", ch: 5, v1: 1, v2: 11, chars: ["jesus"], summary: "Being justified by faith, we have peace with God. Tribulation worketh patience. While we were yet sinners, Christ died for us; we were reconciled to God by the death of his Son." },
    { id: "r010", title: "By one man", ch: 5, v1: 12, v2: 21, chars: ["adam", "moses", "jesus"], summary: "By one man sin entered into the world, and death by sin; death reigned from Adam to Moses. As by one man's disobedience many were made sinners, so by the obedience of one shall many be made righteous. Where sin abounded, grace did much more abound." },
    { id: "r011", title: "Dead to sin", ch: 6, v1: 1, v2: 23, chars: ["jesus"], summary: "Shall we continue in sin, that grace may abound? God forbid. We are buried with him by baptism into death; our old man is crucified with him. Ye are not under the law, but under grace. The wages of sin is death; but the gift of God is eternal life." },
    { id: "r012", title: "Dead to the law", ch: 7, v1: 1, v2: 6, chars: [], summary: "As a woman is loosed from the law of her husband when he is dead, ye are become dead to the law by the body of Christ, to serve in newness of spirit." },
    { id: "r013", title: "O wretched man that I am", ch: 7, v1: 7, v2: 25, chars: ["jesus"], summary: "I had not known sin, but by the law. The law is holy. The good that I would I do not: but the evil which I would not, that I do. O wretched man that I am! I thank God through Jesus Christ our Lord." },
    { id: "r014", title: "No condemnation", ch: 8, v1: 1, v2: 17, chars: ["jesus"], summary: "There is no condemnation to them which are in Christ Jesus. To be carnally minded is death; but to be spiritually minded is life and peace. As many as are led by the Spirit of God, they are the sons of God; joint-heirs with Christ." },
    { id: "r015", title: "More than conquerors", ch: 8, v1: 18, v2: 39, chars: [], summary: "The whole creation groaneth. The Spirit maketh intercession for us. All things work together for good to them that love God. If God be for us, who can be against us? Nothing shall be able to separate us from the love of God." },
    { id: "r016", title: "The children of the promise", ch: 9, v1: 1, v2: 13, chars: ["paul", "abraham", "isaac", "sara", "rebecca", "jacob", "esau"], summary: "Paul could wish himself accursed for his brethren. They are not all Israel, which are of Israel: In Isaac shall thy seed be called. Sara shall have a son. To Rebecca, The elder shall serve the younger. Jacob have I loved, but Esau have I hated." },
    { id: "r017", title: "The potter and the clay", ch: 9, v1: 14, v2: 33, chars: ["moses", "pharaoh"], summary: "I will have mercy on whom I will have mercy, he saith to Moses. To Pharaoh: for this same purpose have I raised thee up. Hath not the potter power over the clay? The Gentiles have attained to righteousness by faith; Israel stumbled at that stumblingstone." },
    { id: "r018", title: "Confess with thy mouth", ch: 10, v1: 1, v2: 21, chars: ["moses", "jesus"], summary: "Christ is the end of the law for righteousness. If thou shalt confess with thy mouth the Lord Jesus, and believe in thine heart that God hath raised him from the dead, thou shalt be saved. How beautiful are the feet of them that preach. Faith cometh by hearing." },
    { id: "r019", title: "A remnant", ch: 11, v1: 1, v2: 10, chars: ["paul", "abraham", "elias", "david"], summary: "Hath God cast away his people? God forbid; I also am an Israelite. As Elias was told, I have reserved to myself seven thousand men; so there is a remnant according to the election of grace." },
    { id: "r020", title: "The olive tree", ch: 11, v1: 11, v2: 36, chars: ["paul", "jacob"], summary: "I am the apostle of the Gentiles. Branches were broken off, and thou, a wild olive tree, wert graffed in; boast not. All Israel shall be saved. O the depth of the riches both of the wisdom and knowledge of God!" },
    { id: "r021", title: "A living sacrifice", ch: 12, v1: 1, v2: 21, chars: [], summary: "Present your bodies a living sacrifice; be not conformed to this world. Many members in one body. Let love be without dissimulation. Bless them which persecute you. Be not overcome of evil, but overcome evil with good." },
    { id: "r022", title: "The higher powers", ch: 13, v1: 1, v2: 7, chars: [], summary: "Let every soul be subject unto the higher powers; the powers that be are ordained of God. Render therefore to all their dues." },
    { id: "r023", title: "Love is the fulfilling of the law", ch: 13, v1: 8, v2: 14, chars: ["jesus"], summary: "Owe no man any thing, but to love one another. The night is far spent, the day is at hand: put ye on the Lord Jesus Christ." },
    { id: "r024", title: "Him that is weak in the faith", ch: 14, v1: 1, v2: 23, chars: ["jesus"], summary: "Receive him that is weak. One esteemeth one day above another; none of us liveth to himself. We shall all stand before the judgment seat of Christ. The kingdom of God is not meat and drink; but righteousness, and peace, and joy in the Holy Ghost." },
    { id: "r025", title: "Bear the infirmities of the weak", ch: 15, v1: 1, v2: 13, chars: ["jesus"], summary: "We that are strong ought to bear the infirmities of the weak; even Christ pleased not himself. Whatsoever things were written aforetime were written for our learning. Receive ye one another." },
    { id: "r026", title: "Into Spain", ch: 15, v1: 14, v2: 33, chars: ["paul", "jesus"], summary: "Paul is the minister of Jesus Christ to the Gentiles; from Jerusalem round about unto Illyricum he has fully preached the gospel. He goes to Jerusalem with a contribution from Macedonia and Achaia, then will come by Rome into Spain. Strive together with me in your prayers." },
    { id: "r027", title: "Greetings", ch: 16, v1: 1, v2: 16, chars: ["phebe", "aquila-priscilla"], summary: "Paul commends Phebe of Cenchrea and greets Priscilla and Aquila, Epaenetus, Mary, Andronicus and Junia, Amplias, Urbane, Stachys, Apelles, Herodion, Tryphena and Tryphosa, Persis, Rufus, and others. Salute one another with an holy kiss." },
    { id: "r028", title: "The God of peace shall bruise Satan", ch: 16, v1: 17, v2: 27, chars: ["timotheus", "tertius", "gaius", "erastus", "jesus"], summary: "Mark them which cause divisions. The God of peace shall bruise Satan under your feet shortly. Timotheus, Lucius, Jason, and Sosipater salute you; I Tertius, who wrote this epistle; Gaius; Erastus. To God only wise, be glory through Jesus Christ for ever." }
  ],

  places: [
    "Rome", "Jerusalem", "Illyricum", "Spain", "Macedonia", "Achaia", "Judaea", "Cenchrea", "Sion", "Sodoma", "Gomorrha"
  ],

  // Lengths of time the text states, with the words it uses
  spans: [
    { group: "Ages", label: "Abraham staggered not at the promise", n: 100, unit: "years (about)", ref: "4:19", quote: "about an hundred years old" }
  ]
};
