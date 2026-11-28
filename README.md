# Bible explorer

An interactive study site for books of the Bible, using the King James Version text. It currently covers Joshua and Judges. Pick a book from the menu at the top.

**Live site:** https://d3narius.github.io/bible-explorer/

The earlier Judges-only site is still at https://d3narius.github.io/judges-explorer/.

## Features

- **Timeline**:
  - Judges: every period whose length the text states, placed one after another in book order. The scale counts stated years, not dates.
  - Joshua: every length of time, age, and date the text states, each shown on its own, because the text does not say how they line up.
- **Characters**: people in each book, each with a short profile, a chart of where they appear by chapter, verse references, and a mind map of the passages they appear in.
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

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Sources and notes

- Scripture text: King James Version (Authorized Version), public domain outside the United Kingdom. Text taken from christianity.com ([Joshua](https://www.christianity.com/bible/kjv/joshua/), [Judges](https://www.christianity.com/bible/kjv/judges/)); that site's section headings are not included.
- Character profiles, incident summaries, chapter summaries, and timeline entries are paraphrases of the KJV text written for this site. Each statement cites the verse it comes from, and nothing is included that the text does not state.
