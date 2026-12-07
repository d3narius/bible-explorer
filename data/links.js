// Characters who appear in more than one book. A pair is listed only when
// both books describe the person in the same words; a shared name alone is
// not enough (Jabin king of Hazor in Joshua 11:1 and Jabin who reigned in
// Hazor in Judges 4:2 are not said to be the same man). Each quote must
// appear in the KJV verse; check_data.js checks this.
window.LINKS = [
  { ids: { joshua: "joshua", judges: "joshua" }, evidence: [
    { book: "joshua", ref: "24:29", quote: "Joshua the son of Nun, the servant of the LORD, died, being an hundred and ten years old" },
    { book: "judges", ref: "2:8", quote: "Joshua the son of Nun, the servant of the LORD, died, being an hundred and ten years old" } ] },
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
    { book: "judges", ref: "20:28", quote: "Phinehas, the son of Eleazar, the son of Aaron" } ] },
  { ids: { exodus: "moses", leviticus: "moses" }, evidence: [
    { book: "exodus", ref: "28:1", quote: "Aaron thy brother" },
    { book: "leviticus", ref: "16:2", quote: "Aaron thy brother" } ] },
  { ids: { leviticus: "moses", numbers: "moses" }, evidence: [
    { book: "leviticus", ref: "16:2", quote: "Speak unto Aaron thy brother" },
    { book: "numbers", ref: "20:8", quote: "Aaron thy brother" } ] },
  { ids: { numbers: "moses", deuteronomy: "moses" }, evidence: [
    { book: "numbers", ref: "27:12", quote: "Get thee up into this mount Abarim" },
    { book: "deuteronomy", ref: "32:49", quote: "Get thee up into this mountain Abarim" } ] },
  { ids: { deuteronomy: "moses", joshua: "moses" }, evidence: [
    { book: "deuteronomy", ref: "34:5", quote: "Moses the servant of the LORD died" },
    { book: "joshua", ref: "1:1", quote: "after the death of Moses the servant of the LORD" } ] },
  { ids: { exodus: "aaron", leviticus: "aaron" }, evidence: [
    { book: "exodus", ref: "28:1", quote: "Aaron thy brother" },
    { book: "leviticus", ref: "16:2", quote: "Aaron thy brother" } ] },
  { ids: { leviticus: "aaron", numbers: "aaron" }, evidence: [
    { book: "leviticus", ref: "16:2", quote: "Aaron thy brother" },
    { book: "numbers", ref: "20:8", quote: "Aaron thy brother" } ] },
  { ids: { numbers: "aaron", deuteronomy: "aaron" }, evidence: [
    { book: "numbers", ref: "33:38", quote: "Aaron the priest went up into mount Hor" },
    { book: "deuteronomy", ref: "32:50", quote: "Aaron thy brother died in mount Hor" } ] },
  { ids: { exodus: "joshua", numbers: "joshua" }, evidence: [
    { book: "exodus", ref: "33:11", quote: "his servant Joshua, the son of Nun" },
    { book: "numbers", ref: "11:28", quote: "Joshua the son of Nun, the servant of Moses" } ] },
  { ids: { numbers: "joshua", deuteronomy: "joshua" }, evidence: [
    { book: "numbers", ref: "27:18", quote: "Take thee Joshua the son of Nun, a man in whom is the spirit, and lay thine hand upon him" },
    { book: "deuteronomy", ref: "34:9", quote: "Joshua the son of Nun was full of the spirit of wisdom; for Moses had laid his hands upon him" } ] },
  { ids: { deuteronomy: "joshua", joshua: "joshua" }, evidence: [
    { book: "deuteronomy", ref: "1:38", quote: "Joshua the son of Nun" },
    { book: "joshua", ref: "1:1", quote: "Joshua the son of Nun, Moses' minister" } ] },
  { ids: { numbers: "caleb", deuteronomy: "caleb" }, evidence: [
    { book: "numbers", ref: "14:24", quote: "my servant Caleb, because he had another spirit with him, and hath followed me fully" },
    { book: "deuteronomy", ref: "1:36", quote: "Save Caleb the son of Jephunneh; he shall see it" } ] },
  { ids: { deuteronomy: "caleb", joshua: "caleb" }, evidence: [
    { book: "deuteronomy", ref: "1:36", quote: "Caleb the son of Jephunneh" },
    { book: "joshua", ref: "14:6", quote: "Caleb the son of Jephunneh" } ] },
  { ids: { exodus: "eleazar", leviticus: "eleazar" }, evidence: [
    { book: "exodus", ref: "6:23", quote: "Nadab, and Abihu, Eleazar, and Ithamar" },
    { book: "leviticus", ref: "10:6", quote: "unto Eleazar and unto Ithamar, his sons" } ] },
  { ids: { leviticus: "eleazar", numbers: "eleazar" }, evidence: [
    { book: "leviticus", ref: "10:12", quote: "unto Eleazar and unto Ithamar, his sons that were left" },
    { book: "numbers", ref: "3:4", quote: "Eleazar and Ithamar ministered in the priest's office in the sight of Aaron their father" } ] },
  { ids: { numbers: "eleazar", deuteronomy: "eleazar" }, evidence: [
    { book: "numbers", ref: "20:28", quote: "put them upon Eleazar his son; and Aaron died there" },
    { book: "deuteronomy", ref: "10:6", quote: "there Aaron died, and there he was buried; and Eleazar his son ministered in the priest's office in his stead" } ] },
  { ids: { deuteronomy: "eleazar", joshua: "eleazar" }, evidence: [
    { book: "deuteronomy", ref: "10:6", quote: "Eleazar his son" },
    { book: "joshua", ref: "24:33", quote: "Eleazar the son of Aaron" } ] },
  { ids: { exodus: "ithamar", leviticus: "ithamar" }, evidence: [
    { book: "exodus", ref: "6:23", quote: "Nadab, and Abihu, Eleazar, and Ithamar" },
    { book: "leviticus", ref: "10:6", quote: "unto Eleazar and unto Ithamar, his sons" } ] },
  { ids: { leviticus: "ithamar", numbers: "ithamar" }, evidence: [
    { book: "leviticus", ref: "10:12", quote: "unto Eleazar and unto Ithamar, his sons that were left" },
    { book: "numbers", ref: "3:4", quote: "Eleazar and Ithamar ministered in the priest's office in the sight of Aaron their father" } ] },
  { ids: { exodus: "nadab", leviticus: "nadab" }, evidence: [
    { book: "exodus", ref: "6:23", quote: "she bare him Nadab, and Abihu" },
    { book: "leviticus", ref: "10:1", quote: "Nadab and Abihu, the sons of Aaron" } ] },
  { ids: { exodus: "abihu", leviticus: "abihu" }, evidence: [
    { book: "exodus", ref: "6:23", quote: "she bare him Nadab, and Abihu" },
    { book: "leviticus", ref: "10:1", quote: "Nadab and Abihu, the sons of Aaron" } ] },
  { ids: { leviticus: "nadab", numbers: "nadab-abihu" }, evidence: [
    { book: "leviticus", ref: "10:1", quote: "offered strange fire before the LORD" },
    { book: "numbers", ref: "3:4", quote: "when they offered strange fire before the LORD" } ] },
  { ids: { leviticus: "abihu", numbers: "nadab-abihu" }, evidence: [
    { book: "leviticus", ref: "10:1", quote: "offered strange fire before the LORD" },
    { book: "numbers", ref: "3:4", quote: "when they offered strange fire before the LORD" } ] },
  { ids: { exodus: "miriam", numbers: "miriam" }, evidence: [
    { book: "exodus", ref: "15:20", quote: "Miriam the prophetess, the sister of Aaron" },
    { book: "numbers", ref: "26:59", quote: "Aaron and Moses, and Miriam their sister" } ] },
  { ids: { numbers: "phinehas", joshua: "phinehas" }, evidence: [
    { book: "numbers", ref: "25:7", quote: "Phinehas, the son of Eleazar, the son of Aaron the priest" },
    { book: "joshua", ref: "22:13", quote: "Phinehas the son of Eleazar the priest" } ] },
  { ids: { numbers: "phinehas", judges: "phinehas" }, evidence: [
    { book: "numbers", ref: "25:7", quote: "Phinehas, the son of Eleazar, the son of Aaron" },
    { book: "judges", ref: "20:28", quote: "Phinehas, the son of Eleazar, the son of Aaron" } ] },
  { ids: { numbers: "balaam", deuteronomy: "balaam" }, evidence: [
    { book: "numbers", ref: "22:5", quote: "Balaam the son of Beor to Pethor" },
    { book: "deuteronomy", ref: "23:4", quote: "Balaam the son of Beor of Pethor" } ] },
  { ids: { deuteronomy: "balaam", joshua: "balaam" }, evidence: [
    { book: "deuteronomy", ref: "23:4", quote: "Balaam the son of Beor" },
    { book: "joshua", ref: "13:22", quote: "Balaam also the son of Beor" } ] },
  { ids: { numbers: "balak", joshua: "balak" }, evidence: [
    { book: "numbers", ref: "22:2", quote: "Balak the son of Zippor" },
    { book: "joshua", ref: "24:9", quote: "Balak the son of Zippor" } ] },
  { ids: { numbers: "sihon", deuteronomy: "sihon" }, evidence: [
    { book: "numbers", ref: "21:21", quote: "Sihon king of the Amorites" },
    { book: "deuteronomy", ref: "1:4", quote: "Sihon the king of the Amorites, which dwelt in Heshbon" } ] },
  { ids: { deuteronomy: "sihon", joshua: "sihon" }, evidence: [
    { book: "deuteronomy", ref: "1:4", quote: "Sihon the king of the Amorites, which dwelt in Heshbon" },
    { book: "joshua", ref: "12:2", quote: "Sihon king of the Amorites, who dwelt in Heshbon" } ] },
  { ids: { numbers: "og", deuteronomy: "og" }, evidence: [
    { book: "numbers", ref: "21:33", quote: "Og the king of Bashan" },
    { book: "deuteronomy", ref: "1:4", quote: "Og the king of Bashan" } ] },
  { ids: { deuteronomy: "og", joshua: "og" }, evidence: [
    { book: "deuteronomy", ref: "3:11", quote: "Og king of Bashan remained of the remnant of giants" },
    { book: "joshua", ref: "12:4", quote: "Og king of Bashan, which was of the remnant of the giants" } ] },
  { ids: { numbers: "dathan-abiram", deuteronomy: "dathan-abiram" }, evidence: [
    { book: "numbers", ref: "16:1", quote: "Dathan and Abiram, the sons of Eliab" },
    { book: "deuteronomy", ref: "11:6", quote: "Dathan and Abiram, the sons of Eliab" } ] },
  { ids: { numbers: "zelophehad", joshua: "zelophehad" }, evidence: [
    { book: "numbers", ref: "27:1", quote: "the daughters of Zelophehad, the son of Hepher" },
    { book: "joshua", ref: "17:3", quote: "Zelophehad, the son of Hepher" } ] }
];
