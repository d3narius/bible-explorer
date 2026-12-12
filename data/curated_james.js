// Every statement here must be checkable against the KJV text of James.
// Verse references in parentheses (chapter:verse) become links in the site.
// A letter: its "incidents" are the sections of the letter. The writer
// names himself James (1:1); the text does not say which James he is.
(window.CURATED = window.CURATED || {}).james = {
  chapterSummaries: [
    "James writes to the twelve tribes scattered abroad: count it all joy when ye fall into divers temptations; if any of you lack wisdom, let him ask of God (1:1–11); every good gift is from above (1:12–18); be ye doers of the word, and not hearers only; pure religion and undefiled (1:19–27).",
    "Have not the faith of our Lord Jesus Christ with respect of persons (2:1–13); faith, if it hath not works, is dead; Abraham was justified by works when he offered Isaac, and Rahab when she received the messengers (2:14–26).",
    "The tongue is a little member, and boasteth great things; the tongue can no man tame (3:1–12); the wisdom that is from above is first pure, then peaceable (3:13–18).",
    "Friendship of the world is enmity with God; resist the devil, and he will flee from you; draw nigh to God (4:1–10); speak not evil one of another; what is your life? It is even a vapour (4:11–17).",
    "Go to now, ye rich men (5:1–6); be patient unto the coming of the Lord; ye have heard of the patience of Job (5:7–12); the prayer of faith shall save the sick; Elias prayed that it might not rain (5:13–20)."
  ],

  characters: [
    { id: "james", name: "James", aliases: ["James"], role: "A servant of God and of the Lord Jesus Christ (1:1)",
      summary: "He writes to the twelve tribes which are scattered abroad (1:1). The text does not say which James he is." },
    { id: "jesus", name: "Jesus Christ", aliases: ["Jesus"], role: "The Lord of glory (2:1)",
      summary: "Have not the faith of our Lord Jesus Christ, the Lord of glory, with respect of persons (2:1)." },
    { id: "abraham", name: "Abraham", aliases: ["Abraham"], role: "Abraham our father (2:21)",
      summary: "James says Abraham was justified by works, when he had offered Isaac his son upon the altar; Abraham believed God, and it was imputed unto him for righteousness: and he was called the Friend of God (2:21–23)." },
    { id: "isaac", name: "Isaac", aliases: ["Isaac"], role: "Offered upon the altar (2:21)",
      summary: "Abraham offered Isaac his son upon the altar (2:21)." },
    { id: "rahab", name: "Rahab", aliases: ["Rahab"], role: "Rahab the harlot (2:25)",
      summary: "James says Rahab the harlot was justified by works, when she had received the messengers, and had sent them out another way (2:25)." },
    { id: "job", name: "Job", aliases: ["Job"], role: "Named for his patience (5:11)",
      summary: "Ye have heard of the patience of Job, and have seen the end of the Lord (5:11)." },
    { id: "elias", name: "Elias", aliases: ["Elias"], role: "A man subject to like passions as we are (5:17)",
      summary: "He prayed earnestly that it might not rain: and it rained not on the earth by the space of three years and six months; he prayed again, and the heaven gave rain (5:17–18)." },
    { id: "devil", name: "The devil", aliases: ["devil"], role: "Named in James' charge (4:7)",
      summary: "Resist the devil, and he will flee from you (4:7)." }
  ],

  incidents: [
    { id: "s001", title: "Count it all joy", ch: 1, v1: 1, v2: 11, chars: ["james", "jesus"], summary: "James writes to the twelve tribes scattered abroad. Count it all joy when ye fall into divers temptations; the trying of your faith worketh patience. If any of you lack wisdom, let him ask of God. A double minded man is unstable in all his ways." },
    { id: "s002", title: "Every good gift", ch: 1, v1: 12, v2: 18, chars: [], summary: "Blessed is the man that endureth temptation. God cannot be tempted with evil; every man is tempted when he is drawn away of his own lust. Every good gift and every perfect gift is from above." },
    { id: "s003", title: "Doers of the word", ch: 1, v1: 19, v2: 27, chars: [], summary: "Let every man be swift to hear, slow to speak, slow to wrath. Be ye doers of the word, and not hearers only. Pure religion and undefiled is to visit the fatherless and widows, and to keep himself unspotted from the world." },
    { id: "s004", title: "Respect of persons", ch: 2, v1: 1, v2: 13, chars: ["jesus"], summary: "Have not the faith of our Lord Jesus Christ with respect of persons, giving the man with a gold ring a good place and the poor man a footstool. Hath not God chosen the poor of this world rich in faith? Mercy rejoiceth against judgment." },
    { id: "s005", title: "Faith without works is dead", ch: 2, v1: 14, v2: 26, chars: ["abraham", "isaac", "rahab"], summary: "Faith, if it hath not works, is dead. The devils also believe, and tremble. Abraham was justified by works when he offered Isaac; Abraham believed God, and he was called the Friend of God. Rahab the harlot was justified by works. Faith without works is dead also." },
    { id: "s006", title: "The tongue", ch: 3, v1: 1, v2: 12, chars: [], summary: "We put bits in the horses' mouths; the tongue is a little member, and boasteth great things; a fire. The tongue can no man tame. Out of the same mouth proceedeth blessing and cursing." },
    { id: "s007", title: "Wisdom from above", ch: 3, v1: 13, v2: 18, chars: [], summary: "Where envying and strife is, there is confusion. The wisdom that is from above is first pure, then peaceable, gentle, and easy to be intreated." },
    { id: "s008", title: "Resist the devil", ch: 4, v1: 1, v2: 10, chars: ["devil"], summary: "From whence come wars and fightings among you? The friendship of the world is enmity with God. God resisteth the proud, but giveth grace unto the humble. Resist the devil, and he will flee from you. Draw nigh to God, and he will draw nigh to you." },
    { id: "s009", title: "Even a vapour", ch: 4, v1: 11, v2: 17, chars: [], summary: "Speak not evil one of another. Ye know not what shall be on the morrow; what is your life? It is even a vapour. Ye ought to say, If the Lord will. To him that knoweth to do good, and doeth it not, to him it is sin." },
    { id: "s010", title: "Ye rich men", ch: 5, v1: 1, v2: 6, chars: [], summary: "Weep and howl; your riches are corrupted. The hire of the labourers kept back by fraud crieth. Ye have condemned and killed the just." },
    { id: "s011", title: "The patience of Job", ch: 5, v1: 7, v2: 12, chars: ["job"], summary: "Be patient unto the coming of the Lord, as the husbandman waiteth. Take the prophets for an example; ye have heard of the patience of Job. Swear not; let your yea be yea." },
    { id: "s012", title: "The prayer of faith", ch: 5, v1: 13, v2: 20, chars: ["elias"], summary: "Is any sick? let him call for the elders; the prayer of faith shall save the sick. The effectual fervent prayer of a righteous man availeth much: Elias prayed that it might not rain, and it rained not three years and six months. He which converteth the sinner shall save a soul from death." }
  ],

  places: [],

  spans: [
    { group: "Years", label: "In James' words: it rained not when Elias prayed", ref: "5:17", quote: "three years and six months" }
  ]
};
