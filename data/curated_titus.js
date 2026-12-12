// Every statement here must be checkable against the KJV text of Titus.
// Verse references in parentheses (chapter:verse) become links in the site.
// A letter: its "incidents" are the sections of the letter.
(window.CURATED = window.CURATED || {}).titus = {
  chapterSummaries: [
    "Paul writes to Titus, his own son after the common faith, left in Crete to ordain elders in every city; a bishop must be blameless; unruly and vain talkers must be rebuked (1:1–16).",
    "Speak the things which become sound doctrine, to aged men and women, young men, and servants; the grace of God that bringeth salvation hath appeared to all men (2:1–15).",
    "Be subject to principalities; not by works of righteousness which we have done, but according to his mercy he saved us (3:1–8); avoid foolish questions; come unto me to Nicopolis (3:9–15)."
  ],

  characters: [
    { id: "paul", name: "Paul", aliases: ["Paul"], role: "A servant of God, and an apostle of Jesus Christ (1:1)",
      summary: "He left Titus in Crete (1:5). He has determined to winter at Nicopolis (3:12)." },
    { id: "titus", name: "Titus", aliases: ["Titus"], role: "Paul's own son after the common faith (1:4)",
      summary: "Paul left him in Crete to set in order the things that are wanting, and ordain elders in every city (1:5). In all things shewing thyself a pattern of good works; let no man despise thee (2:7, 2:15). Be diligent to come unto me to Nicopolis (3:12)." },
    { id: "jesus", name: "Jesus Christ", aliases: ["Jesus"], role: "Our Saviour (3:6)",
      summary: "The glorious appearing of the great God and our Saviour Jesus Christ; who gave himself for us, that he might redeem us from all iniquity (2:13–14). He shed the Holy Ghost on us abundantly through Jesus Christ our Saviour (3:5–6)." },
    { id: "tychicus", name: "Tychicus", aliases: ["Tychicus"], role: "May be sent to Titus (3:12)",
      summary: "When I shall send Artemas unto thee, or Tychicus, be diligent to come unto me to Nicopolis (3:12)." },
    { id: "apollos", name: "Apollos", aliases: ["Apollos"], role: "To be brought on his journey (3:13)",
      summary: "Bring Zenas the lawyer and Apollos on their journey diligently, that nothing be wanting unto them (3:13)." }
  ],

  incidents: [
    { id: "x001", title: "Left in Crete", ch: 1, v1: 1, v2: 9, chars: ["paul", "titus", "jesus"], summary: "Paul writes to Titus, whom he left in Crete to ordain elders in every city. A bishop must be blameless, as the steward of God, holding fast the faithful word." },
    { id: "x002", title: "The Cretians are alway liars", ch: 1, v1: 10, v2: 16, chars: [], summary: "Many unruly and vain talkers must be stopped. A prophet of their own said, The Cretians are alway liars. Unto the pure all things are pure. They profess that they know God; but in works they deny him." },
    { id: "x003", title: "Sound doctrine", ch: 2, v1: 1, v2: 15, chars: ["titus", "jesus"], summary: "Aged men sober, aged women teaching the young women, young men sober minded, servants obedient. The grace of God that bringeth salvation hath appeared to all men, looking for the glorious appearing of our Saviour Jesus Christ. Let no man despise thee." },
    { id: "x004", title: "According to his mercy", ch: 3, v1: 1, v2: 8, chars: ["jesus"], summary: "Be subject to principalities; speak evil of no man. Not by works of righteousness which we have done, but according to his mercy he saved us, by the washing of regeneration; being justified by his grace." },
    { id: "x005", title: "Come unto me to Nicopolis", ch: 3, v1: 9, v2: 15, chars: ["tychicus", "titus", "paul", "apollos"], summary: "Avoid foolish questions and genealogies; reject an heretick after two admonitions. When Artemas or Tychicus comes, come to Nicopolis. Bring Zenas the lawyer and Apollos on their journey." }
  ],

  places: [
    "Crete", "Nicopolis"
  ],

  spans: []
};
