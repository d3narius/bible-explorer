// Every statement here must be checkable against the KJV text of Haggai.
// Verse references in parentheses (chapter:verse) become links in the site.
// Joshua the son of Josedech is not linked to Jeshua the son of Jozadak in
// Ezra, because the text spells the names differently.
(window.CURATED = window.CURATED || {}).haggai = {
  chapterSummaries: [
    "In the second year of Darius the king the word of the LORD came by Haggai the prophet unto Zerubbabel and Joshua: This people say, The time is not come that the LORD'S house should be built (1:1–2); Is it time for you to dwell in your cieled houses, and this house lie waste? Consider your ways; Go up to the mountain, and bring wood, and build the house (1:3–11); Zerubbabel and Joshua and all the remnant obeyed; I am with you; the LORD stirred up their spirit, and they came and did work in the house (1:12–15).",
    "Who is left that saw this house in her first glory? Yet now be strong, and work: for I am with you; I will shake all nations; The glory of this latter house shall be greater than of the former (2:1–9); ask the priests concerning the law: from this day will I bless you (2:10–19); to Zerubbabel: I will shake the heavens and the earth; I will make thee as a signet: for I have chosen thee (2:20–23)."
  ],

  characters: [
    { id: "haggai", name: "Haggai the prophet", aliases: ["Haggai"], role: "The LORD'S messenger (1:13)",
      summary: "The word of the LORD came by Haggai the prophet unto Zerubbabel and Joshua (1:1). Then spake Haggai the LORD'S messenger: I am with you, saith the LORD (1:13). Then said Haggai, If one that is unclean by a dead body touch any of these, shall it be unclean? (2:13)." },
    { id: "zerubbabel", name: "Zerubbabel the son of Shealtiel", aliases: ["Zerubbabel"], role: "Governor of Judah (1:1)",
      summary: "Zerubbabel the son of Shealtiel obeyed the voice of the LORD (1:12). The LORD stirred up the spirit of Zerubbabel, and they came and did work in the house of the LORD (1:14). Be strong, O Zerubbabel (2:4). I will take thee, O Zerubbabel, my servant, and will make thee as a signet: for I have chosen thee (2:23)." },
    { id: "joshua", name: "Joshua the son of Josedech", aliases: ["Joshua"], role: "The high priest (1:1)",
      summary: "Joshua the son of Josedech, the high priest, obeyed the voice of the LORD (1:12). The LORD stirred up the spirit of Joshua (1:14). Be strong, O Joshua, son of Josedech, the high priest (2:4)." },
    { id: "darius", name: "Darius the king", aliases: ["Darius"], role: "King (1:1)",
      summary: "In the second year of Darius the king, in the sixth month, came the word of the LORD by Haggai the prophet (1:1, 1:15, 2:10)." }
  ],

  incidents: [
    { id: "hg01", title: "The time is not come", ch: 1, v1: 1, v2: 2, chars: ["darius", "haggai", "zerubbabel", "joshua"], summary: "In the second year of Darius the king, in the sixth month, came the word of the LORD by Haggai the prophet unto Zerubbabel the son of Shealtiel, governor of Judah, and to Joshua the son of Josedech, the high priest: This people say, The time is not come, the time that the LORD'S house should be built." },
    { id: "hg02", title: "Consider your ways", ch: 1, v1: 3, v2: 11, chars: ["haggai"], summary: "Is it time for you, O ye, to dwell in your cieled houses, and this house lie waste? Consider your ways. Ye have sown much, and bring in little; he that earneth wages earneth wages to put it into a bag with holes. Go up to the mountain, and bring wood, and build the house. Because of mine house that is waste, the heaven over you is stayed from dew." },
    { id: "hg03", title: "They came and did work", ch: 1, v1: 12, v2: 15, chars: ["zerubbabel", "joshua", "haggai", "darius"], summary: "Zerubbabel, and Joshua, with all the remnant of the people, obeyed the voice of the LORD, and the words of Haggai the prophet. Haggai the LORD'S messenger: I am with you, saith the LORD. The LORD stirred up the spirit of Zerubbabel, and of Joshua, and of all the remnant; and they came and did work in the house of the LORD, in the four and twentieth day of the sixth month." },
    { id: "hg04", title: "The glory of this latter house", ch: 2, v1: 1, v2: 9, chars: ["haggai", "zerubbabel", "joshua"], summary: "In the seventh month: Who is left among you that saw this house in her first glory? is it not in your eyes as nothing? Yet now be strong, O Zerubbabel; and be strong, O Joshua; and work: for I am with you. I will shake all nations, and the desire of all nations shall come: and I will fill this house with glory. The glory of this latter house shall be greater than of the former." },
    { id: "hg05", title: "From this day will I bless you", ch: 2, v1: 10, v2: 19, chars: ["darius", "haggai"], summary: "In the four and twentieth day of the ninth month, in the second year of Darius: Ask now the priests concerning the law. If one that is unclean by a dead body touch any of these, shall it be unclean? It shall be unclean. So is this people before me. Consider from the day that the foundation of the LORD'S temple was laid: from this day will I bless you." },
    { id: "hg06", title: "As a signet", ch: 2, v1: 20, v2: 23, chars: ["haggai", "zerubbabel"], summary: "The word came unto Haggai in the four and twentieth day of the month: Speak to Zerubbabel, governor of Judah, saying, I will shake the heavens and the earth; I will overthrow the throne of kingdoms. In that day will I take thee, O Zerubbabel, my servant, and will make thee as a signet: for I have chosen thee." }
  ],

  places: [
    "Judah", "Egypt"
  ],

  spans: [
    { group: "Years", label: "The word by Haggai", ref: "1:1", quote: "In the second year of Darius the king" }
  ]
};
