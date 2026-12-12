// Every statement here must be checkable against the KJV text of the Song of Solomon.
// Verse references in parentheses (chapter:verse) become links in the site.
// The song does not name its two lovers; they are listed by what they call
// each other ("my beloved", "my love"), and neither is joined to Solomon.
(window.CURATED = window.CURATED || {}).songofsolomon = {
  chapterSummaries: [
    "The song of songs, which is Solomon's (1:1); Let him kiss me with the kisses of his mouth: for thy love is better than wine; I am black, but comely, O ye daughters of Jerusalem (1:2–8); Behold, thou art fair, my love; thou hast doves' eyes (1:9–17).",
    "I am the rose of Sharon, and the lily of the valleys; his banner over me was love (2:1–7); Rise up, my love, my fair one, and come away; the winter is past; the little foxes, that spoil the vines; My beloved is mine, and I am his (2:8–17).",
    "By night on my bed I sought him whom my soul loveth; I held him, and would not let him go (3:1–5); Behold his bed, which is Solomon's; behold king Solomon with the crown wherewith his mother crowned him (3:6–11).",
    "Behold, thou art fair, my love; Thy neck is like the tower of David; Thou art all fair, my love; there is no spot in thee (4:1–7); Come with me from Lebanon, my spouse; A garden inclosed is my sister, my spouse (4:8–16).",
    "I sleep, but my heart waketh: it is the voice of my beloved that knocketh; I opened to my beloved; but my beloved had withdrawn himself (5:1–8); My beloved is white and ruddy, the chiefest among ten thousand; he is altogether lovely (5:9–16).",
    "Whither is thy beloved gone? I am my beloved's, and my beloved is mine (6:1–3); Thou art beautiful, O my love, terrible as an army with banners; My dove, my undefiled is but one (6:4–12); Return, return, O Shulamite (6:13).",
    "How beautiful are thy feet with shoes, O prince's daughter! (7:1–9); I am my beloved's, and his desire is toward me; Come, my beloved, let us go forth into the field (7:10–13).",
    "I would bring thee into my mother's house (8:1–4); Set me as a seal upon thine heart: for love is strong as death; Many waters cannot quench love (8:5–7); We have a little sister; Solomon had a vineyard at Baalhamon; Make haste, my beloved (8:8–14)."
  ],

  characters: [
    { id: "beloved", name: "The beloved", aliases: [], re: "my beloved|thy beloved|My beloved", role: "He whom my soul loveth (1:7, 3:1)",
      summary: "He is unto me as a cluster of camphire in the vineyards of Engedi (1:14). He brought me to the banqueting house, and his banner over me was love (2:4). He cometh leaping upon the mountains: Rise up, my love, my fair one, and come away (2:8–10). He knocketh: Open to me, my sister, my love; then he had withdrawn himself (5:2–6). My beloved is white and ruddy, the chiefest among ten thousand; he is altogether lovely (5:10–16)." },
    { id: "love", name: "His love, his spouse", aliases: [], re: "my love|my spouse|my sister, my spouse|fairest among women", role: "My love, my sister, my spouse (4:9–10)",
      summary: "I am black, but comely, O ye daughters of Jerusalem (1:5). I am the rose of Sharon, and the lily of the valleys (2:1). By night on my bed I sought him whom my soul loveth (3:1). Thou art all fair, my love; there is no spot in thee (4:7). A garden inclosed is my sister, my spouse (4:12). I am my beloved's, and my beloved is mine (6:3). Set me as a seal upon thine heart: for love is strong as death (8:6)." },
    { id: "daughters", name: "The daughters of Jerusalem", aliases: [], re: "daughters of Jerusalem|daughters of Zion", role: "Addressed in the song (1:5)",
      summary: "I charge you, O ye daughters of Jerusalem, that ye stir not up, nor awake my love, till he please (2:7, 3:5, 8:4). What is thy beloved more than another beloved, O thou fairest among women? (5:9). Whither is thy beloved gone? (6:1)." },
    { id: "shulamite", name: "The Shulamite", aliases: ["Shulamite"], role: "Called to return (6:13)",
      summary: "Return, return, O Shulamite; return, return, that we may look upon thee. What will ye see in the Shulamite? As it were the company of two armies (6:13)." },
    { id: "solomon", name: "Solomon", aliases: ["Solomon"], role: "The song of songs, which is Solomon's (1:1)",
      summary: "As the curtains of Solomon (1:5). Behold his bed, which is Solomon's; threescore valiant men are about it (3:7). King Solomon made himself a chariot of the wood of Lebanon (3:9). Behold king Solomon with the crown wherewith his mother crowned him (3:11). Solomon had a vineyard at Baalhamon; thou, O Solomon, must have a thousand (8:11–12)." }
  ],

  incidents: [
    { id: "w001", title: "Better than wine", ch: 1, v1: 1, v2: 8, chars: ["solomon", "love", "daughters", "beloved"], summary: "The song of songs, which is Solomon's. Let him kiss me with the kisses of his mouth: for thy love is better than wine. I am black, but comely, O ye daughters of Jerusalem. Tell me, O thou whom my soul loveth, where thou feedest. If thou know not, O thou fairest among women, go thy way forth by the footsteps of the flock." },
    { id: "w002", title: "Thou hast doves' eyes", ch: 1, v1: 9, v2: 17, chars: ["love", "beloved"], summary: "I have compared thee, O my love, to a company of horses in Pharaoh's chariots. A bundle of myrrh is my wellbeloved unto me. Behold, thou art fair, my love; thou hast doves' eyes. Behold, thou art fair, my beloved. The beams of our house are cedar." },
    { id: "w003", title: "The rose of Sharon", ch: 2, v1: 1, v2: 7, chars: ["love", "beloved", "daughters"], summary: "I am the rose of Sharon, and the lily of the valleys. As the lily among thorns, so is my love among the daughters. As the apple tree among the trees of the wood, so is my beloved among the sons. He brought me to the banqueting house, and his banner over me was love. I charge you, O ye daughters of Jerusalem, stir not up, nor awake my love." },
    { id: "w004", title: "The winter is past", ch: 2, v1: 8, v2: 17, chars: ["beloved", "love"], summary: "The voice of my beloved! he cometh leaping upon the mountains. Rise up, my love, my fair one, and come away. For, lo, the winter is past, the rain is over and gone; the time of the singing of birds is come. Take us the foxes, the little foxes, that spoil the vines. My beloved is mine, and I am his: he feedeth among the lilies." },
    { id: "w005", title: "Him whom my soul loveth", ch: 3, v1: 1, v2: 5, chars: ["love", "daughters"], summary: "By night on my bed I sought him whom my soul loveth: I sought him, but I found him not. The watchmen found me: Saw ye him whom my soul loveth? I found him whom my soul loveth: I held him, and would not let him go." },
    { id: "w006", title: "King Solomon's chariot", ch: 3, v1: 6, v2: 11, chars: ["solomon", "daughters"], summary: "Who is this that cometh out of the wilderness like pillars of smoke? Behold his bed, which is Solomon's; threescore valiant men are about it. King Solomon made himself a chariot of the wood of Lebanon. Go forth, O ye daughters of Zion, and behold king Solomon with the crown wherewith his mother crowned him." },
    { id: "w007", title: "No spot in thee", ch: 4, v1: 1, v2: 7, chars: ["love"], summary: "Behold, thou art fair, my love; thou hast doves' eyes within thy locks. Thy lips are like a thread of scarlet. Thy neck is like the tower of David builded for an armoury. Thou art all fair, my love; there is no spot in thee." },
    { id: "w008", title: "A garden inclosed", ch: 4, v1: 8, v2: 16, chars: ["love"], summary: "Come with me from Lebanon, my spouse. Thou hast ravished my heart, my sister, my spouse. How much better is thy love than wine! A garden inclosed is my sister, my spouse; a spring shut up, a fountain sealed. Awake, O north wind; and come, thou south; blow upon my garden." },
    { id: "w009", title: "My beloved knocketh", ch: 5, v1: 1, v2: 8, chars: ["beloved", "love", "daughters"], summary: "I am come into my garden, my sister, my spouse. I sleep, but my heart waketh: it is the voice of my beloved that knocketh. I opened to my beloved; but my beloved had withdrawn himself: I sought him, but I could not find him. The watchmen smote me. I charge you, O daughters of Jerusalem, tell him, that I am sick of love." },
    { id: "w010", title: "Altogether lovely", ch: 5, v1: 9, v2: 16, chars: ["daughters", "beloved", "love"], summary: "What is thy beloved more than another beloved, O thou fairest among women? My beloved is white and ruddy, the chiefest among ten thousand. His head is as the most fine gold. His mouth is most sweet: yea, he is altogether lovely. This is my beloved, and this is my friend, O daughters of Jerusalem." },
    { id: "w011", title: "I am my beloved's", ch: 6, v1: 1, v2: 3, chars: ["daughters", "beloved", "love"], summary: "Whither is thy beloved gone, O thou fairest among women? My beloved is gone down into his garden, to the beds of spices. I am my beloved's, and my beloved is mine: he feedeth among the lilies." },
    { id: "w012", title: "Terrible as an army with banners", ch: 6, v1: 4, v2: 12, chars: ["love"], summary: "Thou art beautiful, O my love, as Tirzah, comely as Jerusalem, terrible as an army with banners. There are threescore queens, and fourscore concubines: my dove, my undefiled is but one. Who is she that looketh forth as the morning, fair as the moon, clear as the sun?" },
    { id: "w013", title: "Return, O Shulamite", ch: 6, v1: 13, v2: 13, chars: ["shulamite"], summary: "Return, return, O Shulamite; return, return, that we may look upon thee. What will ye see in the Shulamite? As it were the company of two armies." },
    { id: "w014", title: "O prince's daughter", ch: 7, v1: 1, v2: 9, chars: ["love", "beloved"], summary: "How beautiful are thy feet with shoes, O prince's daughter! Thy neck is as a tower of ivory. This thy stature is like to a palm tree. How fair and how pleasant art thou, O love, for delights!" },
    { id: "w015", title: "His desire is toward me", ch: 7, v1: 10, v2: 13, chars: ["beloved", "love"], summary: "I am my beloved's, and his desire is toward me. Come, my beloved, let us go forth into the field; let us get up early to the vineyards. The mandrakes give a smell." },
    { id: "w016", title: "My mother's house", ch: 8, v1: 1, v2: 4, chars: ["love", "daughters"], summary: "O that thou wert as my brother! I would bring thee into my mother's house. His left hand should be under my head. I charge you, O daughters of Jerusalem, that ye stir not up, nor awake my love, until he please." },
    { id: "w017", title: "Love is strong as death", ch: 8, v1: 5, v2: 7, chars: ["love", "beloved"], summary: "Who is this that cometh up from the wilderness, leaning upon her beloved? Set me as a seal upon thine heart, as a seal upon thine arm: for love is strong as death; jealousy is cruel as the grave. Many waters cannot quench love, neither can the floods drown it." },
    { id: "w018", title: "A vineyard at Baalhamon", ch: 8, v1: 8, v2: 14, chars: ["solomon", "beloved"], summary: "We have a little sister: if she be a wall, we will build upon her a palace of silver. Solomon had a vineyard at Baalhamon; thou, O Solomon, must have a thousand. Make haste, my beloved, and be thou like to a roe or to a young hart upon the mountains of spices." }
  ],

  places: [
    "Jerusalem", "Kedar", "Engedi", "Sharon", "Lebanon", "Amana", "Shenir", "Hermon", "Gilead", "Tirzah", "Heshbon", "Carmel", "Baalhamon"
  ],

  // Lengths of time the text states, with the words it uses
  spans: [
  ]
};
