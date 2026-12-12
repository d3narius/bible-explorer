// Every statement here must be checkable against the KJV text of Lamentations.
// Verse references in parentheses (chapter:verse) become links in the site.
// The book names no person. The two entries under characters are the
// daughter of Zion, whom the text addresses and mourns, and "the man that
// hath seen affliction" who speaks in chapter 3, listed by the text's words.
(window.CURATED = window.CURATED || {}).lamentations = {
  chapterSummaries: [
    "How doth the city sit solitary, that was full of people! how is she become as a widow! (1:1–11); Is it nothing to you, all ye that pass by? see if there be any sorrow like unto my sorrow; The LORD is righteous; for I have rebelled against his commandment (1:12–22).",
    "How hath the Lord covered the daughter of Zion with a cloud in his anger; The Lord was as an enemy (2:1–10); Mine eyes do fail with tears; Is this the city that men call The perfection of beauty? The LORD hath done that which he had devised (2:11–22).",
    "I am the man that hath seen affliction by the rod of his wrath (3:1–20); It is of the LORD'S mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness (3:21–39); Let us search and try our ways, and turn again to the LORD (3:40–54); I called upon thy name, O LORD, out of the low dungeon: thou saidst, Fear not (3:55–66).",
    "How is the gold become dim! the punishment of the daughter of my people is greater than the punishment of the sin of Sodom (4:1–10); For the sins of her prophets, and the iniquities of her priests (4:11–16); The breath of our nostrils, the anointed of the LORD, was taken in their pits; O daughter of Edom; The punishment of thine iniquity is accomplished, O daughter of Zion (4:17–22).",
    "Remember, O LORD, what is come upon us; Our fathers have sinned, and are not; and we have borne their iniquities; The crown is fallen from our head (5:1–18); Thou, O LORD, remainest for ever; Turn thou us unto thee, O LORD, and we shall be turned; renew our days as of old (5:19–22)."
  ],

  characters: [
    { id: "daughter-of-zion", name: "The daughter of Zion", aliases: [], re: "daughter of Zion|daughter of Jerusalem", role: "Addressed and mourned in the book (2:13)",
      summary: "From the daughter of Zion all her beauty is departed (1:6). How hath the Lord covered the daughter of Zion with a cloud in his anger (2:1). What thing shall I liken to thee, O daughter of Jerusalem? (2:13). They hiss and wag their head at the daughter of Jerusalem (2:15). The punishment of thine iniquity is accomplished, O daughter of Zion; he will no more carry thee away into captivity (4:22)." },
    { id: "the-man", name: "The man that hath seen affliction", aliases: [], re: "I am the man that hath seen affliction", role: "Speaks in chapter 3 (3:1)",
      summary: "I am the man that hath seen affliction by the rod of his wrath (3:1). He hath set me in dark places (3:6). This I recall to my mind, therefore have I hope (3:21). I called upon thy name, O LORD, out of the low dungeon (3:55). Thou drewest near in the day that I called upon thee: thou saidst, Fear not (3:57)." }
  ],

  incidents: [
    { id: "l001", title: "How doth the city sit solitary", ch: 1, v1: 1, v2: 11, chars: ["daughter-of-zion"], summary: "How doth the city sit solitary, that was full of people! how is she become as a widow! She weepeth sore in the night. Judah is gone into captivity. The ways of Zion do mourn. From the daughter of Zion all her beauty is departed. Jerusalem hath grievously sinned. All her people sigh, they seek bread." },
    { id: "l002", title: "Any sorrow like unto my sorrow", ch: 1, v1: 12, v2: 22, chars: [], summary: "Is it nothing to you, all ye that pass by? behold, and see if there be any sorrow like unto my sorrow, wherewith the LORD hath afflicted me. Zion spreadeth forth her hands, and there is none to comfort her. The LORD is righteous; for I have rebelled against his commandment. Behold, O LORD; for I am in distress." },
    { id: "l003", title: "The Lord was as an enemy", ch: 2, v1: 1, v2: 10, chars: ["daughter-of-zion"], summary: "How hath the Lord covered the daughter of Zion with a cloud in his anger, and cast down the beauty of Israel. The Lord was as an enemy: he hath swallowed up Israel. The Lord hath cast off his altar, he hath abhorred his sanctuary. The LORD hath purposed to destroy the wall of the daughter of Zion. The elders sit upon the ground, and keep silence." },
    { id: "l004", title: "The perfection of beauty", ch: 2, v1: 11, v2: 22, chars: ["daughter-of-zion"], summary: "Mine eyes do fail with tears; the children and the sucklings swoon in the streets. What thing shall I liken to thee, O daughter of Jerusalem? Thy prophets have seen vain and foolish things for thee. All that pass by hiss: Is this the city that men call The perfection of beauty, The joy of the whole earth? The LORD hath done that which he had devised. Arise, cry out in the night." },
    { id: "l005", title: "The man that hath seen affliction", ch: 3, v1: 1, v2: 20, chars: ["the-man"], summary: "I am the man that hath seen affliction by the rod of his wrath. He hath led me into darkness. He hath hedged me about, that I cannot get out. When I cry and shout, he shutteth out my prayer. He hath made me drunken with wormwood. My strength and my hope is perished from the LORD." },
    { id: "l006", title: "New every morning", ch: 3, v1: 21, v2: 39, chars: ["the-man"], summary: "This I recall to my mind, therefore have I hope. It is of the LORD'S mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness. The LORD is my portion. It is good that a man should both hope and quietly wait for the salvation of the LORD. For the Lord will not cast off for ever. Wherefore doth a living man complain?" },
    { id: "l007", title: "Let us search and try our ways", ch: 3, v1: 40, v2: 54, chars: [], summary: "Let us search and try our ways, and turn again to the LORD. Let us lift up our heart with our hands unto God in the heavens. We have transgressed and have rebelled: thou hast not pardoned. Mine eye runneth down with rivers of water. They have cut off my life in the dungeon, and cast a stone upon me." },
    { id: "l008", title: "Thou saidst, Fear not", ch: 3, v1: 55, v2: 66, chars: ["the-man"], summary: "I called upon thy name, O LORD, out of the low dungeon. Thou hast heard my voice. Thou drewest near in the day that I called upon thee: thou saidst, Fear not. O Lord, thou hast pleaded the causes of my soul; thou hast redeemed my life. Render unto them a recompence, O LORD." },
    { id: "l009", title: "How is the gold become dim", ch: 4, v1: 1, v2: 10, chars: [], summary: "How is the gold become dim! The precious sons of Zion, how are they esteemed as earthen pitchers! The tongue of the sucking child cleaveth to the roof of his mouth for thirst. The punishment of the daughter of my people is greater than the punishment of the sin of Sodom. They that be slain with the sword are better than they that be slain with hunger." },
    { id: "l010", title: "The sins of her prophets", ch: 4, v1: 11, v2: 16, chars: [], summary: "The LORD hath accomplished his fury. The kings of the earth would not have believed that the adversary and the enemy should have entered into the gates of Jerusalem. For the sins of her prophets, and the iniquities of her priests, that have shed the blood of the just. Depart ye; it is unclean. The anger of the LORD hath divided them." },
    { id: "l011", title: "The anointed of the LORD", ch: 4, v1: 17, v2: 22, chars: ["daughter-of-zion"], summary: "Our persecutors are swifter than the eagles of the heaven. The breath of our nostrils, the anointed of the LORD, was taken in their pits, of whom we said, Under his shadow we shall live among the heathen. Rejoice, O daughter of Edom: the cup also shall pass through unto thee. The punishment of thine iniquity is accomplished, O daughter of Zion." },
    { id: "l012", title: "Remember, O LORD", ch: 5, v1: 1, v2: 18, chars: [], summary: "Remember, O LORD, what is come upon us. Our inheritance is turned to strangers. We are orphans and fatherless. Our fathers have sinned, and are not; and we have borne their iniquities. Servants have ruled over us. The crown is fallen from our head: woe unto us, that we have sinned! Because of the mountain of Zion, which is desolate, the foxes walk upon it." },
    { id: "l013", title: "Renew our days as of old", ch: 5, v1: 19, v2: 22, chars: [], summary: "Thou, O LORD, remainest for ever; thy throne from generation to generation. Wherefore dost thou forget us for ever? Turn thou us unto thee, O LORD, and we shall be turned; renew our days as of old. But thou hast utterly rejected us." }
  ],

  places: [
    "Jerusalem", "Zion", "Judah", "Sodom", "Edom", "Uz", "Egypt", "Assyria"
  ],

  // Lengths of time the text states, with the words it uses
  spans: [
  ]
};
