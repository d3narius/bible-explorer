// Every statement here must be checkable against the KJV text of Galatians.
// Verse references in parentheses (chapter:verse) become links in the site.
// A letter: its "incidents" are the sections of the letter. Peter (2:7–14)
// and Cephas (2:9) are not joined by the text, nor are the Jameses of 1:19
// and 2:9, so each is listed apart.
(window.CURATED = window.CURATED || {}).galatians = {
  chapterSummaries: [
    "Paul, an apostle not of men, writes to the churches of Galatia (1:1–5); though an angel from heaven preach any other gospel, let him be accursed (1:6–10); Paul received the gospel by revelation; after three years he went up to Jerusalem to see Peter (1:11–24).",
    "Fourteen years after, Paul goes up to Jerusalem with Barnabas and Titus; James, Cephas, and John give them the right hands of fellowship (2:1–10); at Antioch Paul withstands Peter to the face; I am crucified with Christ (2:11–21).",
    "O foolish Galatians; Abraham believed God, and it was accounted to him for righteousness (3:1–14); the law, four hundred and thirty years after, cannot disannul the covenant; the law was our schoolmaster to bring us unto Christ; ye are all one in Christ Jesus (3:15–29).",
    "God sent forth his Son, made of a woman, that we might receive the adoption of sons (4:1–7); ye observe days, and months (4:8–20); Abraham had two sons, by a bondmaid and by a freewoman; this Agar is mount Sinai in Arabia (4:21–31).",
    "Stand fast in the liberty wherewith Christ hath made us free; thou shalt love thy neighbour as thyself (5:1–15); walk in the Spirit; the fruit of the Spirit is love, joy, peace (5:16–26).",
    "Bear ye one another's burdens; whatsoever a man soweth, that shall he also reap (6:1–10); God forbid that I should glory, save in the cross of our Lord Jesus Christ (6:11–18)."
  ],

  characters: [
    { id: "paul", name: "Paul", aliases: ["Paul"], role: "An apostle, not of men, neither by man (1:1)",
      summary: "Beyond measure he persecuted the church of God (1:13). God called him by his grace, to reveal his Son in him; he went into Arabia, and returned unto Damascus (1:15–17). After three years he went up to Jerusalem to see Peter, and abode with him fifteen days (1:18). Fourteen years after he went up again with Barnabas and Titus (2:1). At Antioch he withstood Peter to the face (2:11). I am crucified with Christ (2:20). He bears in his body the marks of the Lord Jesus (6:17)." },
    { id: "jesus", name: "Jesus Christ", aliases: ["Jesus"], role: "Who gave himself for our sins (1:4)",
      summary: "He gave himself for our sins (1:4). God sent forth his Son, made of a woman, made under the law (4:4). Christ hath redeemed us from the curse of the law, being made a curse for us (3:13)." },
    { id: "peter", name: "Peter", aliases: ["Peter"], role: "Entrusted with the gospel of the circumcision (2:7)",
      summary: "Paul went up to Jerusalem to see Peter, and abode with him fifteen days (1:18). The gospel of the circumcision was unto Peter (2:7–8). At Antioch he did eat with the Gentiles, but withdrew when certain came from James; Paul withstood him to the face (2:11–14)." },
    { id: "cephas", name: "Cephas", aliases: ["Cephas"], role: "Seemed to be a pillar (2:9)",
      summary: "James, Cephas, and John, who seemed to be pillars, gave to Paul and Barnabas the right hands of fellowship (2:9)." },
    { id: "james-brother", name: "James the Lord's brother", aliases: [], role: "Seen by Paul at Jerusalem (1:19)",
      summary: "Other of the apostles saw Paul none, save James the Lord's brother (1:19)." },
    { id: "james-pillar", name: "James (Galatians 2)", aliases: [], role: "Seemed to be a pillar (2:9)",
      summary: "James, Cephas, and John gave the right hands of fellowship (2:9). Certain came from James to Antioch (2:12). The text does not say whether he is the James of 1:19." },
    { id: "john", name: "John (Galatians 2)", aliases: [], role: "Seemed to be a pillar (2:9)",
      summary: "James, Cephas, and John gave to Paul and Barnabas the right hands of fellowship (2:9)." },
    { id: "barnabas", name: "Barnabas", aliases: ["Barnabas"], role: "Went up with Paul to Jerusalem (2:1)",
      summary: "He goes up with Paul to Jerusalem and receives the right hand of fellowship (2:1, 2:9). At Antioch Barnabas also was carried away with their dissimulation (2:13)." },
    { id: "titus", name: "Titus", aliases: ["Titus"], role: "A Greek, taken with Paul to Jerusalem (2:1–3)",
      summary: "Neither Titus, being a Greek, was compelled to be circumcised (2:3)." },
    { id: "abraham", name: "Abraham", aliases: ["Abraham"], role: "Faithful Abraham (3:9)",
      summary: "Galatians says Abraham believed God, and it was accounted to him for righteousness; they which be of faith are blessed with faithful Abraham (3:6–9). To Abraham and his seed were the promises made (3:16). Abraham had two sons, the one by a bondmaid, the other by a freewoman (4:22)." },
    { id: "agar", name: "Agar", aliases: ["Agar"], role: "The bondwoman (4:24–25)",
      summary: "Galatians says this Agar is mount Sinai in Arabia, and answereth to Jerusalem which now is, and is in bondage with her children; Cast out the bondwoman and her son (4:24–30)." },
    { id: "isaac", name: "Isaac", aliases: ["Isaac"], role: "The child of promise (4:28)",
      summary: "We, brethren, as Isaac was, are the children of promise (4:28)." }
  ],

  incidents: [
    { id: "g001", title: "To the churches of Galatia", ch: 1, v1: 1, v2: 5, chars: ["paul", "jesus"], summary: "Paul, an apostle not of men, but by Jesus Christ and God the Father, writes to the churches of Galatia. He gave himself for our sins." },
    { id: "g002", title: "Another gospel", ch: 1, v1: 6, v2: 10, chars: ["paul"], summary: "I marvel that ye are so soon removed unto another gospel. Though we, or an angel from heaven, preach any other gospel, let him be accursed. If I yet pleased men, I should not be the servant of Christ." },
    { id: "g003", title: "By the revelation of Jesus Christ", ch: 1, v1: 11, v2: 24, chars: ["paul", "jesus", "peter", "james-brother"], summary: "Paul received the gospel by revelation. He persecuted the church, until God called him; he went into Arabia, then Damascus. After three years he saw Peter fifteen days, and James the Lord's brother. The churches of Judaea glorified God in me." },
    { id: "g004", title: "The right hands of fellowship", ch: 2, v1: 1, v2: 10, chars: ["paul", "barnabas", "titus", "peter", "james-pillar", "cephas", "john"], summary: "Fourteen years after, Paul goes up with Barnabas and Titus; Titus is not compelled to be circumcised. The gospel of the uncircumcision was committed unto Paul, as of the circumcision unto Peter; James, Cephas, and John give them the right hands of fellowship." },
    { id: "g005", title: "I withstood him to the face", ch: 2, v1: 11, v2: 21, chars: ["paul", "peter", "james-pillar", "barnabas", "jesus"], summary: "At Antioch Peter withdraws from the Gentiles when certain come from James; Barnabas also is carried away. A man is not justified by the works of the law, but by the faith of Jesus Christ. I am crucified with Christ: nevertheless I live; yet not I, but Christ liveth in me." },
    { id: "g006", title: "Faithful Abraham", ch: 3, v1: 1, v2: 14, chars: ["abraham", "jesus"], summary: "O foolish Galatians, received ye the Spirit by the works of the law? Abraham believed God, and it was accounted to him for righteousness. The just shall live by faith. Christ hath redeemed us from the curse of the law." },
    { id: "g007", title: "Our schoolmaster", ch: 3, v1: 15, v2: 29, chars: ["abraham", "jesus"], summary: "To Abraham and his seed were the promises made; the law, four hundred and thirty years after, cannot disannul the covenant. The law was our schoolmaster to bring us unto Christ. There is neither Jew nor Greek; ye are all one in Christ Jesus, Abraham's seed." },
    { id: "g008", title: "The adoption of sons", ch: 4, v1: 1, v2: 7, chars: ["jesus"], summary: "When the fulness of the time was come, God sent forth his Son, made of a woman, to redeem them that were under the law; the Spirit of his Son crieth, Abba, Father. Thou art no more a servant, but a son." },
    { id: "g009", title: "I stand in doubt of you", ch: 4, v1: 8, v2: 20, chars: ["paul", "jesus"], summary: "Ye observe days, and months, and times, and years. Through infirmity of the flesh I preached unto you at the first; ye received me as an angel of God. My little children, of whom I travail in birth again until Christ be formed in you." },
    { id: "g010", title: "The bondwoman and the free", ch: 4, v1: 21, v2: 31, chars: ["abraham", "agar", "isaac"], summary: "Abraham had two sons, by a bondmaid and by a freewoman: an allegory of two covenants. This Agar is mount Sinai; Jerusalem which is above is free. We, as Isaac was, are the children of promise. Cast out the bondwoman and her son." },
    { id: "g011", title: "Stand fast in the liberty", ch: 5, v1: 1, v2: 15, chars: ["paul", "jesus"], summary: "Stand fast in the liberty wherewith Christ hath made us free. If ye be circumcised, Christ shall profit you nothing; faith worketh by love. A little leaven leaveneth the whole lump. Thou shalt love thy neighbour as thyself." },
    { id: "g012", title: "The fruit of the Spirit", ch: 5, v1: 16, v2: 26, chars: [], summary: "Walk in the Spirit, and ye shall not fulfil the lust of the flesh. The works of the flesh are manifest; the fruit of the Spirit is love, joy, peace, longsuffering, gentleness, goodness, faith, meekness, temperance." },
    { id: "g013", title: "Bear ye one another's burdens", ch: 6, v1: 1, v2: 10, chars: [], summary: "Restore such an one in the spirit of meekness. Bear ye one another's burdens. Be not deceived; God is not mocked: whatsoever a man soweth, that shall he also reap. Let us not be weary in well doing." },
    { id: "g014", title: "The cross of our Lord Jesus Christ", ch: 6, v1: 11, v2: 18, chars: ["paul", "jesus"], summary: "How large a letter I have written with mine own hand. God forbid that I should glory, save in the cross of our Lord Jesus Christ. In Christ Jesus neither circumcision availeth any thing, but a new creature. I bear in my body the marks of the Lord Jesus." }
  ],

  places: [
    "Galatia", "Jerusalem", "Arabia", "Damascus", "Syria", "Cilicia", "Judaea", "Antioch", { name: "Mount Sinai", alts: ["mount Sinai"] }
  ],

  // Lengths of time the text states, with the words it uses
  spans: [
    { group: "Years", label: "In Paul's words: before he went up to Jerusalem to see Peter", n: 3, unit: "years", ref: "1:18", quote: "after three years" },
    { group: "Days", label: "In Paul's words: he abode with Peter", n: 15, unit: "days", ref: "1:18", quote: "fifteen days" },
    { group: "Years", label: "In Paul's words: before he went up again with Barnabas", n: 14, unit: "years", ref: "2:1", quote: "fourteen years after" },
    { group: "Years", label: "The law came after the covenant", n: 430, unit: "years", ref: "3:17", quote: "four hundred and thirty years after" }
  ]
};
