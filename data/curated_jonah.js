// Every statement here must be checkable against the KJV text of Jonah.
// Verse references in parentheses (chapter:verse) become links in the site.
(window.CURATED = window.CURATED || {}).jonah = {
  chapterSummaries: [
    "The word of the LORD came unto Jonah the son of Amittai: Arise, go to Nineveh; but Jonah rose up to flee unto Tarshish from the presence of the LORD, and went down to Joppa (1:1–3); a mighty tempest; the lot fell upon Jonah: I am an Hebrew; Take me up, and cast me forth into the sea (1:4–16); the LORD had prepared a great fish to swallow up Jonah; Jonah was in the belly of the fish three days and three nights (1:17).",
    "Jonah prayed out of the fish's belly: out of the belly of hell cried I; the weeds were wrapped about my head; Salvation is of the LORD (2:1–9); the fish vomited out Jonah upon the dry land (2:10).",
    "The word came unto Jonah the second time; Yet forty days, and Nineveh shall be overthrown (3:1–4); the people of Nineveh believed God, and proclaimed a fast; the king covered him with sackcloth; God repented of the evil (3:5–10).",
    "It displeased Jonah exceedingly: I knew that thou art a gracious God, and merciful, slow to anger; it is better for me to die than to live; Doest thou well to be angry? (4:1–4); the gourd, the worm, and the vehement east wind (4:5–9); Thou hast had pity on the gourd: should not I spare Nineveh, that great city? (4:10–11)."
  ],

  characters: [
    { id: "jonah", name: "Jonah the son of Amittai", aliases: ["Jonah"], role: "The son of Amittai (1:1)",
      summary: "Arise, go to Nineveh: but Jonah rose up to flee unto Tarshish from the presence of the LORD (1:2–3). He was fast asleep in the ship (1:5). I am an Hebrew; and I fear the LORD (1:9). Take me up, and cast me forth into the sea (1:12). He was in the belly of the fish three days and three nights, and prayed (1:17–2:1). He cried, Yet forty days, and Nineveh shall be overthrown (3:4). It displeased Jonah exceedingly, and he was very angry (4:1). He was exceeding glad of the gourd (4:6)." },
    { id: "shipmaster", name: "The shipmaster", aliases: ["shipmaster"], role: "Of the ship to Tarshish (1:6)",
      summary: "The shipmaster came to him, and said unto him, What meanest thou, O sleeper? arise, call upon thy God, if so be that God will think upon us, that we perish not (1:6)." },
    { id: "king-of-nineveh", name: "The king of Nineveh", aliases: [], re: "king of Nineveh", role: "King of Nineveh (3:6)",
      summary: "Word came unto the king of Nineveh, and he arose from his throne, and laid his robe from him, and covered him with sackcloth, and sat in ashes. Let man and beast be covered with sackcloth; who can tell if God will turn and repent? (3:6–9)." }
  ],

  incidents: [
    { id: "jn01", title: "Jonah flees to Tarshish", ch: 1, v1: 1, v2: 3, chars: ["jonah"], summary: "The word of the LORD came unto Jonah the son of Amittai: Arise, go to Nineveh, that great city, and cry against it. But Jonah rose up to flee unto Tarshish from the presence of the LORD, and went down to Joppa; and he found a ship going to Tarshish: so he paid the fare thereof." },
    { id: "jn02", title: "Cast me forth into the sea", ch: 1, v1: 4, v2: 16, chars: ["shipmaster", "jonah"], summary: "The LORD sent out a great wind into the sea. The mariners were afraid; but Jonah was fast asleep. The shipmaster: What meanest thou, O sleeper? arise, call upon thy God. They cast lots, and the lot fell upon Jonah. I am an Hebrew; and I fear the LORD, the God of heaven. Take me up, and cast me forth into the sea; for I know that for my sake this great tempest is upon you. They cast him forth into the sea: and the sea ceased from her raging. The men feared the LORD exceedingly." },
    { id: "jn03", title: "Three days and three nights", ch: 1, v1: 17, v2: 17, chars: ["jonah"], summary: "Now the LORD had prepared a great fish to swallow up Jonah. And Jonah was in the belly of the fish three days and three nights." },
    { id: "jn04", title: "Out of the fish's belly", ch: 2, v1: 1, v2: 10, chars: ["jonah"], summary: "Then Jonah prayed unto the LORD his God out of the fish's belly: I cried by reason of mine affliction unto the LORD, and he heard me; out of the belly of hell cried I. The waters compassed me about; the weeds were wrapped about my head. Yet hast thou brought up my life from corruption. Salvation is of the LORD. The LORD spake unto the fish, and it vomited out Jonah upon the dry land." },
    { id: "jn05", title: "Yet forty days", ch: 3, v1: 1, v2: 4, chars: ["jonah"], summary: "The word of the LORD came unto Jonah the second time: Arise, go unto Nineveh. So Jonah arose, and went unto Nineveh: an exceeding great city of three days' journey. He cried, and said, Yet forty days, and Nineveh shall be overthrown." },
    { id: "jn06", title: "Nineveh repents", ch: 3, v1: 5, v2: 10, chars: ["king-of-nineveh"], summary: "The people of Nineveh believed God, and proclaimed a fast, and put on sackcloth. The king of Nineveh arose from his throne, and covered him with sackcloth, and sat in ashes: let them turn every one from his evil way: Who can tell if God will turn and repent? God saw their works, that they turned from their evil way; and God repented of the evil, and he did it not." },
    { id: "jn07", title: "Doest thou well to be angry?", ch: 4, v1: 1, v2: 4, chars: ["jonah"], summary: "It displeased Jonah exceedingly, and he was very angry. I fled before unto Tarshish: for I knew that thou art a gracious God, and merciful, slow to anger, and of great kindness. Take, I beseech thee, my life from me; for it is better for me to die than to live. Doest thou well to be angry?" },
    { id: "jn08", title: "The gourd", ch: 4, v1: 5, v2: 9, chars: ["jonah"], summary: "Jonah sat on the east side of the city, and made him a booth. The LORD God prepared a gourd, to be a shadow over his head: Jonah was exceeding glad of the gourd. God prepared a worm, and it smote the gourd that it withered. God prepared a vehement east wind; and he wished to die. Doest thou well to be angry for the gourd? I do well to be angry, even unto death." },
    { id: "jn09", title: "Should not I spare Nineveh?", ch: 4, v1: 10, v2: 11, chars: [], summary: "Thou hast had pity on the gourd, for the which thou hast not laboured, which came up in a night, and perished in a night: and should not I spare Nineveh, that great city, wherein are more than sixscore thousand persons that cannot discern between their right hand and their left hand; and also much cattle?" }
  ],

  places: [
    "Nineveh", "Tarshish", "Joppa"
  ],

  // Lengths of time the text states, with the words it uses
  spans: [
    { group: "Days", label: "Jonah in the belly of the fish", ref: "1:17", quote: "three days and three nights" },
    { group: "Days", label: "Before Nineveh shall be overthrown", n: 40, unit: "days", ref: "3:4", quote: "forty days" }
  ]
};
