# Bible explorer

An interactive study site for books of the Bible, using the King James Version text. It currently covers Joshua and Judges. Pick a book from the menu at the top.

**Live site:** https://d3narius.github.io/bible-explorer/

The earlier Judges-only site is still at https://d3narius.github.io/judges-explorer/.

## Features

- **Timeline**:
  - Judges: every period whose length the text states, placed one after another in book order. The scale counts stated years, not dates.
  - Joshua: every length of time, age, and date the text states, each shown on its own, because the text does not say how they line up.
- **Characters**: people in each book, each with a short profile, a chart of where they appear by chapter, verse references, and a mind map of the passages they appear in. A person who is also in another book gets an "Also in" section with their references there (see [Cross-book links](#cross-book-links)).
- **Word frequency** for a whole book or any chapter, shown as a word cloud and a top-25 list. Options to hide common words, merge plurals, and show the words most distinctive to a chapter. Click a word to see every verse that uses it.
- **Chapter maps** linking each chapter's incidents, people, places, and neighboring chapters, with the full chapter text below.
- **Search** across the current book's verses (whole-word matching), characters, and places.

The site is plain HTML, CSS, and JavaScript with no dependencies or build step, and works on phones and desktops. Links from the Judges-only site, such as `#/chapters/5`, open the same page in Judges.

## Files

| File | Contents |
| --- | --- |
| `index.html` | Page shell |
| `app.js` | Views, routing, mind maps, word cloud, and search |
| `style.css` | Light, responsive theme |
| `data/<book>_kjv.js` | KJV text of the book, verse by verse |
| `data/curated_<book>.js` | Characters, incidents, places, timeline, and chapter summaries for the book |
| `data/links.js` | The same person in more than one book, with the matching wording from each |

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Cross-book links

A character is linked across books only when both books describe them in the same words. The matching wording from each book is shown on the character page, with its verse:

| Person | Joshua | Judges | Matching wording |
| --- | --- | --- | --- |
| Joshua | 24:29 | 2:8 | "Joshua the son of Nun, the servant of the Lord, died, being an hundred and ten years old" |
| Caleb | 15:16 | 1:12 | "Caleb said, He that smiteth Kirjathsepher, and taketh it, to him will I give Achsah my daughter to wife" |
| Othniel | 15:17 | 1:13 | "Othniel the son of Kenaz", Caleb's brother, who takes Kirjathsepher and is given Achsah |
| Achsah | 15:16 | 1:12 | "to him will I give Achsah my daughter to wife" |
| Phinehas | 22:13 | 20:28 | "Phinehas the son of Eleazar" |

A shared name alone is not enough. Jabin stays unlinked: Joshua 11:1 has "Jabin king of Hazor" and Judges 4:2 has "Jabin king of Canaan, that reigned in Hazor", but neither book says they are the same man.

## Sources and notes

- Scripture text: King James Version (Authorized Version), public domain outside the United Kingdom. Text taken from christianity.com ([Joshua](https://www.christianity.com/bible/kjv/joshua/), [Judges](https://www.christianity.com/bible/kjv/judges/)); that site's section headings are not included.
- Character profiles, incident summaries, chapter summaries, and timeline entries are paraphrases of the KJV text written for this site. Each statement cites the verse it comes from, and nothing is included that the text does not state.
