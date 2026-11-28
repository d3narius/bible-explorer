// Characters who appear in more than one book. A pair is listed only when
// both books describe the person in the same words; a shared name alone is
// not enough (Jabin king of Hazor in Joshua 11:1 and Jabin who reigned in
// Hazor in Judges 4:2 are not said to be the same man). Each quote must
// appear in the KJV verse; check_data.js checks this.
window.LINKS = [
  { ids: { joshua: "joshua", judges: "joshua" }, evidence: [
    { book: "joshua", ref: "24:29", quote: "Joshua the son of Nun, the servant of the Lord, died, being an hundred and ten years old" },
    { book: "judges", ref: "2:8", quote: "Joshua the son of Nun, the servant of the Lord, died, being an hundred and ten years old" } ] },
  { ids: { joshua: "caleb", judges: "caleb" }, evidence: [
    { book: "joshua", ref: "15:16", quote: "Caleb said, He that smiteth Kirjathsepher, and taketh it, to him will I give Achsah my daughter to wife" },
    { book: "judges", ref: "1:12", quote: "Caleb said, He that smiteth Kirjathsepher, and taketh it, to him will I give Achsah my daughter to wife" } ] },
  { ids: { joshua: "othniel", judges: "othniel" }, evidence: [
    { book: "joshua", ref: "15:17", quote: "Othniel the son of Kenaz, the brother of Caleb, took it: and he gave him Achsah his daughter to wife" },
    { book: "judges", ref: "1:13", quote: "Othniel the son of Kenaz, Caleb's younger brother, took it: and he gave him Achsah his daughter to wife" } ] },
  { ids: { joshua: "achsah", judges: "achsah" }, evidence: [
    { book: "joshua", ref: "15:16", quote: "to him will I give Achsah my daughter to wife" },
    { book: "judges", ref: "1:12", quote: "to him will I give Achsah my daughter to wife" } ] },
  { ids: { joshua: "phinehas", judges: "phinehas" }, evidence: [
    { book: "joshua", ref: "22:13", quote: "Phinehas the son of Eleazar the priest" },
    { book: "judges", ref: "20:28", quote: "Phinehas, the son of Eleazar, the son of Aaron" } ] }
];
