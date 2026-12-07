# Bible explorer

An interactive study site for books of the Bible, using the King James Version text. It covers Genesis, Exodus, Leviticus, Numbers, Deuteronomy, Joshua, and Judges. Pick a book from the menu at the top.

**Live site:** https://d3narius.github.io/bible-explorer/

The earlier Judges-only site is still at https://d3narius.github.io/judges-explorer/.

## Features

- **Timeline**:
  - Judges: every period whose length the text states, placed one after another in book order. The scale counts stated years, not dates.
  - Lives drawn to scale, wherever the text states how they connect: Adam to Noah, Shem to Terah, Abraham to Jacob, and Joseph (Genesis); Aaron and Moses (Exodus, Numbers, Deuteronomy); and Caleb (Joshua). Every position is a sum of years the text states, such as a father's age when he begat a son, and hovering or tapping a bar shows the verses and the arithmetic. Each chart stops where the text gives no stated link, and says why: Shem's birth is "two years after the flood" without saying from its start or its end (Genesis 11:10); Terah begat Abram, Nahor, and Haran at seventy (11:26) without saying which was born then; Jacob's age at Joseph's birth is not stated.
  - Other books, and below the charts: lengths of time, ages, lifespans, and dates the text states, grouped and each shown on its own with its verse. Bars compare only entries in the same unit.
- **Characters**: people in each book, each with a short profile, a chart of where they appear by chapter, verse references, and a mind map of the passages they appear in. A person who is also in another book gets an "Also in" section with their references there (see [Cross-book links](#cross-book-links)).
- **Word frequency** for a whole book or any chapter, shown as a word cloud and a top-25 list. Options to hide common words, merge plurals, and show the words most distinctive to a chapter. Click a word to see every verse that uses it.
- **Chapter maps** linking each chapter's incidents, people, places, and neighboring chapters, with the full chapter text below.
- **Search** across the current book's verses (whole-word matching), characters, and places.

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

| Person | Books linked |
| --- | --- |
| Moses | Exodus–Leviticus, Leviticus–Numbers, Numbers–Deuteronomy, Deuteronomy–Joshua |
| Aaron | Exodus–Leviticus, Leviticus–Numbers, Numbers–Deuteronomy |
| Joshua | Exodus–Numbers, Numbers–Deuteronomy, Deuteronomy–Joshua, Joshua–Judges |
| Caleb | Numbers–Deuteronomy, Deuteronomy–Joshua, Joshua–Judges |
| Eleazar | Exodus–Leviticus, Leviticus–Numbers, Numbers–Deuteronomy, Deuteronomy–Joshua |
| Ithamar, Nadab, Abihu | Exodus–Leviticus, Leviticus–Numbers |
| Miriam | Exodus–Numbers |
| Phinehas | Numbers–Joshua, Numbers–Judges, Joshua–Judges |
| Balaam | Numbers–Deuteronomy, Deuteronomy–Joshua |
| Balak | Numbers–Joshua |
| Sihon, Og | Numbers–Deuteronomy, Deuteronomy–Joshua |
| Dathan and Abiram | Numbers–Deuteronomy |
| Daughters of Zelophehad | Numbers–Joshua |
| Othniel, Achsah | Joshua–Judges |

A shared name alone is not enough:

- Jabin stays unlinked: Joshua 11:1 has "Jabin king of Hazor" and Judges 4:2 has "Jabin king of Canaan, that reigned in Hazor", but neither book says they are the same man.
- Within Genesis and Exodus, people who share a name or title are kept apart unless the text joins them: the two men called Enoch and the two called Lamech, Abimelech of Gerar in Abraham's day and in Isaac's, the Pharaoh of Abram's day and of Joseph's, and the king of Egypt of Exodus 1–2 (who dies in 2:23) and the Pharaoh of the plagues. Moses' sister in Exodus 2:4 is not named, so she is not joined to Miriam, and Reuel (Exodus 2:18) is not joined to Jethro (Exodus 3:1).

## Sources and notes

- Scripture text: King James Version (Authorized Version), public domain outside the United Kingdom. Text taken from [gratis.bible](https://gratis.bible/en/kjv/), which has no section headings or footnotes. A sample of Joshua and Judges was compared with the earlier christianity.com text: the words matched in every verse, and the only differences were LORD printed in capitals.
- Character profiles, incident summaries, chapter summaries, and timeline entries are paraphrases of the KJV text written for this site. Each statement cites the verse it comes from, and nothing is included that the text does not state. Every timeline entry and every step in a scaled chart quotes the words of its verse, and the stated number is checked against those words.
