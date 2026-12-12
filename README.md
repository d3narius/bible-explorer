# Bible explorer

An interactive study site for books of the Bible, using the King James Version text. It covers Genesis, Exodus, Leviticus, Numbers, Deuteronomy, Joshua, Judges, Ruth, 1 and 2 Samuel, 1 and 2 Kings, 1 and 2 Chronicles, Ezra, Nehemiah, Esther, Job, Psalms, Proverbs, Ecclesiastes, the Song of Solomon, Isaiah, Jeremiah, Lamentations, Ezekiel, Daniel, Hosea, Joel, Amos, Obadiah, Jonah, Micah, Nahum, Habakkuk, and Zephaniah from the Old Testament, and all 27 books of the New Testament. The home page lists all 66 books by testament, with a filter; pick a book there, or from the book button at the top of any page.

**Live site:** https://d3narius.github.io/bible-explorer/

The earlier Judges-only site is still at https://d3narius.github.io/judges-explorer/.

## Features

- **Timeline**:
  - Judges: every period whose length the text states, placed one after another in book order. The scale counts stated years, not dates.
  - Lives drawn to scale, wherever the text states how they connect: Adam to Noah, Shem to Terah, Abraham to Jacob, and Joseph (Genesis); Aaron and Moses (Exodus, Numbers, Deuteronomy); Caleb (Joshua); and Moses in Stephen's words (Acts 7:23, 7:30). Every position is a sum of years the text states, such as a father's age when he begat a son, and hovering or tapping a bar shows the verses and the arithmetic. Each chart stops where the text gives no stated link, and says why: Shem's birth is "two years after the flood" without saying from its start or its end (Genesis 11:10); Terah begat Abram, Nahor, and Haran at seventy (11:26) without saying which was born then; Jacob's age at Joseph's birth is not stated.
  - Other books, and below the charts: lengths of time, ages, lifespans, and dates the text states, grouped and each shown on its own with its verse. Bars compare only entries in the same unit.
- **Characters**: people in each book (in the letters and Revelation, the people they name; profiles of Old Testament people say what the letter says of them), each with a short profile, a chart of where they appear by chapter, verse references, and a mind map of the passages they appear in. A person who is also in another book gets an "Also in" section with their references there (see [Cross-book links](#cross-book-links)). When a person is linked to more than one other book, buttons above those sections choose which books to show, in the sections and in the mind map; the choice is remembered in the browser.
- **Word frequency** for a whole book or any chapter, shown as a word cloud and a top-25 list. Options to hide common words, merge plurals, and show the words most distinctive to a chapter. Click a word to see every verse that uses it.
- **Chapter maps** linking each chapter's incidents, people, places, and neighboring chapters, with the full chapter text below.
- **Search** across the current book's verses (whole-word matching), characters, and places.

In the letters and Revelation the "incidents" are the sections of the text, in its order, each with a summary in the text's own words.

The site is plain HTML, CSS, and JavaScript with no dependencies or build step, and works on phones and desktops. Links from the Judges-only site, such as `#/chapters/5`, open the same page in Judges.

## LORD and Lord

The KJV prints the divine name in capitals, LORD, and keeps it distinct from Lord (as in "Oh my Lord, if the LORD be with us", Judges 6:13). The site keeps the text exactly as printed and treats any word printed in capitals (LORD, GOD) as a separate word from its lower-case form:

- Word frequency counts LORD and Lord separately.
- Searching for `LORD` finds only LORD; searching for `lord` or `Lord` finds only Lord, and the results page points to the capitals form.
- Summaries written for the site use LORD wherever the verses they cite do.

## Files

| File | Contents |
| --- | --- |
| `index.html` | Page shell |
| `app.js` | Views, routing, mind maps, word cloud, and search |
| `style.css` | Light, responsive theme |
| `data/<book>_kjv.js` | KJV text of the book, verse by verse |
| `data/curated_<book>.js` | Characters, incidents, places, timeline, and chapter summaries for the book |
| `data/links.js` | The same person in more than one book, with the matching wording from each |
| `data/chains.js` | Lives drawn to scale: each person's place as a sum of stated years, with the verse and words for each number |

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Cross-book links

A character is linked across two books only when both books describe them in the same or matching words. The wording from each book is shown on the character page with its verse, and every quoted phrase is checked against the KJV verse. Links are made between pairs of books:

There are 436 links. Most join the same person across the gospels, Acts, and the letters, or join an Old Testament person to a New Testament book that quotes or describes them (for example Abraham, Genesis 15:6 and Romans 4:3; Rahab, Joshua 6:25, Hebrews 11:31, and James 2:25; Balaam, Numbers 22:28 and 2 Peter 2:16). The full list, with the quoted words, is in `data/links.js`.

A shared name alone is not enough:

- In 1 and 2 Samuel, people who share a name are kept apart unless the text joins them: Abinadab whose house held the ark (1 Samuel 7:1) and Jesse's son Abinadab (16:8); Ahiah (14:3) and Ahimelech (21:1), both called sons of Ahitub; Ahimelech the priest and Ahimelech the Hittite (26:6); Saul's wife Ahinoam (14:50) and David's wife Ahinoam of Jezreel (25:43); Jonathan the son of Saul and Jonathan the son of Abiathar (2 Samuel 15:27); Absalom's sister Tamar (13:1) and his daughter Tamar (14:27); and Jonathan's son Mephibosheth and Rizpah's son Mephibosheth (21:8). Ishui (1 Samuel 14:49) is not joined to Ishbosheth, and Abiathar is not linked between the two books, because 2 Samuel 8:17 names "Ahimelech the son of Abiathar" while 1 Samuel 22:20 names Abiathar a son of Ahimelech.
- In 1 and 2 Kings the text names two kings Jehoram (also Joram), two Ahaziah, two Joash (also Jehoash), two Jehoahaz, and two Benhadad; each is kept apart by the descriptions the text gives (for example "Jehoram the son of Ahab", 2 Kings 3:1, and "Jehoram the son of Jehoshaphat", 8:16). A king is joined to his other name only where the text gives both, as Eliakim renamed Jehoiakim (23:34) and Mattaniah renamed Zedekiah (24:17). Azariah king of Judah (2 Kings 15:1–7) is not joined to the Uzziah of 15:13 and 15:30–34, though the profile notes that the text uses that name in those verses. Jeroboam the son of Nebat and Jeroboam the son of Joash are separate characters.
- 1 and 2 Chronicles are linked to Samuel and Kings only where the wording matches. Where Chronicles spells a name differently the two are not linked: Ornan and Araunah, Uzza and Uzzah, Hadarezer and Hadadezer, Huram and Hiram, Abijah and Abijam, Uzziah and Azariah, Jehoshabeath and Jehosheba, Tilgathpilneser and Tiglathpileser, Necho and Pharaohnechoh. Some linked kings have different figures in the two books, and each profile gives its own book's figure: Ahaziah began to reign at "two and twenty" in 2 Kings 8:26 and at "forty and two" in 2 Chronicles 22:2; Jehoiachin at "eighteen" in 2 Kings 24:8 and at "eight" in 2 Chronicles 36:9.
- Names in the lists of Ezra 2 and Nehemiah 7, such as Nehemiah and Mordecai, are not joined to the Nehemiah and Mordecai who lead those books, and the Ahasuerus of Ezra 4:6 is not joined to the king in Esther; the text does not say they are the same men. In Nehemiah the governor is joined to "the Tirshatha" because 8:9 says "Nehemiah, which is the Tirshatha".
- In the poetry books the speakers are listed by what the text calls them: the Preacher of Ecclesiastes ("the son of David, king in Jerusalem", 1:1) is not joined to Solomon, and the two lovers of the Song of Solomon are listed as "the beloved" and "his love", neither joined to Solomon. Wisdom and the strange woman in Proverbs are listed because the text speaks of each as a woman who speaks and acts.
- Jeremiah gives some names in two spellings: Nebuchadrezzar and Nebuchadnezzar, Coniah and Jeconiah, Jehucal and Jucal, Pashur the son of Melchiah and Pashur the son of Malchiah. Each spelling is listed as its own character, and links to other books use only the spelling those books share.
- Lamentations names no person. Its two character entries are the daughter of Zion, whom the text addresses, and "the man that hath seen affliction" (3:1), who speaks in chapter 3.
- Daniel 1:7 gives the new names: Daniel was named Belteshazzar, Hananiah Shadrach, Mishael Meshach, and Azariah Abednego, so each pair is one character. Darius is described three ways (Darius the Median, 5:31; Darius the son of Ahasuerus, 9:1; Darius the Mede, 11:1); the text does not say these are one man, so they are listed apart.
- Jonah is not linked to "Jonas" in Matthew and Luke, and Hosea is not linked to "Osee" in Romans, because the spellings differ.
- Jabin stays unlinked: Joshua 11:1 has "Jabin king of Hazor" and Judges 4:2 has "Jabin king of Canaan, that reigned in Hazor", but neither book says they are the same man.
- Within Genesis and Exodus, people who share a name or title are kept apart unless the text joins them: the two men called Enoch and the two called Lamech, Abimelech of Gerar in Abraham's day and in Isaac's, the Pharaoh of Abram's day and of Joseph's, and the king of Egypt of Exodus 1–2 (who dies in 2:23) and the Pharaoh of the plagues. Moses' sister in Exodus 2:4 is not named, so she is not joined to Miriam, and Reuel (Exodus 2:18) is not joined to Jethro (Exodus 3:1).
- In Acts, people who share a name are kept apart unless the text joins them: the three men called Ananias (5:1, 9:10, 23:2), Philip one of the seven (6:5, 21:8) and Philip who preached in Samaria (8:5), James the brother of John (12:2) and the James of 15:13 and 21:18, the Agabus of 11:28 and of 21:10, Herod the king (12:1), and Gamaliel (5:34 and 22:3). Saul and Paul are one person, as 13:9 states ("Saul, (who also is called Paul,)").
- Timotheus and Timothy are spelled differently and no verse joins the two spellings, so they are kept apart, even within 2 Corinthians (1:1 and 1:19). Timothy is linked where the words match ("Timothy our brother", 2 Corinthians 1:1 and Philemon 1:1; "our brother Timothy", Hebrews 13:23), and Timotheus likewise.
- The gospels name several men called John, James, Simon, Judas, Joseph, and Herod, and several women called Mary. Each is kept apart unless the text joins them; for example, in Matthew, Mark, and Luke, John the son of Zebedee is the John called with his brother James, and in the Gospel of John the mother of Jesus is not named. Levi (Mark 2:14, Luke 5:27) is not joined to Matthew (Matthew 9:9), and Cephas is not joined to Peter outside John 1:42, which joins them.
- Many names in the letters appear in more than one letter or in Acts without matching descriptions (Gaius, Erastus, Marcus, Aristarchus, Silvanus and Silas, Prisca and Priscilla); these stay unlinked.
- In Revelation the Lamb, one like unto the Son of man, and he that sat upon the white horse are each listed as the text describes them; the dragon is joined to the Devil and Satan because 12:9 and 20:2 say so.

## Sources and notes

- Scripture text: King James Version (Authorized Version), public domain outside the United Kingdom. Text taken from [gratis.bible](https://gratis.bible/en/kjv/), which has no section headings or footnotes. gratis.bible has no text for the one-chapter books Philemon, 2 John, 3 John, and Jude; their KJV text comes from [christianity.com](https://www.christianity.com/bible/kjv/), with its section headings and footnote markers removed. The KJV text from gratis.bible does not include the psalm titles (such as "A Psalm of David"), so the site says nothing about who wrote a psalm; Psalms lists only the people the psalms themselves name. The New Testament has 7,957 verses, matching the standard KJV count. A sample of Joshua and Judges was compared with the earlier christianity.com text: the words matched in every verse, and the only differences were LORD printed in capitals.
- Character profiles, incident summaries, chapter summaries, and timeline entries are paraphrases of the KJV text written for this site. Each statement cites the verse it comes from, and nothing is included that the text does not state. Every timeline entry and every step in a scaled chart quotes the words of its verse, and the stated number is checked against those words.
