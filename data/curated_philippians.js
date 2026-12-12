// Every statement here must be checkable against the KJV text of Philippians.
// Verse references in parentheses (chapter:verse) become links in the site.
// A letter: its "incidents" are the sections of the letter.
(window.CURATED = window.CURATED || {}).philippians = {
  chapterSummaries: [
    "Paul and Timotheus write to the saints at Philippi: he which hath begun a good work in you will perform it (1:1–11); Paul's bonds in Christ are manifest in all the palace, and Christ is preached (1:12–20); For to me to live is Christ, and to die is gain (1:21–30).",
    "Let this mind be in you, which was also in Christ Jesus: he humbled himself, and became obedient unto death, even the death of the cross; at the name of Jesus every knee should bow (2:1–11); work out your own salvation with fear and trembling (2:12–18); Paul will send Timotheus, and sends Epaphroditus, who was sick nigh unto death (2:19–30).",
    "Beware of dogs; Paul, of the tribe of Benjamin, an Hebrew of the Hebrews, counts all things but loss for Christ (3:1–11); I press toward the mark for the prize of the high calling of God in Christ Jesus; our conversation is in heaven (3:12–21).",
    "Euodias and Syntyche, be of the same mind; Rejoice in the Lord alway; the peace of God, which passeth all understanding (4:1–9); I have learned, in whatsoever state I am, therewith to be content; I can do all things through Christ which strengtheneth me (4:10–23)."
  ],

  characters: [
    { id: "paul", name: "Paul", aliases: ["Paul"], role: "A servant of Jesus Christ (1:1)",
      summary: "His bonds in Christ are manifest in all the palace (1:13). For to me to live is Christ, and to die is gain (1:21). Circumcised the eighth day, of the tribe of Benjamin, an Hebrew of the Hebrews; as touching the law, a Pharisee (3:5). I press toward the mark (3:14). I have learned, in whatsoever state I am, therewith to be content (4:11)." },
    { id: "jesus", name: "Jesus Christ", aliases: ["Jesus"], role: "Who, being in the form of God (2:6)",
      summary: "Being in the form of God, he made himself of no reputation, and took upon him the form of a servant; he humbled himself, and became obedient unto death, even the death of the cross (2:6–8). God hath highly exalted him, that at the name of Jesus every knee should bow (2:9–10)." },
    { id: "timotheus", name: "Timotheus", aliases: ["Timotheus"], role: "Writes with Paul (1:1)",
      summary: "He writes with Paul (1:1). Paul trusts to send him shortly: I have no man likeminded; as a son with the father, he hath served with me in the gospel (2:19–22)." },
    { id: "epaphroditus", name: "Epaphroditus", aliases: ["Epaphroditus"], role: "Paul's brother, and companion in labour (2:25)",
      summary: "He was sick nigh unto death: but God had mercy on him; for the work of Christ he was nigh unto death (2:25–30). Paul received of him the things which were sent from Philippi (4:18)." },
    { id: "euodias-syntyche", name: "Euodias and Syntyche", aliases: ["Euodias", "Syntyche"], role: "Besought to be of the same mind (4:2)",
      summary: "Paul beseeches Euodias and Syntyche that they be of the same mind in the Lord (4:2)." }
  ],

  incidents: [
    { id: "p001", title: "He which hath begun a good work", ch: 1, v1: 1, v2: 11, chars: ["paul", "timotheus", "jesus"], summary: "Paul and Timotheus write to the saints at Philippi. I thank my God upon every remembrance of you; he which hath begun a good work in you will perform it until the day of Jesus Christ." },
    { id: "p002", title: "My bonds in Christ", ch: 1, v1: 12, v2: 20, chars: ["paul"], summary: "The things which happened unto me have fallen out rather unto the furtherance of the gospel; my bonds in Christ are manifest in all the palace. Some preach Christ of envy, some of good will: Christ is preached, and I therein do rejoice." },
    { id: "p003", title: "To live is Christ", ch: 1, v1: 21, v2: 30, chars: ["paul"], summary: "For to me to live is Christ, and to die is gain. I am in a strait betwixt two; to abide in the flesh is more needful for you. Let your conversation be as it becometh the gospel of Christ." },
    { id: "p004", title: "Let this mind be in you", ch: 2, v1: 1, v2: 11, chars: ["jesus"], summary: "In lowliness of mind let each esteem other better than themselves. Let this mind be in you, which was also in Christ Jesus, who took upon him the form of a servant and became obedient unto death; at the name of Jesus every knee should bow." },
    { id: "p005", title: "Work out your own salvation", ch: 2, v1: 12, v2: 18, chars: [], summary: "Work out your own salvation with fear and trembling: for it is God which worketh in you. Do all things without murmurings; shine as lights in the world, holding forth the word of life." },
    { id: "p006", title: "Timotheus and Epaphroditus", ch: 2, v1: 19, v2: 30, chars: ["timotheus", "epaphroditus", "paul"], summary: "Paul hopes to send Timotheus, who as a son with the father hath served with him. He sends Epaphroditus, who was sick nigh unto death: but God had mercy on him." },
    { id: "p007", title: "Loss for Christ", ch: 3, v1: 1, v2: 11, chars: ["paul", "jesus"], summary: "Beware of dogs. Circumcised the eighth day, of the tribe of Benjamin, an Hebrew of the Hebrews; but what things were gain to me, those I counted loss for Christ, that I may know him, and the power of his resurrection." },
    { id: "p008", title: "I press toward the mark", ch: 3, v1: 12, v2: 21, chars: ["paul", "jesus"], summary: "Forgetting those things which are behind, I press toward the mark for the prize of the high calling of God in Christ Jesus. Many are the enemies of the cross of Christ; our conversation is in heaven." },
    { id: "p009", title: "Rejoice in the Lord alway", ch: 4, v1: 1, v2: 9, chars: ["euodias-syntyche", "paul"], summary: "Euodias and Syntyche, be of the same mind. Rejoice in the Lord alway. Be careful for nothing; the peace of God, which passeth all understanding, shall keep your hearts. Whatsoever things are true, honest, just, pure, lovely, think on these things." },
    { id: "p010", title: "I can do all things through Christ", ch: 4, v1: 10, v2: 23, chars: ["paul", "epaphroditus"], summary: "I have learned, in whatsoever state I am, therewith to be content. I can do all things through Christ which strengtheneth me. Ye sent once and again unto my necessity in Thessalonica; I received of Epaphroditus your gifts. They of Caesar's household salute you." }
  ],

  places: [
    "Philippi", "Macedonia", "Thessalonica"
  ],

  spans: []
};
