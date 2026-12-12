// Every statement here must be checkable against the KJV text of Malachi.
// Verse references in parentheses (chapter:verse) become links in the site.
(window.CURATED = window.CURATED || {}).malachi = {
  chapterSummaries: [
    "The burden of the word of the LORD to Israel by Malachi (1:1); I have loved you: Was not Esau Jacob's brother? yet I loved Jacob, and I hated Esau (1:2–5); A son honoureth his father: if then I be a father, where is mine honour? ye offer the blind for sacrifice; my name shall be great among the Gentiles (1:6–14).",
    "O ye priests, this commandment is for you: my covenant was with Levi; the priest's lips should keep knowledge: for he is the messenger of the LORD of hosts (2:1–9); Have we not all one father? the wife of thy youth; he hateth putting away (2:10–16); Ye have wearied the LORD with your words (2:17).",
    "Behold, I will send my messenger, and he shall prepare the way before me: who may abide the day of his coming? he is like a refiner's fire (3:1–6); Will a man rob God? Bring ye all the tithes into the storehouse; I will open you the windows of heaven (3:7–12); a book of remembrance was written for them that feared the LORD: they shall be mine, in that day when I make up my jewels (3:13–18).",
    "The day cometh, that shall burn as an oven; unto you that fear my name shall the Sun of righteousness arise with healing in his wings (4:1–3); Remember ye the law of Moses my servant; I will send you Elijah the prophet before the coming of the great and dreadful day of the LORD: he shall turn the heart of the fathers to the children (4:4–6)."
  ],

  characters: [
    { id: "malachi", name: "Malachi", aliases: ["Malachi"], role: "The burden of the word of the LORD to Israel by Malachi (1:1)",
      summary: "The burden of the word of the LORD to Israel by Malachi (1:1)." },
    { id: "jacob", name: "Jacob", aliases: [], re: "Esau Jacob's brother|I loved Jacob", role: "Named in Malachi (1:2)",
      summary: "Was not Esau Jacob's brother? saith the LORD: yet I loved Jacob (1:2)." },
    { id: "esau", name: "Esau", aliases: ["Esau"], role: "Jacob's brother (1:2)",
      summary: "Was not Esau Jacob's brother? yet I loved Jacob, and I hated Esau, and laid his mountains and his heritage waste (1:2–3)." },
    { id: "levi", name: "Levi", aliases: ["Levi"], role: "My covenant was with him (2:4–5)",
      summary: "That my covenant might be with Levi. My covenant was with him of life and peace. The law of truth was in his mouth: he walked with me in peace and equity, and did turn many away from iniquity (2:4–6). Ye have corrupted the covenant of Levi (2:8). He shall purify the sons of Levi (3:3)." },
    { id: "moses", name: "Moses", aliases: ["Moses"], role: "My servant (4:4)",
      summary: "Remember ye the law of Moses my servant, which I commanded unto him in Horeb for all Israel, with the statutes and judgments (4:4)." },
    { id: "elijah", name: "Elijah the prophet", aliases: ["Elijah"], role: "Sent before the great and dreadful day of the LORD (4:5)",
      summary: "Behold, I will send you Elijah the prophet before the coming of the great and dreadful day of the LORD: and he shall turn the heart of the fathers to the children, and the heart of the children to their fathers (4:5–6)." }
  ],

  incidents: [
    { id: "ml01", title: "I have loved you", ch: 1, v1: 1, v2: 5, chars: ["malachi", "jacob", "esau"], summary: "The burden of the word of the LORD to Israel by Malachi. I have loved you, saith the LORD. Yet ye say, Wherein hast thou loved us? Was not Esau Jacob's brother? yet I loved Jacob, and I hated Esau, and laid his mountains waste. Your eyes shall see, and ye shall say, The LORD will be magnified from the border of Israel." },
    { id: "ml02", title: "Where is mine honour?", ch: 1, v1: 6, v2: 14, chars: [], summary: "A son honoureth his father, and a servant his master: if then I be a father, where is mine honour? O priests, that despise my name. Ye offer polluted bread upon mine altar. If ye offer the blind for sacrifice, is it not evil? offer it now unto thy governor. From the rising of the sun even unto the going down of the same my name shall be great among the Gentiles. Cursed be the deceiver." },
    { id: "ml03", title: "The covenant of Levi", ch: 2, v1: 1, v2: 9, chars: ["levi"], summary: "O ye priests, this commandment is for you: if ye will not give glory unto my name, I will send a curse upon you. My covenant was with Levi of life and peace; the law of truth was in his mouth. For the priest's lips should keep knowledge: for he is the messenger of the LORD of hosts. But ye are departed out of the way; ye have corrupted the covenant of Levi." },
    { id: "ml04", title: "The wife of thy youth", ch: 2, v1: 10, v2: 16, chars: [], summary: "Have we not all one father? hath not one God created us? Judah hath dealt treacherously. The LORD hath been witness between thee and the wife of thy youth, against whom thou hast dealt treacherously. For the LORD, the God of Israel, saith that he hateth putting away: take heed to your spirit, that ye deal not treacherously." },
    { id: "ml05", title: "Where is the God of judgment?", ch: 2, v1: 17, v2: 17, chars: [], summary: "Ye have wearied the LORD with your words. When ye say, Every one that doeth evil is good in the sight of the LORD; or, Where is the God of judgment?" },
    { id: "ml06", title: "My messenger", ch: 3, v1: 1, v2: 6, chars: ["levi"], summary: "Behold, I will send my messenger, and he shall prepare the way before me: and the Lord, whom ye seek, shall suddenly come to his temple, even the messenger of the covenant. But who may abide the day of his coming? for he is like a refiner's fire, and like fullers' soap: he shall purify the sons of Levi. For I am the LORD, I change not." },
    { id: "ml07", title: "Will a man rob God?", ch: 3, v1: 7, v2: 12, chars: [], summary: "Return unto me, and I will return unto you. Will a man rob God? Yet ye have robbed me. In tithes and offerings. Bring ye all the tithes into the storehouse, and prove me now herewith, if I will not open you the windows of heaven, and pour you out a blessing. All nations shall call you blessed." },
    { id: "ml08", title: "A book of remembrance", ch: 3, v1: 13, v2: 18, chars: [], summary: "Ye have said, It is vain to serve God. Then they that feared the LORD spake often one to another: and the LORD hearkened, and a book of remembrance was written before him for them that feared the LORD. They shall be mine, in that day when I make up my jewels. Then shall ye discern between the righteous and the wicked." },
    { id: "ml09", title: "The Sun of righteousness", ch: 4, v1: 1, v2: 3, chars: [], summary: "The day cometh, that shall burn as an oven; and all the proud shall be stubble: it shall leave them neither root nor branch. But unto you that fear my name shall the Sun of righteousness arise with healing in his wings. Ye shall tread down the wicked." },
    { id: "ml10", title: "Elijah the prophet", ch: 4, v1: 4, v2: 6, chars: ["moses", "elijah"], summary: "Remember ye the law of Moses my servant, which I commanded unto him in Horeb. Behold, I will send you Elijah the prophet before the coming of the great and dreadful day of the LORD: and he shall turn the heart of the fathers to the children, and the heart of the children to their fathers, lest I come and smite the earth with a curse." }
  ],

  places: [
    "Edom", "Judah", "Jerusalem", "Horeb"
  ],

  spans: [
  ]
};
