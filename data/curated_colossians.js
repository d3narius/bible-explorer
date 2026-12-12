// Every statement here must be checkable against the KJV text of Colossians.
// Verse references in parentheses (chapter:verse) become links in the site.
// A letter: its "incidents" are the sections of the letter.
(window.CURATED = window.CURATED || {}).colossians = {
  chapterSummaries: [
    "Paul and Timotheus write to the saints at Colosse, who learned of Epaphras (1:1–8); Paul prays that they might walk worthy of the Lord (1:9–14); he is the image of the invisible God, the firstborn of every creature; by him all things consist; he is the head of the body, the church (1:15–23); Christ in you, the hope of glory (1:24–29).",
    "Paul's conflict for them and them at Laodicea; as ye have received Christ Jesus the Lord, so walk ye in him (2:1–7); in him dwelleth all the fulness of the Godhead bodily; buried with him in baptism (2:8–15); let no man judge you in meat, or in drink; touch not; taste not; handle not (2:16–23).",
    "Seek those things which are above; your life is hid with Christ in God (3:1–4); put off the old man, put on the new man; above all these things put on charity (3:5–17); wives, husbands, children, fathers, servants (3:18–25).",
    "Masters; continue in prayer; let your speech be alway with grace (4:1–6); Tychicus, Onesimus, Aristarchus, Marcus, Justus, Epaphras, Luke the beloved physician, and Demas (4:7–18)."
  ],

  characters: [
    { id: "paul", name: "Paul", aliases: ["Paul"], role: "An apostle of Jesus Christ by the will of God (1:1)",
      summary: "He rejoices in his sufferings for them, made a minister of the mystery (1:24–25). He has great conflict for them and for them at Laodicea (2:1). The salutation by the hand of me Paul. Remember my bonds (4:18)." },
    { id: "jesus", name: "Jesus Christ", aliases: ["Jesus"], re: "\\bJesus\\b(?!, which is called Justus)", role: "The image of the invisible God (1:15)",
      summary: "He is the image of the invisible God, the firstborn of every creature; by him were all things created (1:15–16). He is the head of the body, the church, the firstborn from the dead (1:18). In him dwelleth all the fulness of the Godhead bodily (2:9). Christ sitteth on the right hand of God (3:1)." },
    { id: "timotheus", name: "Timotheus", aliases: ["Timotheus"], role: "Our brother (1:1)",
      summary: "He writes with Paul to the saints at Colosse (1:1–2)." },
    { id: "epaphras", name: "Epaphras", aliases: ["Epaphras"], role: "Our dear fellowservant (1:7)",
      summary: "They learned of him; he declared unto Paul their love in the Spirit (1:7–8). He is one of them, always labouring fervently for them in prayers; he hath a great zeal for them, and them in Laodicea and Hierapolis (4:12–13)." },
    { id: "tychicus", name: "Tychicus", aliases: ["Tychicus"], role: "A beloved brother, and a faithful minister (4:7)",
      summary: "All Paul's state shall Tychicus declare unto them; Paul sends him with Onesimus to comfort their hearts (4:7–9)." },
    { id: "onesimus", name: "Onesimus", aliases: ["Onesimus"], role: "A faithful and beloved brother, one of you (4:9)",
      summary: "He comes with Tychicus to make known all things (4:9)." },
    { id: "aristarchus", name: "Aristarchus", aliases: ["Aristarchus"], role: "Paul's fellowprisoner (4:10)",
      summary: "Aristarchus my fellowprisoner saluteth you (4:10)." },
    { id: "marcus", name: "Marcus", aliases: ["Marcus"], role: "Sister's son to Barnabas (4:10)",
      summary: "He salutes them; if he come unto you, receive him (4:10)." },
    { id: "justus", name: "Jesus, which is called Justus", aliases: ["Justus"], role: "Of the circumcision (4:11)",
      summary: "He salutes them, one of Paul's fellowworkers unto the kingdom of God, which have been a comfort unto him (4:11)." },
    { id: "luke", name: "Luke", aliases: ["Luke"], role: "The beloved physician (4:14)",
      summary: "Luke, the beloved physician, and Demas, greet you (4:14)." },
    { id: "demas", name: "Demas", aliases: ["Demas"], role: "Greets them with Luke (4:14)",
      summary: "Luke, the beloved physician, and Demas, greet you (4:14)." },
    { id: "nymphas", name: "Nymphas", aliases: ["Nymphas"], role: "In Laodicea (4:15)",
      summary: "Salute Nymphas, and the church which is in his house (4:15)." },
    { id: "archippus", name: "Archippus", aliases: ["Archippus"], role: "Charged to take heed to his ministry (4:17)",
      summary: "Say to Archippus, Take heed to the ministry which thou hast received in the Lord, that thou fulfil it (4:17)." },
    { id: "barnabas", name: "Barnabas", aliases: ["Barnabas"], role: "Marcus' uncle (4:10)",
      summary: "Marcus is sister's son to Barnabas (4:10)." }
  ],

  incidents: [
    { id: "l001", title: "To the saints at Colosse", ch: 1, v1: 1, v2: 8, chars: ["paul", "timotheus", "jesus", "epaphras"], summary: "Paul and Timotheus give thanks for their faith and love, and the hope laid up in heaven, which they learned of Epaphras." },
    { id: "l002", title: "Walk worthy of the Lord", ch: 1, v1: 9, v2: 14, chars: [], summary: "We do not cease to pray for you, that ye might walk worthy of the Lord, being fruitful in every good work. He hath delivered us from the power of darkness; in whom we have redemption through his blood." },
    { id: "l003", title: "The image of the invisible God", ch: 1, v1: 15, v2: 23, chars: ["jesus"], summary: "He is the image of the invisible God, the firstborn of every creature: by him were all things created, and by him all things consist. He is the head of the body, the church; having made peace through the blood of his cross." },
    { id: "l004", title: "Christ in you, the hope of glory", ch: 1, v1: 24, v2: 29, chars: ["paul", "jesus"], summary: "Paul rejoices in his sufferings; he is made a minister of the mystery which hath been hid from ages: Christ in you, the hope of glory." },
    { id: "l005", title: "So walk ye in him", ch: 2, v1: 1, v2: 7, chars: ["paul", "jesus"], summary: "Paul's great conflict for them and for them at Laodicea. As ye have therefore received Christ Jesus the Lord, so walk ye in him: rooted and built up in him." },
    { id: "l006", title: "The fulness of the Godhead bodily", ch: 2, v1: 8, v2: 15, chars: [], summary: "Beware lest any man spoil you through philosophy and vain deceit. In him dwelleth all the fulness of the Godhead bodily. Buried with him in baptism; blotting out the handwriting of ordinances, nailing it to his cross." },
    { id: "l007", title: "Let no man judge you", ch: 2, v1: 16, v2: 23, chars: [], summary: "Let no man judge you in meat, or in drink, or of the sabbath days: a shadow of things to come; but the body is of Christ. Touch not; taste not; handle not; after the commandments and doctrines of men." },
    { id: "l008", title: "Seek those things which are above", ch: 3, v1: 1, v2: 4, chars: [], summary: "If ye then be risen with Christ, seek those things which are above. Your life is hid with Christ in God." },
    { id: "l009", title: "Put on charity", ch: 3, v1: 5, v2: 17, chars: ["jesus"], summary: "Mortify your members; put off the old man; put on the new man, where there is neither Greek nor Jew. Forgive one another; above all these things put on charity, the bond of perfectness. Whatsoever ye do, do all in the name of the Lord Jesus." },
    { id: "l010", title: "Wives, husbands, children, servants", ch: 3, v1: 18, v2: 25, chars: [], summary: "Wives, submit; husbands, love your wives; children, obey your parents; fathers, provoke not your children; servants, whatsoever ye do, do it heartily, as to the Lord." },
    { id: "l011", title: "Seasoned with salt", ch: 4, v1: 1, v2: 6, chars: [], summary: "Masters, give that which is just and equal. Continue in prayer. Walk in wisdom, redeeming the time. Let your speech be alway with grace, seasoned with salt." },
    { id: "l012", title: "Salutations", ch: 4, v1: 7, v2: 18, chars: ["tychicus", "onesimus", "aristarchus", "marcus", "barnabas", "justus", "epaphras", "luke", "demas", "nymphas", "archippus", "paul"], summary: "Tychicus and Onesimus shall make known all things. Aristarchus, Marcus, and Jesus called Justus salute you; Epaphras labours in prayer for you; Luke, the beloved physician, and Demas greet you. Salute Nymphas. Say to Archippus, Take heed to the ministry. Remember my bonds." }
  ],

  places: [
    "Colosse", "Laodicea", "Hierapolis"
  ],

  spans: []
};
