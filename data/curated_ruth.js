// Every statement here must be checkable against the KJV text of Ruth.
// Verse references in parentheses (chapter:verse) become links in the site.
(window.CURATED = window.CURATED || {}).ruth = {
  chapterSummaries: [
    "In the days when the judges ruled, Elimelech of Bethlehemjudah goes to sojourn in Moab; he and his two sons die (1:1–5); Naomi returns, Orpah goes back, and Ruth clave unto her: thy people shall be my people, and thy God my God (1:6–18); they come to Bethlehem in the beginning of barley harvest (1:19–22).",
    "Ruth gleans in the field of Boaz, a kinsman of Elimelech (2:1–3); Boaz bids her abide fast by his maidens (2:4–16); she gleans about an ephah of barley, and Naomi says, The man is near of kin unto us (2:17–23).",
    "Naomi sends Ruth to the threshingfloor (3:1–5); she lies at the feet of Boaz; he says there is a kinsman nearer than I (3:6–13); he gives her six measures of barley (3:14–18).",
    "At the gate the nearer kinsman cannot redeem, and draws off his shoe (4:1–8); Boaz buys all that was Elimelech's and takes Ruth to wife (4:9–12); she bears Obed, the father of Jesse, the father of David (4:13–17); the generations of Pharez (4:18–22)."
  ],

  characters: [
    { id: "ruth", name: "Ruth", aliases: ["Ruth"], role: "Ruth the Moabitess (1:22)",
      summary: "A woman of Moab, wife of Mahlon (1:4, 4:10). When Naomi returns she clave unto her: whither thou goest, I will go (1:14–17). She gleans in the field of Boaz (2:3) and lies at his feet in the threshingfloor (3:7). Boaz purchases her to be his wife, and she bears a son (4:10, 4:13)." },
    { id: "naomi", name: "Naomi", aliases: ["Naomi", "Mara"], role: "Wife of Elimelech (1:2)",
      summary: "Left of her two sons and her husband in Moab (1:5). Call me not Naomi, call me Mara: for the Almighty hath dealt very bitterly with me (1:20). She sends Ruth to the threshingfloor (3:1–4). She sells a parcel of land which was Elimelech's (4:3). She takes the child Obed and becomes nurse unto it (4:16)." },
    { id: "elimelech", name: "Elimelech", aliases: ["Elimelech"], role: "A man of Bethlehemjudah (1:1–2)",
      summary: "He goes to sojourn in Moab with his wife and two sons, and dies there (1:1–3). Boaz buys all that was Elimelech's (4:9)." },
    { id: "mahlon", name: "Mahlon", aliases: ["Mahlon"], role: "Son of Elimelech (1:2)",
      summary: "He dies in Moab (1:5). Ruth was the wife of Mahlon (4:10)." },
    { id: "chilion", name: "Chilion", aliases: ["Chilion"], role: "Son of Elimelech (1:2)",
      summary: "He dies in Moab (1:5). Boaz buys all that was Chilion's (4:9)." },
    { id: "orpah", name: "Orpah", aliases: ["Orpah"], role: "A woman of Moab (1:4)",
      summary: "She kisses her mother in law and goes back unto her people, and unto her gods (1:14–15)." },
    { id: "boaz", name: "Boaz", aliases: ["Boaz"], role: "A mighty man of wealth, of the family of Elimelech (2:1)",
      summary: "Ruth gleans in his field; he bids her abide fast by his maidens (2:3–9). At the threshingfloor he says there is a kinsman nearer than I (3:12). At the gate he buys all that was Elimelech's and purchases Ruth to be his wife (4:1–10). Salmon begat Boaz, and Boaz begat Obed (4:21)." },
    { id: "kinsman", name: "The nearer kinsman", aliases: [], role: "A kinsman nearer than Boaz (3:12)",
      summary: "At the gate he says, I will redeem it; but when he must buy it also of Ruth, he says, I cannot redeem it, and draws off his shoe (4:1–8)." },
    { id: "obed", name: "Obed", aliases: ["Obed"], role: "Son of Boaz and Ruth (4:13, 4:21)",
      summary: "The women call his name Obed: he is the father of Jesse, the father of David (4:17)." },
    { id: "jesse", name: "Jesse", aliases: ["Jesse"], role: "Son of Obed (4:17)",
      summary: "Obed begat Jesse, and Jesse begat David (4:22)." },
    { id: "david", name: "David", aliases: ["David"], role: "Son of Jesse (4:17)",
      summary: "Named at the end of the book: Jesse begat David (4:22)." },
    { id: "pharez", name: "Pharez", aliases: ["Pharez"], role: "Whom Tamar bare unto Judah (4:12)",
      summary: "The elders say, let thy house be like the house of Pharez (4:12). Pharez begat Hezron (4:18)." }
  ],

  incidents: [
    { id: "r001", title: "To sojourn in Moab", ch: 1, v1: 1, v2: 5, chars: ["elimelech", "naomi", "mahlon", "chilion", "orpah", "ruth"], summary: "In the days when the judges ruled there was a famine. Elimelech goes to Moab with Naomi and their two sons; he dies, the sons take wives of Moab, Orpah and Ruth, and after about ten years Mahlon and Chilion die also." },
    { id: "r002", title: "Whither thou goest, I will go", ch: 1, v1: 6, v2: 18, chars: ["naomi", "orpah", "ruth"], summary: "Naomi hears that the LORD had visited his people in giving them bread, and bids her daughters in law return. Orpah kisses her mother in law; Ruth clave unto her: thy people shall be my people, and thy God my God." },
    { id: "r003", title: "Call me Mara", ch: 1, v1: 19, v2: 22, chars: ["naomi", "ruth"], summary: "All the city is moved: Is this Naomi? Call me not Naomi, call me Mara: for the Almighty hath dealt very bitterly with me. They come to Bethlehem in the beginning of barley harvest." },
    { id: "r004", title: "In the field of Boaz", ch: 2, v1: 1, v2: 16, chars: ["boaz", "ruth", "naomi", "elimelech"], summary: "Ruth gleans after the reapers in the field belonging unto Boaz. He bids her not go to glean in another field, for it hath fully been shewed me, all that thou hast done unto thy mother in law; he bids his young men let fall handfuls of purpose for her." },
    { id: "r005", title: "One of our next kinsmen", ch: 2, v1: 17, v2: 23, chars: ["ruth", "naomi", "boaz"], summary: "She gleans about an ephah of barley. Naomi says, The man is near of kin unto us, one of our next kinsmen. Ruth keeps fast by the maidens of Boaz unto the end of barley harvest and of wheat harvest." },
    { id: "r006", title: "At the threshingfloor", ch: 3, v1: 1, v2: 13, chars: ["naomi", "ruth", "boaz", "kinsman"], summary: "Naomi sends Ruth to the floor where Boaz winnoweth barley. She uncovers his feet and lies down; at midnight he finds her: spread therefore thy skirt over thine handmaid. He says, there is a kinsman nearer than I; if he will not do the part of a kinsman, then will I." },
    { id: "r007", title: "Six measures of barley", ch: 3, v1: 14, v2: 18, chars: ["ruth", "boaz", "naomi"], summary: "She rises before one could know another; Boaz measures six measures of barley into her vail. Naomi says, the man will not be in rest, until he have finished the thing this day." },
    { id: "r008", title: "He drew off his shoe", ch: 4, v1: 1, v2: 8, chars: ["boaz", "kinsman", "naomi", "ruth", "elimelech"], summary: "Boaz sits in the gate with ten of the elders. The kinsman will redeem Elimelech's land, but not when he must buy it also of Ruth the Moabitess; he says, Buy it for thee, and draws off his shoe, for this was a testimony in Israel." },
    { id: "r009", title: "Ye are witnesses this day", ch: 4, v1: 9, v2: 12, chars: ["boaz", "elimelech", "chilion", "mahlon", "naomi", "ruth", "pharez"], summary: "Boaz buys all that was Elimelech's, Chilion's and Mahlon's, and purchases Ruth to be his wife. The people say, We are witnesses: The LORD make the woman like Rachel and like Leah; let thy house be like the house of Pharez." },
    { id: "r010", title: "A son born to Naomi", ch: 4, v1: 13, v2: 17, chars: ["boaz", "ruth", "naomi", "obed", "jesse", "david"], summary: "The LORD gives Ruth conception and she bears a son. The women say, Blessed be the LORD, which hath not left thee this day without a kinsman. Naomi becomes nurse unto it; they call his name Obed: the father of Jesse, the father of David." },
    { id: "r011", title: "The generations of Pharez", ch: 4, v1: 18, v2: 22, chars: ["pharez", "boaz", "obed", "jesse", "david"], summary: "Pharez begat Hezron, Hezron Ram, Ram Amminadab, Amminadab Nahshon, Nahshon Salmon, Salmon Boaz, Boaz Obed, Obed Jesse, and Jesse begat David." }
  ],

  places: [
    "Bethlehemjudah", "Bethlehem", "Moab", "Judah", "Ephratah"
  ],

  // Lengths of time the text states, with the words it uses
  spans: [
    { group: "Years", label: "Elimelech's family dwelled in Moab", n: 10, unit: "years", ref: "1:4", quote: "about ten years" }
  ]
};
