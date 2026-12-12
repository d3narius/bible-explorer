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
    { book: "joshua", ref: "17:3", quote: "Zelophehad, the son of Hepher" } ] },
  { ids: { genesis: "abraham", acts: "abraham" }, evidence: [
    { book: "genesis", ref: "12:1", quote: "Get thee out of thy country, and from thy kindred" },
    { book: "acts", ref: "7:3", quote: "Get thee out of thy country, and from thy kindred" } ] },
  { ids: { genesis: "joseph", acts: "joseph" }, evidence: [
    { book: "genesis", ref: "45:4", quote: "I am Joseph your brother, whom ye sold into Egypt" },
    { book: "acts", ref: "7:9", quote: "sold Joseph into Egypt" } ] },
  { ids: { exodus: "moses", acts: "moses" }, evidence: [
    { book: "exodus", ref: "3:6", quote: "the God of Abraham, the God of Isaac, and the God of Jacob" },
    { book: "acts", ref: "7:32", quote: "the God of Abraham, and the God of Isaac, and the God of Jacob" } ] },
  { ids: { exodus: "aaron", acts: "aaron" }, evidence: [
    { book: "exodus", ref: "32:1", quote: "make us gods, which shall go before us" },
    { book: "acts", ref: "7:40", quote: "Make us gods to go before us" } ] },
  { ids: { acts: "moses", hebrews: "moses" }, evidence: [
    { book: "acts", ref: "7:21", quote: "Pharaoh's daughter took him up" },
    { book: "hebrews", ref: "11:24", quote: "refused to be called the son of Pharaoh's daughter" } ] },
  { ids: { acts: "jesus", hebrews: "jesus" }, evidence: [
    { book: "acts", ref: "3:15", quote: "whom God hath raised from the dead" },
    { book: "hebrews", ref: "13:20", quote: "brought again from the dead our Lord Jesus" } ] },
  { ids: { exodus: "moses", hebrews: "moses" }, evidence: [
    { book: "exodus", ref: "25:40", quote: "which was shewed thee in the mount" },
    { book: "hebrews", ref: "8:5", quote: "the pattern shewed to thee in the mount" } ] },
  { ids: { numbers: "moses", hebrews: "moses" }, evidence: [
    { book: "numbers", ref: "12:7", quote: "who is faithful in all mine house" },
    { book: "hebrews", ref: "3:5", quote: "Moses verily was faithful in all his house" } ] },
  { ids: { numbers: "aaron", hebrews: "aaron" }, evidence: [
    { book: "numbers", ref: "17:8", quote: "the rod of Aaron for the house of Levi was budded" },
    { book: "hebrews", ref: "9:4", quote: "Aaron's rod that budded" } ] },
  { ids: { genesis: "melchizedek", hebrews: "melchisedec" }, evidence: [
    { book: "genesis", ref: "14:18", quote: "king of Salem" },
    { book: "genesis", ref: "14:18", quote: "the priest of the most high God" },
    { book: "hebrews", ref: "7:1", quote: "king of Salem, priest of the most high God" } ] },
  { ids: { genesis: "abraham", hebrews: "abraham" }, evidence: [
    { book: "genesis", ref: "21:12", quote: "in Isaac shall thy seed be called" },
    { book: "hebrews", ref: "11:18", quote: "in Isaac shall thy seed be called" } ] },
  { ids: { genesis: "isaac", hebrews: "isaac" }, evidence: [
    { book: "genesis", ref: "21:12", quote: "in Isaac shall thy seed be called" },
    { book: "hebrews", ref: "11:18", quote: "in Isaac shall thy seed be called" } ] },
  { ids: { genesis: "esau", hebrews: "esau" }, evidence: [
    { book: "genesis", ref: "25:33", quote: "he sold his birthright unto Jacob" },
    { book: "hebrews", ref: "12:16", quote: "Esau, who for one morsel of meat sold his birthright" } ] },
  { ids: { genesis: "abel", hebrews: "abel" }, evidence: [
    { book: "genesis", ref: "4:4", quote: "the LORD had respect unto Abel and to his offering" },
    { book: "hebrews", ref: "11:4", quote: "Abel offered unto God a more excellent sacrifice than Cain" } ] },
  { ids: { genesis: "enoch", hebrews: "enoch" }, evidence: [
    { book: "genesis", ref: "5:24", quote: "he was not; for God took him" },
    { book: "hebrews", ref: "11:5", quote: "was not found, because God had translated him" } ] },
  { ids: { genesis: "noah", hebrews: "noah" }, evidence: [
    { book: "genesis", ref: "7:1", quote: "Come thou and all thy house into the ark" },
    { book: "hebrews", ref: "11:7", quote: "prepared an ark to the saving of his house" } ] },
  { ids: { genesis: "sarah", hebrews: "sara" }, evidence: [
    { book: "genesis", ref: "21:2", quote: "Sarah conceived, and bare Abraham a son in his old age" },
    { book: "hebrews", ref: "11:11", quote: "was delivered of a child when she was past age" } ] },
  { ids: { genesis: "joseph", hebrews: "joseph" }, evidence: [
    { book: "genesis", ref: "50:25", quote: "ye shall carry up my bones from hence" },
    { book: "hebrews", ref: "11:22", quote: "gave commandment concerning his bones" } ] },
  { ids: { joshua: "rahab", hebrews: "rahab" }, evidence: [
    { book: "joshua", ref: "6:25", quote: "Rahab the harlot" },
    { book: "hebrews", ref: "11:31", quote: "the harlot Rahab" } ] },
  { ids: { matthew: "jesus", acts: "jesus" }, evidence: [
    { book: "matthew", ref: "26:71", quote: "This fellow was also with Jesus of Nazareth" },
    { book: "acts", ref: "2:22", quote: "Jesus of Nazareth" } ] },
  { ids: { matthew: "jesus", hebrews: "jesus" }, evidence: [
    { book: "matthew", ref: "26:28", quote: "this is my blood of the new testament" },
    { book: "hebrews", ref: "9:15", quote: "he is the mediator of the new testament" } ] },
  { ids: { matthew: "peter", acts: "peter" }, evidence: [
    { book: "matthew", ref: "10:2", quote: "Simon, who is called Peter, and Andrew his brother" },
    { book: "matthew", ref: "10:3", quote: "James the son of Alphaeus" },
    { book: "acts", ref: "1:13", quote: "Peter, and James, and John, and Andrew" },
    { book: "acts", ref: "1:13", quote: "James the son of Alphaeus" } ] },
  { ids: { matthew: "judas", acts: "judas" }, evidence: [
    { book: "matthew", ref: "27:8", quote: "that field was called, The field of blood" },
    { book: "acts", ref: "1:19", quote: "that field is called in their proper tongue, Aceldama, that is to say, The field of blood" } ] },
  { ids: { matthew: "james-zebedee", acts: "james-brother-of-john" }, evidence: [
    { book: "matthew", ref: "10:2", quote: "James the son of Zebedee, and John his brother" },
    { book: "acts", ref: "12:2", quote: "James the brother of John" } ] },
  { ids: { matthew: "abraham", genesis: "abraham" }, evidence: [
    { book: "matthew", ref: "1:2", quote: "Abraham begat Isaac" },
    { book: "genesis", ref: "25:19", quote: "Abraham begat Isaac" } ] },
  { ids: { matthew: "abraham", acts: "abraham" }, evidence: [
    { book: "matthew", ref: "22:32", quote: "I am the God of Abraham, and the God of Isaac, and the God of Jacob" },
    { book: "acts", ref: "7:32", quote: "the God of Abraham, and the God of Isaac, and the God of Jacob" } ] },
  { ids: { matthew: "noe", genesis: "noah" }, evidence: [
    { book: "matthew", ref: "24:38", quote: "until the day that Noe entered into the ark" },
    { book: "genesis", ref: "7:7", quote: "Noah went in" },
    { book: "genesis", ref: "7:7", quote: "into the ark" } ] },
  { ids: { matthew: "abel", hebrews: "abel" }, evidence: [
    { book: "matthew", ref: "23:35", quote: "the blood of righteous Abel" },
    { book: "hebrews", ref: "11:4", quote: "he obtained witness that he was righteous" } ] },
  { ids: { mark: "jesus", matthew: "jesus" }, evidence: [
    { book: "mark", ref: "15:26", quote: "THE KING OF THE JEWS" },
    { book: "matthew", ref: "27:37", quote: "THE KING OF THE JEWS" } ] },
  { ids: { mark: "peter", matthew: "peter" }, evidence: [
    { book: "mark", ref: "8:29", quote: "Thou art the Christ" },
    { book: "matthew", ref: "16:16", quote: "Thou art the Christ" } ] },
  { ids: { mark: "andrew", matthew: "andrew" }, evidence: [
    { book: "mark", ref: "1:16", quote: "Andrew his brother casting a net into the sea" },
    { book: "matthew", ref: "4:18", quote: "Andrew his brother, casting a net into the sea" } ] },
  { ids: { mark: "james-zebedee", matthew: "james-zebedee" }, evidence: [
    { book: "mark", ref: "1:19", quote: "James the son of Zebedee, and John his brother" },
    { book: "matthew", ref: "4:21", quote: "James the son of Zebedee, and John his brother" } ] },
  { ids: { mark: "john-zebedee", matthew: "john-zebedee" }, evidence: [
    { book: "mark", ref: "1:19", quote: "James the son of Zebedee, and John his brother" },
    { book: "matthew", ref: "4:21", quote: "James the son of Zebedee, and John his brother" } ] },
  { ids: { mark: "zebedee", matthew: "zebedee" }, evidence: [
    { book: "mark", ref: "1:20", quote: "their father Zebedee" },
    { book: "matthew", ref: "4:21", quote: "Zebedee their father" } ] },
  { ids: { mark: "john-baptist", matthew: "john-baptist" }, evidence: [
    { book: "mark", ref: "1:6", quote: "John was clothed with camel's hair" },
    { book: "matthew", ref: "3:4", quote: "John had his raiment of camel's hair" } ] },
  { ids: { mark: "judas", matthew: "judas" }, evidence: [
    { book: "mark", ref: "3:19", quote: "Judas Iscariot, which also betrayed him" },
    { book: "matthew", ref: "10:4", quote: "Judas Iscariot, who also betrayed him" } ] },
  { ids: { mark: "herod", matthew: "herod-tetrarch" }, evidence: [
    { book: "mark", ref: "6:17", quote: "Herodias' sake, his brother Philip's wife" },
    { book: "matthew", ref: "14:3", quote: "Herodias' sake, his brother Philip's wife" } ] },
  { ids: { mark: "herodias", matthew: "herodias" }, evidence: [
    { book: "mark", ref: "6:17", quote: "Herodias' sake, his brother Philip's wife" },
    { book: "matthew", ref: "14:3", quote: "Herodias' sake, his brother Philip's wife" } ] },
  { ids: { mark: "satan", matthew: "devil" }, evidence: [
    { book: "mark", ref: "1:13", quote: "tempted of Satan" },
    { book: "matthew", ref: "4:10", quote: "Get thee hence, Satan" } ] },
  { ids: { mark: "elias", matthew: "elias" }, evidence: [
    { book: "mark", ref: "9:4", quote: "Elias with Moses" },
    { book: "matthew", ref: "17:3", quote: "Moses and Elias" } ] },
  { ids: { mark: "moses", matthew: "moses" }, evidence: [
    { book: "mark", ref: "9:4", quote: "Elias with Moses" },
    { book: "matthew", ref: "17:3", quote: "Moses and Elias" } ] },
  { ids: { mark: "david", matthew: "david" }, evidence: [
    { book: "mark", ref: "12:36", quote: "The LORD said to my Lord" },
    { book: "matthew", ref: "22:44", quote: "The LORD said unto my Lord" } ] },
  { ids: { mark: "abraham", matthew: "abraham" }, evidence: [
    { book: "mark", ref: "12:26", quote: "I am the God of Abraham" },
    { book: "matthew", ref: "22:32", quote: "I am the God of Abraham" } ] },
  { ids: { mark: "jesus-family", matthew: "jesus-brethren" }, evidence: [
    { book: "mark", ref: "6:3", quote: "the brother of James, and Joses" },
    { book: "matthew", ref: "13:55", quote: "his brethren, James, and Joses" } ] },
  { ids: { mark: "anointing-woman", matthew: "anointing-woman" }, evidence: [
    { book: "mark", ref: "14:3", quote: "in the house of Simon the leper" },
    { book: "matthew", ref: "26:6", quote: "in the house of Simon the leper" } ] },
  { ids: { mark: "pilate", matthew: "pilate" }, evidence: [
    { book: "mark", ref: "15:2", quote: "Art thou the King of the Jews" },
    { book: "matthew", ref: "27:11", quote: "Art thou the King of the Jews" } ] },
  { ids: { mark: "barabbas", matthew: "barabbas" }, evidence: [
    { book: "mark", ref: "15:15", quote: "released Barabbas unto them" },
    { book: "matthew", ref: "27:26", quote: "released he Barabbas unto them" } ] },
  { ids: { mark: "simon-cyrene", matthew: "simon-cyrene" }, evidence: [
    { book: "mark", ref: "15:21", quote: "Simon a Cyrenian" },
    { book: "matthew", ref: "27:32", quote: "a man of Cyrene, Simon by name" } ] },
  { ids: { mark: "joseph-arimathaea", matthew: "joseph-arimathaea" }, evidence: [
    { book: "mark", ref: "15:43", quote: "Joseph of Arimathaea" },
    { book: "matthew", ref: "27:57", quote: "of Arimathaea, named Joseph" } ] },
  { ids: { mark: "mary-magdalene", matthew: "mary-magdalene" }, evidence: [
    { book: "mark", ref: "15:40", quote: "Mary Magdalene" },
    { book: "matthew", ref: "27:56", quote: "Mary Magdalene" } ] },
  { ids: { mark: "mary-james", matthew: "mary-james" }, evidence: [
    { book: "mark", ref: "15:40", quote: "Mary the mother of James the less and of Joses" },
    { book: "matthew", ref: "27:56", quote: "Mary the mother of James and Joses" } ] },
  { ids: { mark: "peter", acts: "peter" }, evidence: [
    { book: "mark", ref: "3:16", quote: "Simon he surnamed Peter" },
    { book: "acts", ref: "10:5", quote: "Simon, whose surname is Peter" } ] },
  { ids: { mark: "jesus", acts: "jesus" }, evidence: [
    { book: "mark", ref: "16:6", quote: "Ye seek Jesus of Nazareth, which was crucified" },
    { book: "acts", ref: "2:22", quote: "Jesus of Nazareth" } ] },
  { ids: { luke: "jesus", matthew: "jesus" }, evidence: [
    { book: "luke", ref: "23:38", quote: "THE KING OF THE JEWS" },
    { book: "matthew", ref: "27:37", quote: "THE KING OF THE JEWS" } ] },
  { ids: { luke: "jesus", mark: "jesus" }, evidence: [
    { book: "luke", ref: "23:38", quote: "THE KING OF THE JEWS" },
    { book: "mark", ref: "15:26", quote: "THE KING OF THE JEWS" } ] },
  { ids: { luke: "jesus", acts: "jesus" }, evidence: [
    { book: "luke", ref: "24:19", quote: "Jesus of Nazareth" },
    { book: "acts", ref: "2:22", quote: "Jesus of Nazareth" } ] },
  { ids: { luke: "mary", matthew: "mary" }, evidence: [
    { book: "luke", ref: "1:27", quote: "espoused to a man whose name was Joseph" },
    { book: "matthew", ref: "1:18", quote: "his mother Mary was espoused to Joseph" } ] },
  { ids: { luke: "joseph", matthew: "joseph" }, evidence: [
    { book: "luke", ref: "1:27", quote: "espoused to a man whose name was Joseph" },
    { book: "matthew", ref: "1:18", quote: "his mother Mary was espoused to Joseph" } ] },
  { ids: { luke: "peter", matthew: "peter" }, evidence: [
    { book: "luke", ref: "6:14", quote: "Simon, (whom he also named Peter,) and Andrew his brother" },
    { book: "matthew", ref: "10:2", quote: "Simon, who is called Peter, and Andrew his brother" } ] },
  { ids: { luke: "peter", mark: "peter" }, evidence: [
    { book: "luke", ref: "6:14", quote: "whom he also named Peter" },
    { book: "mark", ref: "3:16", quote: "Simon he surnamed Peter" } ] },
  { ids: { luke: "peter", acts: "peter" }, evidence: [
    { book: "luke", ref: "6:16", quote: "Judas the brother of James" },
    { book: "luke", ref: "6:15", quote: "James the son of Alphaeus" },
    { book: "acts", ref: "1:13", quote: "James the son of Alphaeus" },
    { book: "acts", ref: "1:13", quote: "Judas the brother of James" } ] },
  { ids: { luke: "andrew", matthew: "andrew" }, evidence: [
    { book: "luke", ref: "6:14", quote: "Andrew his brother" },
    { book: "matthew", ref: "10:2", quote: "Andrew his brother" } ] },
  { ids: { luke: "andrew", mark: "andrew" }, evidence: [
    { book: "luke", ref: "6:14", quote: "Andrew his brother" },
    { book: "mark", ref: "1:16", quote: "Andrew his brother" } ] },
  { ids: { luke: "james-zebedee", mark: "james-zebedee" }, evidence: [
    { book: "luke", ref: "5:10", quote: "James, and John, the sons of Zebedee" },
    { book: "mark", ref: "10:35", quote: "James and John, the sons of Zebedee" } ] },
  { ids: { luke: "john-zebedee", mark: "john-zebedee" }, evidence: [
    { book: "luke", ref: "5:10", quote: "James, and John, the sons of Zebedee" },
    { book: "mark", ref: "10:35", quote: "James and John, the sons of Zebedee" } ] },
  { ids: { luke: "judas", matthew: "judas" }, evidence: [
    { book: "luke", ref: "22:47", quote: "Judas, one of the twelve" },
    { book: "matthew", ref: "26:47", quote: "Judas, one of the twelve" } ] },
  { ids: { luke: "judas", mark: "judas" }, evidence: [
    { book: "luke", ref: "22:47", quote: "Judas, one of the twelve" },
    { book: "mark", ref: "14:43", quote: "Judas, one of the twelve" } ] },
  { ids: { luke: "john-baptist", matthew: "john-baptist" }, evidence: [
    { book: "luke", ref: "7:28", quote: "a greater prophet than John the Baptist" },
    { book: "matthew", ref: "11:11", quote: "a greater than John the Baptist" } ] },
  { ids: { luke: "john-baptist", mark: "john-baptist" }, evidence: [
    { book: "luke", ref: "9:19", quote: "John the Baptist; but some say, Elias" },
    { book: "mark", ref: "8:28", quote: "John the Baptist: but some say, Elias" } ] },
  { ids: { luke: "herod-tetrarch", matthew: "herod-tetrarch" }, evidence: [
    { book: "luke", ref: "3:19", quote: "Herod the tetrarch" },
    { book: "luke", ref: "3:19", quote: "his brother Philip's wife" },
    { book: "matthew", ref: "14:1", quote: "Herod the tetrarch" },
    { book: "matthew", ref: "14:3", quote: "his brother Philip's wife" } ] },
  { ids: { luke: "herod-tetrarch", mark: "herod" }, evidence: [
    { book: "luke", ref: "3:19", quote: "his brother Philip's wife" },
    { book: "mark", ref: "6:17", quote: "his brother Philip's wife" } ] },
  { ids: { luke: "pilate", matthew: "pilate" }, evidence: [
    { book: "luke", ref: "23:3", quote: "Art thou the King of the Jews" },
    { book: "matthew", ref: "27:11", quote: "Art thou the King of the Jews" } ] },
  { ids: { luke: "pilate", mark: "pilate" }, evidence: [
    { book: "luke", ref: "23:3", quote: "Art thou the King of the Jews" },
    { book: "mark", ref: "15:2", quote: "Art thou the King of the Jews" } ] },
  { ids: { luke: "barabbas", matthew: "barabbas" }, evidence: [
    { book: "luke", ref: "23:18", quote: "release unto us Barabbas" },
    { book: "matthew", ref: "27:17", quote: "release unto you? Barabbas" } ] },
  { ids: { luke: "barabbas", mark: "barabbas" }, evidence: [
    { book: "luke", ref: "23:18", quote: "release unto us Barabbas" },
    { book: "mark", ref: "15:11", quote: "release Barabbas unto them" } ] },
  { ids: { luke: "simon-cyrene", matthew: "simon-cyrene" }, evidence: [
    { book: "luke", ref: "23:26", quote: "Simon, a Cyrenian" },
    { book: "matthew", ref: "27:32", quote: "a man of Cyrene, Simon by name" } ] },
  { ids: { luke: "simon-cyrene", mark: "simon-cyrene" }, evidence: [
    { book: "luke", ref: "23:26", quote: "Simon, a Cyrenian" },
    { book: "mark", ref: "15:21", quote: "Simon a Cyrenian" } ] },
  { ids: { luke: "joseph-arimathaea", matthew: "joseph-arimathaea" }, evidence: [
    { book: "luke", ref: "23:52", quote: "begged the body of Jesus" },
    { book: "matthew", ref: "27:58", quote: "begged the body of Jesus" } ] },
  { ids: { luke: "joseph-arimathaea", mark: "joseph-arimathaea" }, evidence: [
    { book: "luke", ref: "23:51", quote: "Arimathaea" },
    { book: "luke", ref: "23:50", quote: "a man named Joseph" },
    { book: "mark", ref: "15:43", quote: "Joseph of Arimathaea" } ] },
  { ids: { luke: "mary-magdalene", matthew: "mary-magdalene" }, evidence: [
    { book: "luke", ref: "24:10", quote: "Mary Magdalene" },
    { book: "matthew", ref: "28:1", quote: "Mary Magdalene" } ] },
  { ids: { luke: "mary-magdalene", mark: "mary-magdalene" }, evidence: [
    { book: "luke", ref: "24:10", quote: "Mary Magdalene" },
    { book: "mark", ref: "16:1", quote: "Mary Magdalene" } ] },
  { ids: { luke: "mary-james", mark: "mary-james" }, evidence: [
    { book: "luke", ref: "24:10", quote: "Mary the mother of James" },
    { book: "mark", ref: "16:1", quote: "Mary the mother of James" } ] },
  { ids: { luke: "devil", matthew: "devil" }, evidence: [
    { book: "luke", ref: "4:2", quote: "tempted of the devil" },
    { book: "matthew", ref: "4:1", quote: "tempted of the devil" } ] },
  { ids: { luke: "devil", mark: "satan" }, evidence: [
    { book: "luke", ref: "22:3", quote: "Satan" },
    { book: "mark", ref: "1:13", quote: "tempted of Satan" } ] },
  { ids: { luke: "elias", matthew: "elias" }, evidence: [
    { book: "luke", ref: "9:30", quote: "Moses and Elias" },
    { book: "matthew", ref: "17:3", quote: "Moses and Elias" } ] },
  { ids: { luke: "elias", mark: "elias" }, evidence: [
    { book: "luke", ref: "9:30", quote: "Moses and Elias" },
    { book: "mark", ref: "9:4", quote: "Elias with Moses" } ] },
  { ids: { luke: "moses", matthew: "moses" }, evidence: [
    { book: "luke", ref: "9:30", quote: "Moses and Elias" },
    { book: "matthew", ref: "17:3", quote: "Moses and Elias" } ] },
  { ids: { luke: "moses", mark: "moses" }, evidence: [
    { book: "luke", ref: "9:30", quote: "Moses and Elias" },
    { book: "mark", ref: "9:4", quote: "Elias with Moses" } ] },
  { ids: { luke: "david", matthew: "david" }, evidence: [
    { book: "luke", ref: "20:42", quote: "The LORD said unto my Lord" },
    { book: "matthew", ref: "22:44", quote: "The LORD said unto my Lord" } ] },
  { ids: { luke: "david", mark: "david" }, evidence: [
    { book: "luke", ref: "20:42", quote: "The LORD said unto my Lord" },
    { book: "mark", ref: "12:36", quote: "The LORD said to my Lord" } ] },
  { ids: { luke: "abraham", matthew: "abraham" }, evidence: [
    { book: "luke", ref: "20:37", quote: "the God of Abraham" },
    { book: "matthew", ref: "22:32", quote: "the God of Abraham" } ] },
  { ids: { luke: "abraham", mark: "abraham" }, evidence: [
    { book: "luke", ref: "20:37", quote: "the God of Abraham" },
    { book: "mark", ref: "12:26", quote: "the God of Abraham" } ] },
  { ids: { luke: "abel", matthew: "abel" }, evidence: [
    { book: "luke", ref: "11:51", quote: "From the blood of Abel unto the blood of Zacharias" },
    { book: "matthew", ref: "23:35", quote: "from the blood of righteous Abel unto the blood of Zacharias" } ] },
  { ids: { luke: "noe", matthew: "noe" }, evidence: [
    { book: "luke", ref: "17:27", quote: "until the day that Noe entered into the ark" },
    { book: "matthew", ref: "24:38", quote: "until the day that Noe entered into the ark" } ] },
  { ids: { luke: "noe", genesis: "noah" }, evidence: [
    { book: "luke", ref: "17:27", quote: "Noe entered into the ark" },
    { book: "genesis", ref: "7:7", quote: "Noah went in" },
    { book: "genesis", ref: "7:7", quote: "into the ark" } ] },
  { ids: { luke: "lot", genesis: "lot" }, evidence: [
    { book: "luke", ref: "17:29", quote: "Lot went out of Sodom it rained fire and brimstone from heaven" },
    { book: "genesis", ref: "19:1", quote: "Lot sat in the gate of Sodom" },
    { book: "genesis", ref: "19:24", quote: "rained upon Sodom and upon Gomorrah brimstone and fire" } ] },
  { ids: { luke: "jairus", mark: "jairus" }, evidence: [
    { book: "luke", ref: "8:41", quote: "a man named Jairus, and he was a ruler of the synagogue" },
    { book: "mark", ref: "5:22", quote: "one of the rulers of the synagogue, Jairus by name" } ] },
  { ids: { luke: "legion", mark: "legion" }, evidence: [
    { book: "luke", ref: "8:30", quote: "Legion" },
    { book: "mark", ref: "5:9", quote: "My name is Legion" } ] },
  { ids: { luke: "jesus-family", matthew: "jesus-brethren" }, evidence: [
    { book: "luke", ref: "8:20", quote: "Thy mother and thy brethren stand without" },
    { book: "matthew", ref: "12:47", quote: "thy mother and thy brethren stand without" } ] },
  { ids: { luke: "jesus-family", mark: "jesus-family" }, evidence: [
    { book: "luke", ref: "8:20", quote: "Thy mother and thy brethren stand without" },
    { book: "mark", ref: "3:32", quote: "thy mother and thy brethren without" } ] },
  { ids: { luke: "poor-widow", mark: "poor-widow" }, evidence: [
    { book: "luke", ref: "21:2", quote: "a certain poor widow casting in thither two mites" },
    { book: "mark", ref: "12:42", quote: "a certain poor widow, and she threw in two mites" } ] },
  { ids: { luke: "centurion", matthew: "centurion" }, evidence: [
    { book: "luke", ref: "7:6", quote: "I am not worthy that thou shouldest enter under my roof" },
    { book: "matthew", ref: "8:8", quote: "I am not worthy that thou shouldest come under my roof" } ] },
  { ids: { luke: "levi", mark: "levi" }, evidence: [
    { book: "luke", ref: "5:27", quote: "sitting at the receipt of custom" },
    { book: "mark", ref: "2:14", quote: "Levi the son of Alphaeus sitting at the receipt of custom" } ] },
  { ids: { john: "jesus", matthew: "jesus" }, evidence: [
    { book: "john", ref: "19:19", quote: "THE KING OF THE JEWS" },
    { book: "matthew", ref: "27:37", quote: "THE KING OF THE JEWS" } ] },
  { ids: { john: "jesus", mark: "jesus" }, evidence: [
    { book: "john", ref: "19:19", quote: "THE KING OF THE JEWS" },
    { book: "mark", ref: "15:26", quote: "THE KING OF THE JEWS" } ] },
  { ids: { john: "jesus", luke: "jesus" }, evidence: [
    { book: "john", ref: "19:19", quote: "THE KING OF THE JEWS" },
    { book: "luke", ref: "23:38", quote: "THE KING OF THE JEWS" } ] },
  { ids: { john: "jesus", acts: "jesus" }, evidence: [
    { book: "john", ref: "18:5", quote: "Jesus of Nazareth" },
    { book: "acts", ref: "2:22", quote: "Jesus of Nazareth" } ] },
  { ids: { john: "john-baptist", matthew: "john-baptist" }, evidence: [
    { book: "john", ref: "1:23", quote: "the voice of one crying in the wilderness" },
    { book: "matthew", ref: "3:3", quote: "The voice of one crying in the wilderness" } ] },
  { ids: { john: "john-baptist", mark: "john-baptist" }, evidence: [
    { book: "john", ref: "1:23", quote: "the voice of one crying in the wilderness" },
    { book: "mark", ref: "1:3", quote: "The voice of one crying in the wilderness" } ] },
  { ids: { john: "john-baptist", luke: "john-baptist" }, evidence: [
    { book: "john", ref: "1:23", quote: "the voice of one crying in the wilderness" },
    { book: "luke", ref: "3:4", quote: "The voice of one crying in the wilderness" } ] },
  { ids: { john: "peter", matthew: "peter" }, evidence: [
    { book: "john", ref: "1:40", quote: "Andrew, Simon Peter's brother" },
    { book: "matthew", ref: "10:2", quote: "Simon, who is called Peter, and Andrew his brother" } ] },
  { ids: { john: "peter", mark: "peter" }, evidence: [
    { book: "john", ref: "1:40", quote: "Andrew, Simon Peter's brother" },
    { book: "mark", ref: "1:16", quote: "Simon and Andrew his brother" } ] },
  { ids: { john: "peter", luke: "peter" }, evidence: [
    { book: "john", ref: "1:40", quote: "Andrew, Simon Peter's brother" },
    { book: "luke", ref: "6:14", quote: "Simon, (whom he also named Peter,) and Andrew his brother" } ] },
  { ids: { john: "peter", acts: "peter" }, evidence: [
    { book: "john", ref: "1:40", quote: "Simon Peter" },
    { book: "acts", ref: "10:32", quote: "Simon, whose surname is Peter" } ] },
  { ids: { john: "andrew", matthew: "andrew" }, evidence: [
    { book: "john", ref: "1:40", quote: "Andrew, Simon Peter's brother" },
    { book: "matthew", ref: "10:2", quote: "Andrew his brother" } ] },
  { ids: { john: "andrew", mark: "andrew" }, evidence: [
    { book: "john", ref: "1:40", quote: "Andrew, Simon Peter's brother" },
    { book: "mark", ref: "1:16", quote: "Andrew his brother" } ] },
  { ids: { john: "andrew", luke: "andrew" }, evidence: [
    { book: "john", ref: "1:40", quote: "Andrew, Simon Peter's brother" },
    { book: "luke", ref: "6:14", quote: "Andrew his brother" } ] },
  { ids: { john: "judas", matthew: "judas" }, evidence: [
    { book: "john", ref: "6:71", quote: "Judas Iscariot" },
    { book: "matthew", ref: "10:4", quote: "Judas Iscariot" } ] },
  { ids: { john: "judas", mark: "judas" }, evidence: [
    { book: "john", ref: "6:71", quote: "Judas Iscariot" },
    { book: "mark", ref: "3:19", quote: "Judas Iscariot" } ] },
  { ids: { john: "judas", luke: "judas" }, evidence: [
    { book: "john", ref: "6:71", quote: "Judas Iscariot" },
    { book: "luke", ref: "6:16", quote: "Judas Iscariot" } ] },
  { ids: { john: "caiaphas", matthew: "caiaphas" }, evidence: [
    { book: "john", ref: "18:24", quote: "Caiaphas the high priest" },
    { book: "matthew", ref: "26:57", quote: "Caiaphas the high priest" } ] },
  { ids: { john: "pilate", matthew: "pilate" }, evidence: [
    { book: "john", ref: "18:33", quote: "Art thou the King of the Jews" },
    { book: "matthew", ref: "27:11", quote: "Art thou the King of the Jews" } ] },
  { ids: { john: "pilate", mark: "pilate" }, evidence: [
    { book: "john", ref: "18:33", quote: "Art thou the King of the Jews" },
    { book: "mark", ref: "15:2", quote: "Art thou the King of the Jews" } ] },
  { ids: { john: "pilate", luke: "pilate" }, evidence: [
    { book: "john", ref: "18:33", quote: "Art thou the King of the Jews" },
    { book: "luke", ref: "23:3", quote: "Art thou the King of the Jews" } ] },
  { ids: { john: "barabbas", matthew: "barabbas" }, evidence: [
    { book: "john", ref: "18:39", quote: "release unto you one at the passover" },
    { book: "matthew", ref: "27:15", quote: "release unto the people a prisoner" } ] },
  { ids: { john: "barabbas", mark: "barabbas" }, evidence: [
    { book: "john", ref: "18:39", quote: "release unto you one at the passover" },
    { book: "mark", ref: "15:6", quote: "he released unto them one prisoner" } ] },
  { ids: { john: "barabbas", luke: "barabbas" }, evidence: [
    { book: "john", ref: "18:39", quote: "release unto you one at the passover" },
    { book: "luke", ref: "23:17", quote: "he must release one unto them at the feast" } ] },
  { ids: { john: "joseph-arimathaea", matthew: "joseph-arimathaea" }, evidence: [
    { book: "john", ref: "19:38", quote: "Joseph of Arimathaea" },
    { book: "matthew", ref: "27:57", quote: "of Arimathaea, named Joseph" } ] },
  { ids: { john: "joseph-arimathaea", mark: "joseph-arimathaea" }, evidence: [
    { book: "john", ref: "19:38", quote: "Joseph of Arimathaea" },
    { book: "mark", ref: "15:43", quote: "Joseph of Arimathaea" } ] },
  { ids: { john: "joseph-arimathaea", luke: "joseph-arimathaea" }, evidence: [
    { book: "john", ref: "19:38", quote: "the body of Jesus" },
    { book: "luke", ref: "23:52", quote: "begged the body of Jesus" },
    { book: "luke", ref: "23:51", quote: "Arimathaea" } ] },
  { ids: { john: "mary-magdalene", matthew: "mary-magdalene" }, evidence: [
    { book: "john", ref: "20:1", quote: "Mary Magdalene" },
    { book: "matthew", ref: "28:1", quote: "Mary Magdalene" } ] },
  { ids: { john: "mary-magdalene", mark: "mary-magdalene" }, evidence: [
    { book: "john", ref: "20:1", quote: "Mary Magdalene" },
    { book: "mark", ref: "16:9", quote: "Mary Magdalene" } ] },
  { ids: { john: "mary-magdalene", luke: "mary-magdalene" }, evidence: [
    { book: "john", ref: "19:25", quote: "Mary Magdalene" },
    { book: "luke", ref: "24:10", quote: "Mary Magdalene" } ] },
  { ids: { john: "abraham", matthew: "abraham" }, evidence: [
    { book: "john", ref: "8:39", quote: "Abraham is our father" },
    { book: "matthew", ref: "3:9", quote: "We have Abraham to our father" } ] },
  { ids: { john: "abraham", luke: "abraham" }, evidence: [
    { book: "john", ref: "8:39", quote: "Abraham is our father" },
    { book: "luke", ref: "3:8", quote: "We have Abraham to our father" } ] },
  { ids: { john: "david", luke: "david" }, evidence: [
    { book: "john", ref: "7:42", quote: "out of the town of Bethlehem, where David was" },
    { book: "luke", ref: "2:4", quote: "the city of David, which is called Bethlehem" } ] },
  { ids: { john: "devil", luke: "devil" }, evidence: [
    { book: "john", ref: "13:27", quote: "Satan entered into him" },
    { book: "luke", ref: "22:3", quote: "Then entered Satan into Judas" } ] },
  { ids: { john: "martha", luke: "martha" }, evidence: [
    { book: "john", ref: "11:1", quote: "Mary and her sister Martha" },
    { book: "luke", ref: "10:38", quote: "a certain woman named Martha" },
    { book: "luke", ref: "10:39", quote: "she had a sister called Mary" } ] },
  { ids: { john: "mary-bethany", luke: "mary-bethany" }, evidence: [
    { book: "john", ref: "11:1", quote: "Mary and her sister Martha" },
    { book: "luke", ref: "10:38", quote: "a certain woman named Martha" },
    { book: "luke", ref: "10:39", quote: "she had a sister called Mary" } ] },
  { ids: { john: "jesus-brethren", matthew: "jesus-brethren" }, evidence: [
    { book: "john", ref: "2:12", quote: "his mother, and his brethren" },
    { book: "matthew", ref: "12:46", quote: "his mother and his brethren" } ] },
  { ids: { john: "jesus-brethren", mark: "jesus-family" }, evidence: [
    { book: "john", ref: "2:12", quote: "his mother, and his brethren" },
    { book: "mark", ref: "3:31", quote: "his brethren and his mother" } ] },
  { ids: { john: "jesus-brethren", luke: "jesus-family" }, evidence: [
    { book: "john", ref: "2:12", quote: "his mother, and his brethren" },
    { book: "luke", ref: "8:19", quote: "his mother and his brethren" } ] },
  { ids: { john: "mother-of-jesus", matthew: "mary" }, evidence: [
    { book: "john", ref: "2:12", quote: "his mother, and his brethren" },
    { book: "matthew", ref: "12:46", quote: "his mother and his brethren" } ] },
  { ids: { john: "mother-of-jesus", luke: "mary" }, evidence: [
    { book: "john", ref: "2:12", quote: "his mother, and his brethren" },
    { book: "luke", ref: "8:19", quote: "his mother and his brethren" } ] },
  { ids: { john: "moses", numbers: "moses" }, evidence: [
    { book: "john", ref: "3:14", quote: "Moses lifted up the serpent in the wilderness" },
    { book: "numbers", ref: "21:9", quote: "Moses made a serpent of brass, and put it upon a pole" } ] },
  { ids: { john: "jacob", genesis: "jacob" }, evidence: [
    { book: "john", ref: "4:5", quote: "the parcel of ground that Jacob gave to his son Joseph" },
    { book: "genesis", ref: "48:22", quote: "I have given to thee one portion above thy brethren" } ] },
  { ids: { romans: "abraham", genesis: "abraham" }, evidence: [
    { book: "romans", ref: "4:3", quote: "Abraham believed God, and it was counted unto him for righteousness" },
    { book: "genesis", ref: "15:6", quote: "he believed in the LORD; and he counted it to him for righteousness" } ] },
  { ids: { romans: "abraham", hebrews: "abraham" }, evidence: [
    { book: "romans", ref: "9:7", quote: "In Isaac shall thy seed be called" },
    { book: "hebrews", ref: "11:18", quote: "in Isaac shall thy seed be called" } ] },
  { ids: { romans: "isaac", genesis: "isaac" }, evidence: [
    { book: "romans", ref: "9:7", quote: "In Isaac shall thy seed be called" },
    { book: "genesis", ref: "21:12", quote: "in Isaac shall thy seed be called" } ] },
  { ids: { romans: "isaac", hebrews: "isaac" }, evidence: [
    { book: "romans", ref: "9:7", quote: "In Isaac shall thy seed be called" },
    { book: "hebrews", ref: "11:18", quote: "in Isaac shall thy seed be called" } ] },
  { ids: { romans: "sara", genesis: "sarah" }, evidence: [
    { book: "romans", ref: "9:9", quote: "Sara shall have a son" },
    { book: "genesis", ref: "18:10", quote: "Sarah thy wife shall have a son" } ] },
  { ids: { romans: "sara", hebrews: "sara" }, evidence: [
    { book: "romans", ref: "4:19", quote: "the deadness of Sara's womb" },
    { book: "hebrews", ref: "11:11", quote: "Sara herself received strength to conceive seed" } ] },
  { ids: { romans: "rebecca", genesis: "rebekah" }, evidence: [
    { book: "romans", ref: "9:12", quote: "The elder shall serve the younger" },
    { book: "genesis", ref: "25:23", quote: "the elder shall serve the younger" } ] },
  { ids: { romans: "jacob", genesis: "jacob" }, evidence: [
    { book: "romans", ref: "9:12", quote: "The elder shall serve the younger" },
    { book: "genesis", ref: "25:23", quote: "the elder shall serve the younger" } ] },
  { ids: { romans: "esau", genesis: "esau" }, evidence: [
    { book: "romans", ref: "9:12", quote: "The elder shall serve the younger" },
    { book: "genesis", ref: "25:23", quote: "the elder shall serve the younger" } ] },
  { ids: { romans: "moses", exodus: "moses" }, evidence: [
    { book: "romans", ref: "9:15", quote: "he saith to Moses, I will have mercy on whom I will have mercy" },
    { book: "exodus", ref: "33:19", quote: "will shew mercy on whom I will shew mercy" } ] },
  { ids: { romans: "pharaoh", exodus: "pharaoh-exodus" }, evidence: [
    { book: "romans", ref: "9:17", quote: "for this same purpose have I raised thee up, that I might shew my power in thee" },
    { book: "exodus", ref: "9:16", quote: "for this cause have I raised thee up, for to shew in thee my power" } ] },
  { ids: { romans: "david", john: "david" }, evidence: [
    { book: "romans", ref: "1:3", quote: "the seed of David" },
    { book: "john", ref: "7:42", quote: "the seed of David" } ] },
  { ids: { romans: "aquila-priscilla", acts: "aquila-priscilla" }, evidence: [
    { book: "romans", ref: "16:3", quote: "Priscilla and Aquila" },
    { book: "acts", ref: "18:26", quote: "Aquila and Priscilla" } ] },
  { ids: { romans: "paul", acts: "paul" }, evidence: [
    { book: "romans", ref: "15:26", quote: "Macedonia and Achaia" },
    { book: "romans", ref: "15:25", quote: "now I go unto Jerusalem" },
    { book: "acts", ref: "19:21", quote: "when he had passed through Macedonia and Achaia, to go to Jerusalem" } ] },
  { ids: { romans: "jesus", acts: "jesus" }, evidence: [
    { book: "romans", ref: "1:4", quote: "by the resurrection from the dead" },
    { book: "acts", ref: "4:2", quote: "the resurrection from the dead" } ] },
  { ids: { "1corinthians": "paul", romans: "paul" }, evidence: [
    { book: "1corinthians", ref: "1:1", quote: "called to be an apostle" },
    { book: "romans", ref: "1:1", quote: "called to be an apostle" } ] },
  { ids: { "1corinthians": "paul", acts: "paul" }, evidence: [
    { book: "1corinthians", ref: "16:5", quote: "when I shall pass through Macedonia" },
    { book: "acts", ref: "19:21", quote: "when he had passed through Macedonia" } ] },
  { ids: { "1corinthians": "apollos", acts: "apollos" }, evidence: [
    { book: "1corinthians", ref: "1:12", quote: "I of Apollos" },
    { book: "1corinthians", ref: "1:2", quote: "the church of God which is at Corinth" },
    { book: "acts", ref: "19:1", quote: "Apollos was at Corinth" } ] },
  { ids: { "1corinthians": "aquila-priscilla", acts: "aquila-priscilla" }, evidence: [
    { book: "1corinthians", ref: "16:19", quote: "Aquila and Priscilla" },
    { book: "acts", ref: "18:26", quote: "Aquila and Priscilla" } ] },
  { ids: { "1corinthians": "aquila-priscilla", romans: "aquila-priscilla" }, evidence: [
    { book: "1corinthians", ref: "16:19", quote: "the church that is in their house" },
    { book: "romans", ref: "16:5", quote: "the church that is in their house" } ] },
  { ids: { "1corinthians": "jesus", matthew: "jesus" }, evidence: [
    { book: "1corinthians", ref: "11:24", quote: "Take, eat: this is my body" },
    { book: "matthew", ref: "26:26", quote: "Take, eat; this is my body" } ] },
  { ids: { "1corinthians": "jesus", mark: "jesus" }, evidence: [
    { book: "1corinthians", ref: "11:24", quote: "Take, eat: this is my body" },
    { book: "mark", ref: "14:22", quote: "Take, eat: this is my body" } ] },
  { ids: { "1corinthians": "jesus", luke: "jesus" }, evidence: [
    { book: "1corinthians", ref: "11:24", quote: "this is my body, which is broken for you" },
    { book: "luke", ref: "22:19", quote: "This is my body which is given for you" } ] },
  { ids: { "1corinthians": "moses", deuteronomy: "moses" }, evidence: [
    { book: "1corinthians", ref: "9:9", quote: "Thou shalt not muzzle the mouth of the ox" },
    { book: "deuteronomy", ref: "25:4", quote: "Thou shalt not muzzle the ox" } ] },
  { ids: { "1corinthians": "adam", genesis: "adam" }, evidence: [
    { book: "1corinthians", ref: "15:45", quote: "The first man Adam was made a living soul" },
    { book: "genesis", ref: "2:7", quote: "man became a living soul" } ] },
  { ids: { "1corinthians": "adam", romans: "adam" }, evidence: [
    { book: "1corinthians", ref: "15:22", quote: "in Adam all die" },
    { book: "romans", ref: "5:14", quote: "death reigned from Adam" } ] },
  { ids: { "1corinthians": "barnabas", acts: "barnabas" }, evidence: [
    { book: "1corinthians", ref: "9:6", quote: "I only and Barnabas" },
    { book: "acts", ref: "15:2", quote: "Paul and Barnabas" } ] },
  { ids: { "2corinthians": "paul", "acts": "paul" }, evidence: [
    { book: "2corinthians", ref: "11:33", quote: "through a window in a basket was I let down by the wall" },
    { book: "acts", ref: "9:25", quote: "let him down by the wall in a basket" } ] },
  { ids: { "2corinthians": "paul", "1corinthians": "paul" }, evidence: [
    { book: "2corinthians", ref: "1:1", quote: "Paul, an apostle of Jesus Christ by the will of God" },
    { book: "1corinthians", ref: "1:1", quote: "Paul, called to be an apostle of Jesus Christ through the will of God" } ] },
  { ids: { "2corinthians": "moses", "exodus": "moses" }, evidence: [
    { book: "2corinthians", ref: "3:13", quote: "Moses, which put a vail over his face" },
    { book: "exodus", ref: "34:33", quote: "he put a vail on his face" } ] },
  { ids: { "2corinthians": "eve", "genesis": "eve" }, evidence: [
    { book: "2corinthians", ref: "11:3", quote: "the serpent beguiled Eve" },
    { book: "genesis", ref: "3:13", quote: "The serpent beguiled me" } ] },
  { ids: { "2corinthians": "abraham", "romans": "abraham" }, evidence: [
    { book: "2corinthians", ref: "11:22", quote: "the seed of Abraham" },
    { book: "romans", ref: "11:1", quote: "of the seed of Abraham" } ] },
  { ids: { "galatians": "abraham", "genesis": "abraham" }, evidence: [
    { book: "galatians", ref: "3:6", quote: "Abraham believed God, and it was accounted to him for righteousness" },
    { book: "genesis", ref: "15:6", quote: "he believed in the LORD; and he counted it to him for righteousness" } ] },
  { ids: { "galatians": "abraham", "romans": "abraham" }, evidence: [
    { book: "galatians", ref: "3:6", quote: "Abraham believed God, and it was accounted to him for righteousness" },
    { book: "romans", ref: "4:3", quote: "Abraham believed God, and it was counted unto him for righteousness" } ] },
  { ids: { "galatians": "agar", "genesis": "hagar" }, evidence: [
    { book: "galatians", ref: "4:30", quote: "Cast out the bondwoman and her son" },
    { book: "genesis", ref: "21:10", quote: "Cast out this bondwoman and her son" } ] },
  { ids: { "galatians": "isaac", "romans": "isaac" }, evidence: [
    { book: "galatians", ref: "4:28", quote: "as Isaac was, are the children of promise" },
    { book: "romans", ref: "9:8", quote: "the children of the promise" } ] },
  { ids: { "galatians": "paul", "acts": "paul" }, evidence: [
    { book: "galatians", ref: "2:1", quote: "I went up again to Jerusalem with Barnabas" },
    { book: "acts", ref: "15:2", quote: "Paul and Barnabas" } ] },
  { ids: { "galatians": "barnabas", "acts": "barnabas" }, evidence: [
    { book: "galatians", ref: "2:1", quote: "I went up again to Jerusalem with Barnabas" },
    { book: "acts", ref: "15:2", quote: "Paul and Barnabas" } ] },
  { ids: { "philippians": "paul", "romans": "paul" }, evidence: [
    { book: "philippians", ref: "3:5", quote: "of the tribe of Benjamin" },
    { book: "romans", ref: "11:1", quote: "of the tribe of Benjamin" } ] },
  { ids: { "ephesians": "paul", "colossians": "paul" }, evidence: [
    { book: "ephesians", ref: "1:1", quote: "Paul, an apostle of Jesus Christ by the will of God" },
    { book: "colossians", ref: "1:1", quote: "Paul, an apostle of Jesus Christ by the will of God" } ] },
  { ids: { "colossians": "paul", "2corinthians": "paul" }, evidence: [
    { book: "colossians", ref: "1:1", quote: "Paul, an apostle of Jesus Christ by the will of God" },
    { book: "2corinthians", ref: "1:1", quote: "Paul, an apostle of Jesus Christ by the will of God" } ] },
  { ids: { "ephesians": "tychicus", "colossians": "tychicus" }, evidence: [
    { book: "ephesians", ref: "6:21", quote: "Tychicus, a beloved brother and faithful minister in the Lord" },
    { book: "colossians", ref: "4:7", quote: "Tychicus declare unto you, who is a beloved brother, and a faithful minister" } ] },
  { ids: { "philippians": "timotheus", "1corinthians": "timotheus" }, evidence: [
    { book: "philippians", ref: "2:22", quote: "as a son with the father, he hath served with me" },
    { book: "1corinthians", ref: "4:17", quote: "Timotheus, who is my beloved son" } ] },
  { ids: { "philippians": "timotheus", "colossians": "timotheus" }, evidence: [
    { book: "philippians", ref: "1:1", quote: "Paul and Timotheus" },
    { book: "colossians", ref: "1:1", quote: "Paul, an apostle of Jesus Christ by the will of God, and Timotheus our brother" } ] },
  { ids: { "1thessalonians": "paul", "2thessalonians": "paul" }, evidence: [
    { book: "1thessalonians", ref: "1:1", quote: "Paul, and Silvanus, and Timotheus" },
    { book: "2thessalonians", ref: "1:1", quote: "Paul, and Silvanus, and Timotheus" } ] },
  { ids: { "1thessalonians": "silvanus", "2thessalonians": "silvanus" }, evidence: [
    { book: "1thessalonians", ref: "1:1", quote: "Paul, and Silvanus, and Timotheus" },
    { book: "2thessalonians", ref: "1:1", quote: "Paul, and Silvanus, and Timotheus" } ] },
  { ids: { "1thessalonians": "timotheus", "2thessalonians": "timotheus" }, evidence: [
    { book: "1thessalonians", ref: "1:1", quote: "Paul, and Silvanus, and Timotheus" },
    { book: "2thessalonians", ref: "1:1", quote: "Paul, and Silvanus, and Timotheus" } ] },
  { ids: { "1thessalonians": "silvanus", "2corinthians": "silvanus" }, evidence: [
    { book: "1thessalonians", ref: "1:1", quote: "Paul, and Silvanus, and Timotheus" },
    { book: "2corinthians", ref: "1:19", quote: "me and Silvanus and Timotheus" } ] },
  { ids: { "1thessalonians": "timotheus", "2corinthians": "timotheus" }, evidence: [
    { book: "1thessalonians", ref: "1:1", quote: "Paul, and Silvanus, and Timotheus" },
    { book: "2corinthians", ref: "1:19", quote: "me and Silvanus and Timotheus" } ] },
  { ids: { "1thessalonians": "paul", "acts": "paul" }, evidence: [
    { book: "1thessalonians", ref: "3:1", quote: "left at Athens alone" },
    { book: "acts", ref: "17:15", quote: "brought him unto Athens" } ] },
  { ids: { "1timothy": "timothy", "2timothy": "timothy" }, evidence: [
    { book: "1timothy", ref: "1:2", quote: "Unto Timothy, my own son in the faith" },
    { book: "2timothy", ref: "1:2", quote: "To Timothy, my dearly beloved son" } ] },
  { ids: { "philemon": "timothy", "2corinthians": "timothy" }, evidence: [
    { book: "philemon", ref: "1:1", quote: "Timothy our brother" },
    { book: "2corinthians", ref: "1:1", quote: "Timothy our brother" } ] },
  { ids: { "philemon": "timothy", "hebrews": "timothy" }, evidence: [
    { book: "philemon", ref: "1:1", quote: "Timothy our brother" },
    { book: "hebrews", ref: "13:23", quote: "our brother Timothy" } ] },
  { ids: { "2timothy": "paul", "2corinthians": "paul" }, evidence: [
    { book: "2timothy", ref: "1:1", quote: "Paul, an apostle of Jesus Christ by the will of God" },
    { book: "2corinthians", ref: "1:1", quote: "Paul, an apostle of Jesus Christ by the will of God" } ] },
  { ids: { "philemon": "paul", "ephesians": "paul" }, evidence: [
    { book: "philemon", ref: "1:1", quote: "Paul, a prisoner of Jesus Christ" },
    { book: "ephesians", ref: "3:1", quote: "I Paul, the prisoner of Jesus Christ" } ] },
  { ids: { "1timothy": "adam", "genesis": "adam" }, evidence: [
    { book: "1timothy", ref: "2:13", quote: "Adam was first formed" },
    { book: "genesis", ref: "2:7", quote: "the LORD God formed man of the dust of the ground" } ] },
  { ids: { "1timothy": "pilate", "matthew": "pilate" }, evidence: [
    { book: "1timothy", ref: "6:13", quote: "Pontius Pilate" },
    { book: "matthew", ref: "27:2", quote: "Pontius Pilate the governor" } ] },
  { ids: { "1timothy": "pilate", "luke": "pilate" }, evidence: [
    { book: "1timothy", ref: "6:13", quote: "Pontius Pilate" },
    { book: "luke", ref: "3:1", quote: "Pontius Pilate being governor of Judaea" } ] },
  { ids: { "2timothy": "demas", "colossians": "demas" }, evidence: [
    { book: "2timothy", ref: "4:10", quote: "Demas hath forsaken me" },
    { book: "2timothy", ref: "4:11", quote: "Only Luke is with me" },
    { book: "colossians", ref: "4:14", quote: "Luke, the beloved physician, and Demas" } ] },
  { ids: { "2timothy": "luke", "colossians": "luke" }, evidence: [
    { book: "2timothy", ref: "4:10", quote: "Demas hath forsaken me" },
    { book: "2timothy", ref: "4:11", quote: "Only Luke is with me" },
    { book: "colossians", ref: "4:14", quote: "Luke, the beloved physician, and Demas" } ] },
  { ids: { "2timothy": "tychicus", "ephesians": "tychicus" }, evidence: [
    { book: "2timothy", ref: "4:12", quote: "Tychicus have I sent to Ephesus" },
    { book: "ephesians", ref: "1:1", quote: "the saints which are at Ephesus" },
    { book: "ephesians", ref: "6:22", quote: "Whom I have sent unto you" } ] },
  { ids: { "titus": "tychicus", "colossians": "tychicus" }, evidence: [
    { book: "titus", ref: "3:12", quote: "When I shall send Artemas unto thee, or Tychicus" },
    { book: "colossians", ref: "4:8", quote: "Whom I have sent unto you" } ] },
  { ids: { "philemon": "onesimus", "colossians": "onesimus" }, evidence: [
    { book: "philemon", ref: "1:16", quote: "a brother beloved" },
    { book: "colossians", ref: "4:9", quote: "Onesimus, a faithful and beloved brother" } ] },
  { ids: { "james": "abraham", "genesis": "abraham" }, evidence: [
    { book: "james", ref: "2:21", quote: "offered Isaac his son upon the altar" },
    { book: "genesis", ref: "22:9", quote: "bound Isaac his son, and laid him on the altar" } ] },
  { ids: { "james": "abraham", "romans": "abraham" }, evidence: [
    { book: "james", ref: "2:23", quote: "Abraham believed God, and it was imputed unto him for righteousness" },
    { book: "romans", ref: "4:3", quote: "Abraham believed God, and it was counted unto him for righteousness" } ] },
  { ids: { "james": "abraham", "hebrews": "abraham" }, evidence: [
    { book: "james", ref: "2:21", quote: "offered Isaac his son upon the altar" },
    { book: "hebrews", ref: "11:17", quote: "offered up Isaac" } ] },
  { ids: { "james": "isaac", "genesis": "isaac" }, evidence: [
    { book: "james", ref: "2:21", quote: "offered Isaac his son upon the altar" },
    { book: "genesis", ref: "22:9", quote: "bound Isaac his son, and laid him on the altar" } ] },
  { ids: { "james": "isaac", "hebrews": "isaac" }, evidence: [
    { book: "james", ref: "2:21", quote: "offered Isaac his son" },
    { book: "hebrews", ref: "11:17", quote: "offered up Isaac" } ] },
  { ids: { "james": "rahab", "joshua": "rahab" }, evidence: [
    { book: "james", ref: "2:25", quote: "Rahab the harlot" },
    { book: "james", ref: "2:25", quote: "received the messengers" },
    { book: "joshua", ref: "6:25", quote: "Rahab the harlot" },
    { book: "joshua", ref: "6:25", quote: "she hid the messengers" } ] },
  { ids: { "james": "rahab", "hebrews": "rahab" }, evidence: [
    { book: "james", ref: "2:25", quote: "Rahab the harlot justified by works, when she had received the messengers" },
    { book: "hebrews", ref: "11:31", quote: "the harlot Rahab perished not with them that believed not, when she had received the spies" } ] },
  { ids: { "james": "elias", "luke": "elias" }, evidence: [
    { book: "james", ref: "5:17", quote: "three years and six months" },
    { book: "luke", ref: "4:25", quote: "the heaven was shut up three years and six months" } ] },
  { ids: { "1peter": "peter", "2peter": "peter" }, evidence: [
    { book: "1peter", ref: "1:1", quote: "Peter, an apostle of Jesus Christ" },
    { book: "2peter", ref: "1:1", quote: "Simon Peter, a servant and an apostle of Jesus Christ" } ] },
  { ids: { "2peter": "peter", "matthew": "peter" }, evidence: [
    { book: "2peter", ref: "1:17", quote: "This is my beloved Son, in whom I am well pleased" },
    { book: "2peter", ref: "1:18", quote: "we were with him in the holy mount" },
    { book: "matthew", ref: "17:1", quote: "Jesus taketh Peter, James, and John his brother" },
    { book: "matthew", ref: "17:5", quote: "This is my beloved Son, in whom I am well pleased" } ] },
  { ids: { "1peter": "sara", "genesis": "sarah" }, evidence: [
    { book: "1peter", ref: "3:6", quote: "Sara obeyed Abraham, calling him lord" },
    { book: "genesis", ref: "18:12", quote: "my lord being old also" } ] },
  { ids: { "1peter": "abraham", "genesis": "abraham" }, evidence: [
    { book: "1peter", ref: "3:6", quote: "Sara obeyed Abraham, calling him lord" },
    { book: "genesis", ref: "18:12", quote: "my lord being old also" } ] },
  { ids: { "1peter": "noah", "genesis": "noah" }, evidence: [
    { book: "1peter", ref: "3:20", quote: "in the days of Noah, while the ark was a preparing" },
    { book: "genesis", ref: "7:7", quote: "Noah went in" },
    { book: "genesis", ref: "7:7", quote: "into the ark" } ] },
  { ids: { "2peter": "noah", "genesis": "noah" }, evidence: [
    { book: "2peter", ref: "2:5", quote: "bringing in the flood upon the world of the ungodly" },
    { book: "genesis", ref: "7:6", quote: "the flood of waters was upon the earth" } ] },
  { ids: { "2peter": "noah", "1peter": "noah" }, evidence: [
    { book: "2peter", ref: "2:5", quote: "saved Noah the eighth person" },
    { book: "1peter", ref: "3:20", quote: "eight souls were saved by water" } ] },
  { ids: { "2peter": "lot", "genesis": "lot" }, evidence: [
    { book: "2peter", ref: "2:6", quote: "condemned them with an overthrow" },
    { book: "2peter", ref: "2:7", quote: "delivered just Lot" },
    { book: "genesis", ref: "19:29", quote: "sent Lot out of the midst of the overthrow" } ] },
  { ids: { "2peter": "lot", "luke": "lot" }, evidence: [
    { book: "2peter", ref: "2:6", quote: "the cities of Sodom and Gomorrha" },
    { book: "2peter", ref: "2:7", quote: "delivered just Lot" },
    { book: "luke", ref: "17:29", quote: "Lot went out of Sodom" } ] },
  { ids: { "2peter": "balaam", "numbers": "balaam" }, evidence: [
    { book: "2peter", ref: "2:16", quote: "the dumb ass speaking with man's voice" },
    { book: "numbers", ref: "22:28", quote: "the LORD opened the mouth of the ass, and she said unto Balaam" } ] },
  { ids: { "1john": "cain", "genesis": "cain" }, evidence: [
    { book: "1john", ref: "3:12", quote: "Cain, who was of that wicked one, and slew his brother" },
    { book: "genesis", ref: "4:8", quote: "Cain rose up against Abel his brother, and slew him" } ] },
  { ids: { "1john": "jesus", "john": "jesus" }, evidence: [
    { book: "1john", ref: "4:9", quote: "God sent his only begotten Son into the world" },
    { book: "john", ref: "3:16", quote: "he gave his only begotten Son" } ] },
  { ids: { "2john": "jesus", "1john": "jesus" }, evidence: [
    { book: "2john", ref: "1:7", quote: "confess not that Jesus Christ is come in the flesh" },
    { book: "1john", ref: "4:3", quote: "confesseth not that Jesus Christ is come in the flesh" } ] },
  { ids: { "1john": "devil", "john": "devil" }, evidence: [
    { book: "1john", ref: "3:8", quote: "the devil sinneth from the beginning" },
    { book: "john", ref: "8:44", quote: "He was a murderer from the beginning" } ] },
  { ids: { "revelation": "michael", "jude": "michael" }, evidence: [
    { book: "revelation", ref: "12:7", quote: "Michael and his angels fought against the dragon" },
    { book: "revelation", ref: "12:9", quote: "called the Devil" },
    { book: "jude", ref: "1:9", quote: "Michael the archangel, when contending with the devil" } ] },
  { ids: { "revelation": "dragon", "jude": "devil" }, evidence: [
    { book: "revelation", ref: "12:7", quote: "Michael and his angels fought against the dragon" },
    { book: "revelation", ref: "12:9", quote: "called the Devil" },
    { book: "jude", ref: "1:9", quote: "Michael the archangel, when contending with the devil" } ] },
  { ids: { "revelation": "dragon", "genesis": "serpent" }, evidence: [
    { book: "revelation", ref: "20:2", quote: "that old serpent, which is the Devil" },
    { book: "genesis", ref: "3:1", quote: "the serpent was more subtil than any beast of the field" } ] },
  { ids: { "revelation": "balaam", "numbers": "balaam" }, evidence: [
    { book: "revelation", ref: "2:14", quote: "Balaam, who taught Balac to cast a stumblingblock before the children of Israel" },
    { book: "numbers", ref: "31:16", quote: "the children of Israel, through the counsel of Balaam" } ] },
  { ids: { "revelation": "moses", "exodus": "moses" }, evidence: [
    { book: "revelation", ref: "15:3", quote: "the song of Moses the servant of God" },
    { book: "exodus", ref: "15:1", quote: "Then sang Moses and the children of Israel this song" } ] },
  { ids: { "ruth": "david", "1samuel": "david" }, evidence: [
    { book: "ruth", ref: "4:22", quote: "Jesse begat David" },
    { book: "1samuel", ref: "17:12", quote: "David was the son of that Ephrathite of Bethlehemjudah, whose name was Jesse" } ] },
  { ids: { "ruth": "jesse", "1samuel": "jesse" }, evidence: [
    { book: "ruth", ref: "4:17", quote: "Jesse, the father of David" },
    { book: "1samuel", ref: "17:12", quote: "David was the son of that Ephrathite of Bethlehemjudah, whose name was Jesse" } ] },
  { ids: { "ruth": "david", "matthew": "david" }, evidence: [
    { book: "ruth", ref: "4:22", quote: "Jesse begat David" },
    { book: "matthew", ref: "1:6", quote: "Jesse begat David the king" } ] },
  { ids: { "1samuel": "david", "2samuel": "david" }, evidence: [
    { book: "1samuel", ref: "18:27", quote: "David brought their foreskins" },
    { book: "2samuel", ref: "3:14", quote: "my wife Michal, which I espoused to me for an hundred foreskins of the Philistines" } ] },
  { ids: { "1samuel": "michal", "2samuel": "michal" }, evidence: [
    { book: "1samuel", ref: "18:27", quote: "Saul gave him Michal his daughter to wife" },
    { book: "2samuel", ref: "3:14", quote: "my wife Michal, which I espoused to me for an hundred foreskins of the Philistines" } ] },
  { ids: { "1samuel": "saul", "2samuel": "saul" }, evidence: [
    { book: "1samuel", ref: "31:8", quote: "they found Saul and his three sons fallen in mount Gilboa" },
    { book: "2samuel", ref: "21:12", quote: "when the Philistines had slain Saul in Gilboa" } ] },
  { ids: { "1samuel": "jonathan", "2samuel": "jonathan" }, evidence: [
    { book: "1samuel", ref: "14:1", quote: "Jonathan the son of Saul" },
    { book: "2samuel", ref: "21:7", quote: "Jonathan the son of Saul" } ] },
  { ids: { "1samuel": "abner", "2samuel": "abner" }, evidence: [
    { book: "1samuel", ref: "14:50", quote: "the captain of his host was Abner, the son of Ner" },
    { book: "2samuel", ref: "2:8", quote: "Abner the son of Ner, captain of Saul's host" } ] },
  { ids: { "1samuel": "abishai", "2samuel": "abishai" }, evidence: [
    { book: "1samuel", ref: "26:6", quote: "Abishai the son of Zeruiah, brother to Joab" },
    { book: "2samuel", ref: "23:18", quote: "Abishai, the brother of Joab, the son of Zeruiah" } ] },
  { ids: { "1samuel": "gad", "2samuel": "gad" }, evidence: [
    { book: "1samuel", ref: "22:5", quote: "the prophet Gad" },
    { book: "2samuel", ref: "24:11", quote: "the prophet Gad" } ] },
  { ids: { "1samuel": "david", "mark": "david" }, evidence: [
    { book: "1samuel", ref: "21:6", quote: "there was no bread there but the shewbread" },
    { book: "mark", ref: "2:26", quote: "did eat the shewbread" } ] },
  { ids: { "2samuel": "david", "1kings": "david" }, evidence: [
    { book: "2samuel", ref: "5:5", quote: "in Jerusalem he reigned thirty and three years over all Israel and Judah" },
    { book: "1kings", ref: "2:11", quote: "thirty and three years reigned he in Jerusalem" } ] },
  { ids: { "2samuel": "solomon", "1kings": "solomon" }, evidence: [
    { book: "2samuel", ref: "12:24", quote: "David comforted Bathsheba his wife, and went in unto her, and lay with her: and she bare a son, and he called his name Solomon" },
    { book: "1kings", ref: "1:11", quote: "Bathsheba the mother of Solomon" } ] },
  { ids: { "2samuel": "bathsheba", "1kings": "bathsheba" }, evidence: [
    { book: "2samuel", ref: "12:24", quote: "she bare a son, and he called his name Solomon" },
    { book: "1kings", ref: "1:11", quote: "Bathsheba the mother of Solomon" } ] },
  { ids: { "2samuel": "joab", "1kings": "joab" }, evidence: [
    { book: "2samuel", ref: "3:30", quote: "Joab and Abishai his brother slew Abner" },
    { book: "1kings", ref: "2:5", quote: "what Joab the son of Zeruiah did to me, and what he did to the two captains of the hosts of Israel, unto Abner the son of Ner, and unto Amasa the son of Jether, whom he slew" } ] },
  { ids: { "2samuel": "nathan", "1kings": "nathan" }, evidence: [
    { book: "2samuel", ref: "12:25", quote: "Nathan the prophet" },
    { book: "1kings", ref: "1:8", quote: "Nathan the prophet" } ] },
  { ids: { "2samuel": "zadok", "1kings": "zadok" }, evidence: [
    { book: "2samuel", ref: "15:27", quote: "Zadok the priest" },
    { book: "1kings", ref: "1:8", quote: "Zadok the priest" } ] },
  { ids: { "2samuel": "benaiah", "1kings": "benaiah" }, evidence: [
    { book: "2samuel", ref: "8:18", quote: "Benaiah the son of Jehoiada" },
    { book: "1kings", ref: "1:8", quote: "Benaiah the son of Jehoiada" } ] },
  { ids: { "2samuel": "abiathar", "1kings": "abiathar" }, evidence: [
    { book: "2samuel", ref: "15:29", quote: "Zadok therefore and Abiathar carried the ark of God again to Jerusalem" },
    { book: "1kings", ref: "2:26", quote: "thou barest the ark of the Lord GOD before David my father" } ] },
  { ids: { "2samuel": "jonathan-abiathar", "1kings": "jonathan-abiathar" }, evidence: [
    { book: "2samuel", ref: "15:27", quote: "Jonathan the son of Abiathar" },
    { book: "1kings", ref: "1:42", quote: "Jonathan the son of Abiathar the priest" } ] },
  { ids: { "2samuel": "shimei", "1kings": "shimei" }, evidence: [
    { book: "2samuel", ref: "16:5", quote: "Shimei, the son of Gera" },
    { book: "1kings", ref: "2:8", quote: "Shimei the son of Gera, a Benjamite of Bahurim, which cursed me with a grievous curse" } ] },
  { ids: { "2samuel": "hiram", "1kings": "hiram" }, evidence: [
    { book: "2samuel", ref: "5:11", quote: "Hiram king of Tyre" },
    { book: "1kings", ref: "5:1", quote: "Hiram king of Tyre" } ] },
  { ids: { "1kings": "elijah", "romans": "elias" }, evidence: [
    { book: "1kings", ref: "19:18", quote: "I have left me seven thousand in Israel, all the knees which have not bowed unto Baal" },
    { book: "romans", ref: "11:4", quote: "I have reserved to myself seven thousand men, who have not bowed the knee to the image of Baal" } ] },
  { ids: { "1kings": "elijah", "2kings": "elijah" }, evidence: [
    { book: "1kings", ref: "17:1", quote: "Elijah the Tishbite" },
    { book: "2kings", ref: "1:8", quote: "It is Elijah the Tishbite" } ] },
  { ids: { "1kings": "elisha", "2kings": "elisha" }, evidence: [
    { book: "1kings", ref: "19:19", quote: "Elisha the son of Shaphat" },
    { book: "2kings", ref: "3:11", quote: "Elisha the son of Shaphat" } ] },
  { ids: { "1kings": "jehoshaphat", "2kings": "jehoshaphat" }, evidence: [
    { book: "1kings", ref: "22:10", quote: "Jehoshaphat the king of Judah" },
    { book: "2kings", ref: "3:7", quote: "Jehoshaphat the king of Judah" } ] },
  { ids: { "1kings": "jezebel", "2kings": "jezebel" }, evidence: [
    { book: "1kings", ref: "21:23", quote: "The dogs shall eat Jezebel by the wall of Jezreel" },
    { book: "2kings", ref: "9:10", quote: "the dogs shall eat Jezebel in the portion of Jezreel" } ] },
  { ids: { "1kings": "ahaziah", "2kings": "ahaziah-israel" }, evidence: [
    { book: "1kings", ref: "22:51", quote: "Ahaziah the son of Ahab began to reign over Israel in Samaria" },
    { book: "2kings", ref: "1:2", quote: "Ahaziah fell down through a lattice in his upper chamber that was in Samaria" } ] },
  { ids: { "1kings": "naboth", "2kings": "naboth" }, evidence: [
    { book: "1kings", ref: "21:1", quote: "Naboth the Jezreelite" },
    { book: "2kings", ref: "9:21", quote: "Naboth the Jezreelite" } ] },
  { ids: { "1kings": "benhadad", "2kings": "benhadad" }, evidence: [
    { book: "1kings", ref: "20:1", quote: "Benhadad the king of Syria" },
    { book: "2kings", ref: "8:7", quote: "Benhadad the king of Syria" } ] },
  { ids: { "1kings": "jeroboam", "2kings": "jeroboam-nebat" }, evidence: [
    { book: "1kings", ref: "11:26", quote: "Jeroboam the son of Nebat" },
    { book: "2kings", ref: "17:21", quote: "Jeroboam the son of Nebat" } ] },
  { ids: { "1kings": "man-of-god-judah", "2kings": "man-of-god-judah" }, evidence: [
    { book: "1kings", ref: "13:14", quote: "the man of God that camest from Judah" },
    { book: "2kings", ref: "23:17", quote: "the man of God, which came from Judah" } ] },
  { ids: { "1kings": "solomon", "2kings": "solomon" }, evidence: [
    { book: "1kings", ref: "11:5", quote: "Solomon went after Ashtoreth the goddess of the Zidonians" },
    { book: "2kings", ref: "23:13", quote: "Solomon the king of Israel had builded for Ashtoreth the abomination of the Zidonians" } ] },
  { ids: { "1kings": "david", "2kings": "david" }, evidence: [
    { book: "1kings", ref: "11:13", quote: "for David my servant's sake" },
    { book: "2kings", ref: "8:19", quote: "for David his servant's sake" } ] },
  { ids: { "2kings": "elijah", "luke": "elias" }, evidence: [
    { book: "2kings", ref: "1:10", quote: "let fire come down from heaven, and consume thee and thy fifty" },
    { book: "luke", ref: "9:54", quote: "fire to come down from heaven, and consume them, even as Elias did" } ] },
  { ids: { "genesis": "nimrod", "1chronicles": "nimrod" }, evidence: [
    { book: "genesis", ref: "10:8", quote: "Cush begat Nimrod: he began to be a mighty one in the earth" },
    { book: "1chronicles", ref: "1:10", quote: "Cush begat Nimrod: he began to be mighty upon the earth" } ] },
  { ids: { "genesis": "reuben", "1chronicles": "reuben" }, evidence: [
    { book: "genesis", ref: "49:4", quote: "thou wentest up to thy father's bed; then defiledst thou it" },
    { book: "1chronicles", ref: "5:1", quote: "he defiled his father's bed" } ] },
  { ids: { "genesis": "abraham", "1chronicles": "abraham" }, evidence: [
    { book: "genesis", ref: "17:5", quote: "thy name shall be Abraham" },
    { book: "1chronicles", ref: "1:27", quote: "Abram; the same is Abraham" } ] },
  { ids: { "exodus": "aaron", "1chronicles": "aaron" }, evidence: [
    { book: "exodus", ref: "6:20", quote: "she bare him Aaron and Moses" },
    { book: "1chronicles", ref: "6:3", quote: "the children of Amram; Aaron, and Moses, and Miriam" } ] },
  { ids: { "1samuel": "saul", "1chronicles": "saul" }, evidence: [
    { book: "1samuel", ref: "31:4", quote: "Saul took a sword, and fell upon it" },
    { book: "1chronicles", ref: "10:4", quote: "So Saul took a sword, and fell upon it" } ] },
  { ids: { "1samuel": "samuel", "1chronicles": "samuel" }, evidence: [
    { book: "1samuel", ref: "9:19", quote: "I am the seer" },
    { book: "1chronicles", ref: "9:22", quote: "Samuel the seer" } ] },
  { ids: { "2samuel": "david", "1chronicles": "david" }, evidence: [
    { book: "2samuel", ref: "5:3", quote: "they anointed David king over Israel" },
    { book: "1chronicles", ref: "11:3", quote: "they anointed David king over Israel" } ] },
  { ids: { "2samuel": "joab", "1chronicles": "joab" }, evidence: [
    { book: "2samuel", ref: "8:16", quote: "Joab the son of Zeruiah was over the host" },
    { book: "1chronicles", ref: "18:15", quote: "Joab the son of Zeruiah was over the host" } ] },
  { ids: { "2samuel": "abishai", "1chronicles": "abishai" }, evidence: [
    { book: "2samuel", ref: "23:18", quote: "he lifted up his spear against three hundred" },
    { book: "1chronicles", ref: "11:20", quote: "lifting up his spear against three hundred" } ] },
  { ids: { "2samuel": "benaiah", "1chronicles": "benaiah" }, evidence: [
    { book: "2samuel", ref: "8:18", quote: "Benaiah the son of Jehoiada" },
    { book: "1chronicles", ref: "18:17", quote: "Benaiah the son of Jehoiada" } ] },
  { ids: { "2samuel": "nathan", "1chronicles": "nathan" }, evidence: [
    { book: "2samuel", ref: "12:25", quote: "Nathan the prophet" },
    { book: "1chronicles", ref: "17:1", quote: "Nathan the prophet" } ] },
  { ids: { "2samuel": "gad", "1chronicles": "gad" }, evidence: [
    { book: "2samuel", ref: "24:11", quote: "the prophet Gad, David's seer" },
    { book: "1chronicles", ref: "21:9", quote: "Gad, David's seer" } ] },
  { ids: { "2samuel": "hiram", "1chronicles": "hiram" }, evidence: [
    { book: "2samuel", ref: "5:11", quote: "Hiram king of Tyre sent messengers to David" },
    { book: "1chronicles", ref: "14:1", quote: "Hiram king of Tyre sent messengers to David" } ] },
  { ids: { "2samuel": "michal", "1chronicles": "michal" }, evidence: [
    { book: "2samuel", ref: "6:16", quote: "Michal Saul's daughter looked through a window, and saw king David leaping and dancing" },
    { book: "1chronicles", ref: "15:29", quote: "Michal the daughter of Saul looking out at a window saw king David dancing" } ] },
  { ids: { "2samuel": "zadok", "1chronicles": "zadok" }, evidence: [
    { book: "2samuel", ref: "8:17", quote: "Zadok the son of Ahitub" },
    { book: "1chronicles", ref: "18:16", quote: "Zadok the son of Ahitub" } ] },
  { ids: { "2samuel": "hanun", "1chronicles": "hanun" }, evidence: [
    { book: "2samuel", ref: "10:2", quote: "Hanun the son of Nahash" },
    { book: "1chronicles", ref: "19:2", quote: "Hanun the son of Nahash" } ] },
  { ids: { "1kings": "solomon", "1chronicles": "solomon" }, evidence: [
    { book: "1kings", ref: "2:12", quote: "Then sat Solomon upon the throne of David his father" },
    { book: "1chronicles", ref: "29:23", quote: "Solomon sat on the throne of the LORD as king instead of David his father" } ] },
  { ids: { "1chronicles": "david", "2chronicles": "david" }, evidence: [
    { book: "1chronicles", ref: "15:1", quote: "prepared a place for the ark of God, and pitched for it a tent" },
    { book: "2chronicles", ref: "1:4", quote: "the place which David had prepared for it: for he had pitched a tent for it at Jerusalem" } ] },
  { ids: { "1chronicles": "solomon", "2chronicles": "solomon" }, evidence: [
    { book: "1chronicles", ref: "22:10", quote: "He shall build an house for my name" },
    { book: "2chronicles", ref: "6:9", quote: "he shall build the house for my name" } ] },
  { ids: { "1kings": "solomon", "2chronicles": "solomon" }, evidence: [
    { book: "1kings", ref: "3:5", quote: "Ask what I shall give thee" },
    { book: "2chronicles", ref: "1:7", quote: "Ask what I shall give thee" } ] },
  { ids: { "1kings": "sheba", "2chronicles": "sheba" }, evidence: [
    { book: "1kings", ref: "10:1", quote: "the queen of Sheba heard of the fame of Solomon" },
    { book: "2chronicles", ref: "9:1", quote: "the queen of Sheba heard of the fame of Solomon" } ] },
  { ids: { "1kings": "rehoboam", "2chronicles": "rehoboam" }, evidence: [
    { book: "1kings", ref: "12:14", quote: "I will chastise you with scorpions" },
    { book: "2chronicles", ref: "10:14", quote: "I will chastise you with scorpions" } ] },
  { ids: { "1kings": "jeroboam", "2chronicles": "jeroboam" }, evidence: [
    { book: "1kings", ref: "12:15", quote: "Jeroboam the son of Nebat" },
    { book: "2chronicles", ref: "10:2", quote: "Jeroboam the son of Nebat" } ] },
  { ids: { "1kings": "shemaiah", "2chronicles": "shemaiah" }, evidence: [
    { book: "1kings", ref: "12:22", quote: "Shemaiah the man of God" },
    { book: "2chronicles", ref: "11:2", quote: "Shemaiah the man of God" } ] },
  { ids: { "1kings": "shishak", "2chronicles": "shishak" }, evidence: [
    { book: "1kings", ref: "14:25", quote: "Shishak king of Egypt came up against Jerusalem" },
    { book: "2chronicles", ref: "12:9", quote: "Shishak king of Egypt came up against Jerusalem" } ] },
  { ids: { "1kings": "asa", "2chronicles": "asa" }, evidence: [
    { book: "1kings", ref: "15:13", quote: "Maachah his mother, even her he removed from being queen" },
    { book: "2chronicles", ref: "15:16", quote: "Maachah the mother of Asa the king, he removed her from being queen" } ] },
  { ids: { "1kings": "maachah", "2chronicles": "maachah" }, evidence: [
    { book: "1kings", ref: "15:13", quote: "Maachah his mother, even her he removed from being queen" },
    { book: "2chronicles", ref: "15:16", quote: "Maachah the mother of Asa the king, he removed her from being queen" } ] },
  { ids: { "1kings": "baasha", "2chronicles": "baasha" }, evidence: [
    { book: "1kings", ref: "15:17", quote: "Baasha king of Israel went up against Judah, and built Ramah" },
    { book: "2chronicles", ref: "16:1", quote: "Baasha king of Israel came up against Judah, and built Ramah" } ] },
  { ids: { "1kings": "benhadad-tabrimon", "2chronicles": "benhadad" }, evidence: [
    { book: "1kings", ref: "15:20", quote: "So Benhadad hearkened unto king Asa" },
    { book: "2chronicles", ref: "16:4", quote: "And Benhadad hearkened unto king Asa" } ] },
  { ids: { "1kings": "jehoshaphat", "2chronicles": "jehoshaphat" }, evidence: [
    { book: "1kings", ref: "22:4", quote: "I am as thou art" },
    { book: "2chronicles", ref: "18:3", quote: "I am as thou art" } ] },
  { ids: { "1kings": "ahab", "2chronicles": "ahab" }, evidence: [
    { book: "1kings", ref: "22:34", quote: "smote the king of Israel between the joints of the harness" },
    { book: "2chronicles", ref: "18:33", quote: "smote the king of Israel between the joints of the harness" } ] },
  { ids: { "1kings": "micaiah", "2chronicles": "micaiah" }, evidence: [
    { book: "1kings", ref: "22:28", quote: "If thou return at all in peace, the LORD hath not spoken by me" },
    { book: "2chronicles", ref: "18:27", quote: "If thou certainly return in peace, then hath not the LORD spoken by me" } ] },
  { ids: { "1kings": "zedekiah-chenaanah", "2chronicles": "zedekiah-chenaanah" }, evidence: [
    { book: "1kings", ref: "22:11", quote: "Zedekiah the son of Chenaanah" },
    { book: "2chronicles", ref: "18:10", quote: "Zedekiah the son of Chenaanah" } ] },
  { ids: { "1kings": "jehu-hanani", "2chronicles": "jehu-hanani" }, evidence: [
    { book: "1kings", ref: "16:1", quote: "Jehu the son of Hanani" },
    { book: "2chronicles", ref: "19:2", quote: "Jehu the son of Hanani" } ] },
  { ids: { "1kings": "elijah", "2chronicles": "elijah" }, evidence: [
    { book: "1kings", ref: "18:36", quote: "Elijah the prophet" },
    { book: "2chronicles", ref: "21:12", quote: "Elijah the prophet" } ] },
  { ids: { "2kings": "jehoram-judah", "2chronicles": "jehoram" }, evidence: [
    { book: "2kings", ref: "8:17", quote: "Thirty and two years old was he when he began to reign; and he reigned eight years in Jerusalem" },
    { book: "2chronicles", ref: "21:5", quote: "Jehoram was thirty and two years old when he began to reign, and he reigned eight years in Jerusalem" } ] },
  { ids: { "2kings": "ahaziah-judah", "2chronicles": "ahaziah" }, evidence: [
    { book: "2kings", ref: "8:26", quote: "Athaliah, the daughter of Omri" },
    { book: "2chronicles", ref: "22:2", quote: "Athaliah the daughter of Omri" } ] },
  { ids: { "2kings": "athaliah", "2chronicles": "athaliah" }, evidence: [
    { book: "2kings", ref: "11:1", quote: "destroyed all the seed royal" },
    { book: "2chronicles", ref: "22:10", quote: "destroyed all the seed royal" } ] },
  { ids: { "2kings": "jehu", "2chronicles": "jehu" }, evidence: [
    { book: "2kings", ref: "9:20", quote: "Jehu the son of Nimshi" },
    { book: "2chronicles", ref: "22:7", quote: "Jehu the son of Nimshi" } ] },
  { ids: { "2kings": "joash-judah", "2chronicles": "joash" }, evidence: [
    { book: "2kings", ref: "11:21", quote: "Seven years old was Jehoash when he began to reign" },
    { book: "2chronicles", ref: "24:1", quote: "Joash was seven years old when he began to reign" } ] },
  { ids: { "2kings": "jehoiada", "2chronicles": "jehoiada" }, evidence: [
    { book: "2kings", ref: "11:9", quote: "Jehoiada the priest" },
    { book: "2chronicles", ref: "23:8", quote: "Jehoiada the priest" } ] },
  { ids: { "2kings": "amaziah", "2chronicles": "amaziah" }, evidence: [
    { book: "2kings", ref: "14:9", quote: "The thistle that was in Lebanon sent to the cedar that was in Lebanon" },
    { book: "2chronicles", ref: "25:18", quote: "The thistle that was in Lebanon sent to the cedar that was in Lebanon" } ] },
  { ids: { "2kings": "joash-israel", "2chronicles": "joash-israel" }, evidence: [
    { book: "2kings", ref: "14:9", quote: "The thistle that was in Lebanon sent to the cedar that was in Lebanon" },
    { book: "2chronicles", ref: "25:18", quote: "The thistle that was in Lebanon sent to the cedar that was in Lebanon" } ] },
  { ids: { "2kings": "jotham", "2chronicles": "jotham" }, evidence: [
    { book: "2kings", ref: "15:35", quote: "He built the higher gate of the house of the LORD" },
    { book: "2chronicles", ref: "27:3", quote: "He built the high gate of the house of the LORD" } ] },
  { ids: { "2kings": "ahaz", "2chronicles": "ahaz" }, evidence: [
    { book: "2kings", ref: "16:2", quote: "Twenty years old was Ahaz when he began to reign, and reigned sixteen years in Jerusalem" },
    { book: "2chronicles", ref: "28:1", quote: "Ahaz was twenty years old when he began to reign, and he reigned sixteen years in Jerusalem" } ] },
  { ids: { "2kings": "pekah", "2chronicles": "pekah" }, evidence: [
    { book: "2kings", ref: "15:27", quote: "Pekah the son of Remaliah" },
    { book: "2chronicles", ref: "28:6", quote: "Pekah the son of Remaliah" } ] },
  { ids: { "2kings": "hezekiah", "2chronicles": "hezekiah" }, evidence: [
    { book: "2kings", ref: "20:21", quote: "Hezekiah slept with his fathers" },
    { book: "2chronicles", ref: "32:33", quote: "Hezekiah slept with his fathers" } ] },
  { ids: { "2kings": "sennacherib", "2chronicles": "sennacherib" }, evidence: [
    { book: "2kings", ref: "18:13", quote: "Sennacherib king of Assyria" },
    { book: "2chronicles", ref: "32:1", quote: "Sennacherib king of Assyria" } ] },
  { ids: { "2kings": "isaiah", "2chronicles": "isaiah" }, evidence: [
    { book: "2kings", ref: "19:2", quote: "Isaiah the prophet the son of Amoz" },
    { book: "2chronicles", ref: "26:22", quote: "Isaiah the prophet, the son of Amoz" } ] },
  { ids: { "2kings": "manasseh", "2chronicles": "manasseh" }, evidence: [
    { book: "2kings", ref: "21:1", quote: "Manasseh was twelve years old when he began to reign, and reigned fifty and five years in Jerusalem" },
    { book: "2chronicles", ref: "33:1", quote: "Manasseh was twelve years old when he began to reign, and he reigned fifty and five years in Jerusalem" } ] },
  { ids: { "2kings": "amon", "2chronicles": "amon" }, evidence: [
    { book: "2kings", ref: "21:19", quote: "Amon was twenty and two years old when he began to reign, and he reigned two years in Jerusalem" },
    { book: "2chronicles", ref: "33:21", quote: "Amon was two and twenty years old when he began to reign, and reigned two years in Jerusalem" } ] },
  { ids: { "2kings": "josiah", "2chronicles": "josiah" }, evidence: [
    { book: "2kings", ref: "22:1", quote: "Josiah was eight years old when he began to reign" },
    { book: "2chronicles", ref: "34:1", quote: "Josiah was eight years old when he began to reign" } ] },
  { ids: { "2kings": "hilkiah", "2chronicles": "hilkiah" }, evidence: [
    { book: "2kings", ref: "22:8", quote: "I have found the book of the law in the house of the LORD" },
    { book: "2chronicles", ref: "34:15", quote: "I have found the book of the law in the house of the LORD" } ] },
  { ids: { "2kings": "shaphan", "2chronicles": "shaphan" }, evidence: [
    { book: "2kings", ref: "22:8", quote: "Shaphan the scribe" },
    { book: "2chronicles", ref: "34:15", quote: "Shaphan the scribe" } ] },
  { ids: { "2kings": "huldah", "2chronicles": "huldah" }, evidence: [
    { book: "2kings", ref: "22:14", quote: "Huldah the prophetess" },
    { book: "2chronicles", ref: "34:22", quote: "Huldah the prophetess" } ] },
  { ids: { "2kings": "jehoahaz-josiah", "2chronicles": "jehoahaz" }, evidence: [
    { book: "2kings", ref: "23:31", quote: "Jehoahaz was twenty and three years old when he began to reign; and he reigned three months in Jerusalem" },
    { book: "2chronicles", ref: "36:2", quote: "Jehoahaz was twenty and three years old when he began to reign, and he reigned three months in Jerusalem" } ] },
  { ids: { "2kings": "jehoiakim", "2chronicles": "jehoiakim" }, evidence: [
    { book: "2kings", ref: "23:34", quote: "turned his name to Jehoiakim" },
    { book: "2chronicles", ref: "36:4", quote: "turned his name to Jehoiakim" } ] },
  { ids: { "2kings": "nebuchadnezzar", "2chronicles": "nebuchadnezzar" }, evidence: [
    { book: "2kings", ref: "24:1", quote: "Nebuchadnezzar king of Babylon" },
    { book: "2chronicles", ref: "36:6", quote: "Nebuchadnezzar king of Babylon" } ] },
  { ids: { "2kings": "jehoiachin", "2chronicles": "jehoiachin" }, evidence: [
    { book: "2kings", ref: "24:6", quote: "Jehoiachin his son reigned in his stead" },
    { book: "2chronicles", ref: "36:8", quote: "Jehoiachin his son reigned in his stead" } ] },
  { ids: { "2kings": "zedekiah", "2chronicles": "zedekiah" }, evidence: [
    { book: "2kings", ref: "24:18", quote: "Zedekiah was twenty and one years old when he began to reign, and he reigned eleven years in Jerusalem" },
    { book: "2chronicles", ref: "36:11", quote: "Zedekiah was one and twenty years old when he began to reign, and reigned eleven years in Jerusalem" } ] },
  { ids: { "2chronicles": "cyrus", "ezra": "cyrus" }, evidence: [
    { book: "2chronicles", ref: "36:22", quote: "the LORD stirred up the spirit of Cyrus king of Persia" },
    { book: "ezra", ref: "1:1", quote: "the LORD stirred up the spirit of Cyrus king of Persia" } ] },
  { ids: { "ezra": "zerubbabel", "nehemiah": "zerubbabel" }, evidence: [
    { book: "ezra", ref: "3:2", quote: "Zerubbabel the son of Shealtiel" },
    { book: "nehemiah", ref: "12:1", quote: "Zerubbabel the son of Shealtiel" } ] },
  { ids: { "ezra": "ezra", "nehemiah": "ezra" }, evidence: [
    { book: "ezra", ref: "7:11", quote: "Ezra the priest, the scribe" },
    { book: "nehemiah", ref: "12:26", quote: "Ezra the priest, the scribe" } ] },
  { ids: { "ezra": "artaxerxes", "nehemiah": "artaxerxes" }, evidence: [
    { book: "ezra", ref: "7:7", quote: "Artaxerxes the king" },
    { book: "nehemiah", ref: "2:1", quote: "Artaxerxes the king" } ] },
  { ids: { "job": "job", "james": "job" }, evidence: [
    { book: "job", ref: "42:12", quote: "the LORD blessed the latter end of Job" },
    { book: "james", ref: "5:11", quote: "Ye have heard of the patience of Job, and have seen the end of the Lord" } ] },
  { ids: { "psalms": "melchizedek", "hebrews": "melchisedec" }, evidence: [
    { book: "psalms", ref: "110:4", quote: "Thou art a priest for ever after the order of Melchizedek" },
    { book: "hebrews", ref: "5:6", quote: "Thou art a priest for ever after the order of Melchisedec" } ] },
  { ids: { "2samuel": "david", "psalms": "david" }, evidence: [
    { book: "2samuel", ref: "22:51", quote: "sheweth mercy to his anointed, unto David, and to his seed for evermore" },
    { book: "psalms", ref: "18:50", quote: "sheweth mercy to his anointed, to David, and to his seed for evermore" } ] },
  { ids: { "numbers": "moses", "psalms": "moses" }, evidence: [
    { book: "numbers", ref: "33:1", quote: "under the hand of Moses and Aaron" },
    { book: "psalms", ref: "77:20", quote: "by the hand of Moses and Aaron" } ] },
  { ids: { "numbers": "aaron", "psalms": "aaron" }, evidence: [
    { book: "numbers", ref: "33:1", quote: "under the hand of Moses and Aaron" },
    { book: "psalms", ref: "77:20", quote: "by the hand of Moses and Aaron" } ] },
  { ids: { "numbers": "phinehas", "psalms": "phinehas" }, evidence: [
    { book: "numbers", ref: "25:8", quote: "So the plague was stayed" },
    { book: "psalms", ref: "106:30", quote: "so the plague was stayed" } ] },
  { ids: { "1samuel": "samuel", "psalms": "samuel" }, evidence: [
    { book: "1samuel", ref: "12:18", quote: "So Samuel called unto the LORD" },
    { book: "psalms", ref: "99:6", quote: "they called upon the LORD, and he answered them" } ] },
  { ids: { "genesis": "joseph", "psalms": "joseph" }, evidence: [
    { book: "genesis", ref: "45:5", quote: "ye sold me hither: for God did send me before you" },
    { book: "psalms", ref: "105:17", quote: "He sent a man before them, even Joseph, who was sold for a servant" } ] },
  { ids: { "1chronicles": "abraham", "psalms": "abraham" }, evidence: [
    { book: "1chronicles", ref: "16:16", quote: "Even of the covenant which he made with Abraham, and of his oath unto Isaac" },
    { book: "psalms", ref: "105:9", quote: "Which covenant he made with Abraham, and his oath unto Isaac" } ] },
  { ids: { "1kings": "solomon", "proverbs": "solomon" }, evidence: [
    { book: "1kings", ref: "4:32", quote: "he spake three thousand proverbs" },
    { book: "proverbs", ref: "1:1", quote: "The proverbs of Solomon the son of David, king of Israel" } ] },
  { ids: { "2kings": "hezekiah", "proverbs": "hezekiah" }, evidence: [
    { book: "2kings", ref: "18:14", quote: "Hezekiah king of Judah" },
    { book: "proverbs", ref: "25:1", quote: "Hezekiah king of Judah" } ] },
  { ids: { "1kings": "solomon", "songofsolomon": "solomon" }, evidence: [
    { book: "1kings", ref: "4:32", quote: "his songs were a thousand and five" },
    { book: "songofsolomon", ref: "1:1", quote: "The song of songs, which is Solomon's" } ] },
  { ids: { "2kings": "isaiah", "isaiah": "isaiah" }, evidence: [
    { book: "2kings", ref: "19:20", quote: "Then Isaiah the son of Amoz sent to Hezekiah" },
    { book: "isaiah", ref: "37:21", quote: "Then Isaiah the son of Amoz sent unto Hezekiah" } ] },
  { ids: { "2chronicles": "isaiah", "isaiah": "isaiah" }, evidence: [
    { book: "2chronicles", ref: "32:32", quote: "the vision of Isaiah the prophet, the son of Amoz" },
    { book: "isaiah", ref: "1:1", quote: "The vision of Isaiah the son of Amoz" } ] },
  { ids: { "2kings": "hezekiah", "isaiah": "hezekiah" }, evidence: [
    { book: "2kings", ref: "18:13", quote: "in the fourteenth year of king Hezekiah" },
    { book: "isaiah", ref: "36:1", quote: "in the fourteenth year of king Hezekiah" } ] },
  { ids: { "2chronicles": "hezekiah", "isaiah": "hezekiah" }, evidence: [
    { book: "2chronicles", ref: "32:32", quote: "the acts of Hezekiah, and his goodness, behold, they are written in the vision of Isaiah" },
    { book: "isaiah", ref: "1:1", quote: "in the days of Uzziah, Jotham, Ahaz, and Hezekiah, kings of Judah" } ] },
  { ids: { "2kings": "sennacherib", "isaiah": "sennacherib" }, evidence: [
    { book: "2kings", ref: "18:13", quote: "did Sennacherib king of Assyria come up against all the fenced cities of Judah" },
    { book: "isaiah", ref: "36:1", quote: "Sennacherib king of Assyria came up against all the defenced cities of Judah" } ] },
  { ids: { "2chronicles": "sennacherib", "isaiah": "sennacherib" }, evidence: [
    { book: "2chronicles", ref: "32:1", quote: "Sennacherib king of Assyria" },
    { book: "isaiah", ref: "36:1", quote: "Sennacherib king of Assyria" } ] },
  { ids: { "2kings": "rabshakeh", "isaiah": "rabshakeh" }, evidence: [
    { book: "2kings", ref: "18:17", quote: "Rabshakeh from Lachish" },
    { book: "isaiah", ref: "36:2", quote: "Rabshakeh from Lachish" } ] },
  { ids: { "2kings": "eliakim", "isaiah": "eliakim" }, evidence: [
    { book: "2kings", ref: "18:18", quote: "Eliakim the son of Hilkiah, which was over the household" },
    { book: "isaiah", ref: "36:22", quote: "Eliakim, the son of Hilkiah, that was over the household" } ] },
  { ids: { "2kings": "ahaz", "isaiah": "ahaz" }, evidence: [
    { book: "2kings", ref: "16:5", quote: "Rezin king of Syria and Pekah son of Remaliah king of Israel came up to Jerusalem to war" },
    { book: "isaiah", ref: "7:1", quote: "Rezin the king of Syria, and Pekah the son of Remaliah, king of Israel, went up toward Jerusalem to war" } ] },
  { ids: { "2kings": "rezin", "isaiah": "rezin" }, evidence: [
    { book: "2kings", ref: "16:5", quote: "Rezin king of Syria" },
    { book: "isaiah", ref: "7:1", quote: "Rezin the king of Syria" } ] },
  { ids: { "2kings": "pekah", "isaiah": "pekah" }, evidence: [
    { book: "2kings", ref: "16:5", quote: "Pekah son of Remaliah king of Israel" },
    { book: "isaiah", ref: "7:1", quote: "Pekah the son of Remaliah, king of Israel" } ] },
  { ids: { "2chronicles": "uzziah", "isaiah": "uzziah" }, evidence: [
    { book: "2chronicles", ref: "26:22", quote: "the acts of Uzziah, first and last, did Isaiah the prophet, the son of Amoz, write" },
    { book: "isaiah", ref: "1:1", quote: "The vision of Isaiah the son of Amoz, which he saw concerning Judah and Jerusalem in the days of Uzziah" } ] },
  { ids: { "2chronicles": "ahaz", "isaiah": "ahaz" }, evidence: [
    { book: "2chronicles", ref: "27:9", quote: "Jotham slept with his fathers, and they buried him in the city of David: and Ahaz his son reigned in his stead" },
    { book: "isaiah", ref: "7:1", quote: "Ahaz the son of Jotham" } ] },
  { ids: { "ezra": "cyrus", "isaiah": "cyrus" }, evidence: [
    { book: "ezra", ref: "1:2", quote: "he hath charged me to build him an house at Jerusalem" },
    { book: "isaiah", ref: "44:28", quote: "to the temple, Thy foundation shall be laid" } ] },
  { ids: { "2chronicles": "jeremiah", "jeremiah": "jeremiah" }, evidence: [
    { book: "2chronicles", ref: "36:12", quote: "Jeremiah the prophet speaking from the mouth of the LORD" },
    { book: "jeremiah", ref: "37:2", quote: "the words of the LORD, which he spake by the prophet Jeremiah" } ] },
  { ids: { "2kings": "zedekiah", "jeremiah": "zedekiah" }, evidence: [
    { book: "2kings", ref: "24:18", quote: "he reigned eleven years in Jerusalem. And his mother's name was Hamutal" },
    { book: "jeremiah", ref: "52:1", quote: "he reigned eleven years in Jerusalem. And his mother's name was Hamutal" } ] },
  { ids: { "2chronicles": "zedekiah", "jeremiah": "zedekiah" }, evidence: [
    { book: "2chronicles", ref: "36:11", quote: "Zedekiah was one and twenty years old when he began to reign" },
    { book: "jeremiah", ref: "52:1", quote: "Zedekiah was one and twenty years old when he began to reign" } ] },
  { ids: { "2kings": "jehoiakim", "jeremiah": "jehoiakim" }, evidence: [
    { book: "2kings", ref: "24:1", quote: "Nebuchadnezzar king of Babylon came up, and Jehoiakim became his servant" },
    { book: "jeremiah", ref: "25:1", quote: "the fourth year of Jehoiakim the son of Josiah king of Judah" } ] },
  { ids: { "2chronicles": "jehoiakim", "jeremiah": "jehoiakim" }, evidence: [
    { book: "2chronicles", ref: "36:5", quote: "Jehoiakim was twenty and five years old when he began to reign" },
    { book: "jeremiah", ref: "1:3", quote: "Jehoiakim the son of Josiah king of Judah" } ] },
  { ids: { "2kings": "josiah", "jeremiah": "josiah" }, evidence: [
    { book: "2kings", ref: "21:26", quote: "Josiah his son reigned in his stead" },
    { book: "jeremiah", ref: "1:2", quote: "Josiah the son of Amon king of Judah" } ] },
  { ids: { "2chronicles": "josiah", "jeremiah": "josiah" }, evidence: [
    { book: "2chronicles", ref: "35:1", quote: "Josiah kept a passover unto the LORD in Jerusalem" },
    { book: "jeremiah", ref: "1:2", quote: "Josiah the son of Amon king of Judah" } ] },
  { ids: { "2kings": "nebuchadnezzar", "jeremiah": "nebuchadnezzar" }, evidence: [
    { book: "2kings", ref: "24:11", quote: "Nebuchadnezzar king of Babylon came against the city" },
    { book: "jeremiah", ref: "34:1", quote: "Nebuchadnezzar king of Babylon, and all his army" } ] },
  { ids: { "2chronicles": "nebuchadnezzar", "jeremiah": "nebuchadnezzar" }, evidence: [
    { book: "2chronicles", ref: "36:6", quote: "Nebuchadnezzar king of Babylon" },
    { book: "jeremiah", ref: "27:20", quote: "Nebuchadnezzar king of Babylon" } ] },
  { ids: { "2kings": "nebuzaradan", "jeremiah": "nebuzaradan" }, evidence: [
    { book: "2kings", ref: "25:8", quote: "came Nebuzaradan, captain of the guard" },
    { book: "jeremiah", ref: "52:12", quote: "came Nebuzaradan, captain of the guard" } ] },
  { ids: { "2kings": "gedaliah", "jeremiah": "gedaliah" }, evidence: [
    { book: "2kings", ref: "25:22", quote: "Gedaliah the son of Ahikam, the son of Shaphan" },
    { book: "jeremiah", ref: "40:9", quote: "Gedaliah the son of Ahikam the son of Shaphan" } ] },
  { ids: { "2kings": "ishmael", "jeremiah": "ishmael" }, evidence: [
    { book: "2kings", ref: "25:25", quote: "Ishmael the son of Nethaniah, the son of Elishama, of the seed royal" },
    { book: "jeremiah", ref: "41:1", quote: "Ishmael the son of Nethaniah the son of Elishama, of the seed royal" } ] },
  { ids: { "2kings": "jehoiachin", "jeremiah": "jehoiachin" }, evidence: [
    { book: "2kings", ref: "25:27", quote: "the seven and thirtieth year of the captivity of Jehoiachin king of Judah" },
    { book: "jeremiah", ref: "52:31", quote: "the seven and thirtieth year of the captivity of Jehoiachin king of Judah" } ] },
  { ids: { "2kings": "evilmerodach", "jeremiah": "evilmerodach" }, evidence: [
    { book: "2kings", ref: "25:27", quote: "Evilmerodach king of Babylon" },
    { book: "jeremiah", ref: "52:31", quote: "Evilmerodach king of Babylon" } ] },
  { ids: { "2kings": "hezekiah", "jeremiah": "hezekiah" }, evidence: [
    { book: "2kings", ref: "18:1", quote: "Hezekiah the son of Ahaz king of Judah" },
    { book: "jeremiah", ref: "26:18", quote: "Hezekiah king of Judah" } ] },
  { ids: { "2kings": "manasseh", "jeremiah": "manasseh" }, evidence: [
    { book: "2kings", ref: "20:21", quote: "Manasseh his son reigned in his stead" },
    { book: "jeremiah", ref: "15:4", quote: "Manasseh the son of Hezekiah king of Judah" } ] },
  { ids: { "2kings": "jehoiachin", "ezekiel": "jehoiachin" }, evidence: [
    { book: "2kings", ref: "25:27", quote: "the captivity of Jehoiachin king of Judah" },
    { book: "ezekiel", ref: "1:2", quote: "king Jehoiachin's captivity" } ] },
  { ids: { "jeremiah": "jehoiachin", "ezekiel": "jehoiachin" }, evidence: [
    { book: "jeremiah", ref: "52:31", quote: "the captivity of Jehoiachin king of Judah" },
    { book: "ezekiel", ref: "1:2", quote: "king Jehoiachin's captivity" } ] },
  { ids: { "jeremiah": "nebuchadrezzar", "ezekiel": "nebuchadrezzar" }, evidence: [
    { book: "jeremiah", ref: "46:13", quote: "Nebuchadrezzar king of Babylon should come and smite the land of Egypt" },
    { book: "ezekiel", ref: "29:19", quote: "I will give the land of Egypt unto Nebuchadrezzar king of Babylon" } ] },
  { ids: { "2kings": "nebuchadnezzar", "daniel": "nebuchadnezzar" }, evidence: [
    { book: "2kings", ref: "24:11", quote: "Nebuchadnezzar king of Babylon came against the city" },
    { book: "daniel", ref: "1:1", quote: "came Nebuchadnezzar king of Babylon unto Jerusalem, and besieged it" } ] },
  { ids: { "jeremiah": "nebuchadnezzar", "daniel": "nebuchadnezzar" }, evidence: [
    { book: "jeremiah", ref: "34:1", quote: "Nebuchadnezzar king of Babylon, and all his army" },
    { book: "daniel", ref: "1:1", quote: "Nebuchadnezzar king of Babylon unto Jerusalem" } ] },
  { ids: { "2chronicles": "nebuchadnezzar", "daniel": "nebuchadnezzar" }, evidence: [
    { book: "2chronicles", ref: "36:6", quote: "Against him came up Nebuchadnezzar king of Babylon" },
    { book: "daniel", ref: "1:1", quote: "came Nebuchadnezzar king of Babylon unto Jerusalem" } ] },
  { ids: { "2kings": "jehoiakim", "daniel": "jehoiakim" }, evidence: [
    { book: "2kings", ref: "24:1", quote: "Nebuchadnezzar king of Babylon came up, and Jehoiakim became his servant" },
    { book: "daniel", ref: "1:1", quote: "In the third year of the reign of Jehoiakim king of Judah came Nebuchadnezzar" } ] },
  { ids: { "jeremiah": "jeremiah", "daniel": "jeremiah" }, evidence: [
    { book: "jeremiah", ref: "25:11", quote: "these nations shall serve the king of Babylon seventy years" },
    { book: "daniel", ref: "9:2", quote: "the word of the LORD came to Jeremiah the prophet, that he would accomplish seventy years" } ] },
  { ids: { "ezra": "cyrus", "daniel": "cyrus" }, evidence: [
    { book: "ezra", ref: "1:1", quote: "Cyrus king of Persia" },
    { book: "daniel", ref: "10:1", quote: "Cyrus king of Persia" } ] },
  { ids: { "joel": "joel", "acts": "joel" }, evidence: [
    { book: "joel", ref: "2:28", quote: "I will pour out my spirit upon all flesh; and your sons and your daughters shall prophesy" },
    { book: "acts", ref: "2:16", quote: "this is that which was spoken by the prophet Joel" } ] },
  { ids: { "genesis": "jacob", "hosea": "jacob" }, evidence: [
    { book: "genesis", ref: "25:26", quote: "his hand took hold on Esau's heel; and his name was called Jacob" },
    { book: "hosea", ref: "12:3", quote: "He took his brother by the heel in the womb" } ] },
  { ids: { "2kings": "jeroboam-joash", "hosea": "jeroboam" }, evidence: [
    { book: "2kings", ref: "14:23", quote: "Jeroboam the son of Joash king of Israel" },
    { book: "hosea", ref: "1:1", quote: "Jeroboam the son of Joash, king of Israel" } ] },
  { ids: { "2kings": "jonah", "jonah": "jonah" }, evidence: [
    { book: "2kings", ref: "14:25", quote: "Jonah, the son of Amittai, the prophet" },
    { book: "jonah", ref: "1:1", quote: "Jonah the son of Amittai" } ] },
  { ids: { "2kings": "jeroboam-joash", "amos": "jeroboam" }, evidence: [
    { book: "2kings", ref: "14:23", quote: "Jeroboam the son of Joash king of Israel" },
    { book: "amos", ref: "1:1", quote: "Jeroboam the son of Joash king of Israel" } ] },
  { ids: { "hosea": "jeroboam", "amos": "jeroboam" }, evidence: [
    { book: "hosea", ref: "1:1", quote: "in the days of Jeroboam the son of Joash, king of Israel" },
    { book: "amos", ref: "1:1", quote: "in the days of Jeroboam the son of Joash king of Israel" } ] },
  { ids: { "jeremiah": "micah", "micah": "micah" }, evidence: [
    { book: "jeremiah", ref: "26:18", quote: "Micah the Morasthite prophesied in the days of Hezekiah king of Judah" },
    { book: "micah", ref: "1:1", quote: "Micah the Morasthite in the days of Jotham, Ahaz, and Hezekiah" } ] },
  { ids: { "numbers": "balak", "micah": "balak" }, evidence: [
    { book: "numbers", ref: "22:4", quote: "Balak the son of Zippor was king of the Moabites" },
    { book: "micah", ref: "6:5", quote: "Balak king of Moab" } ] },
  { ids: { "numbers": "balaam", "micah": "balaam" }, evidence: [
    { book: "numbers", ref: "22:5", quote: "Balaam the son of Beor" },
    { book: "micah", ref: "6:5", quote: "Balaam the son of Beor" } ] },
  { ids: { "jeremiah": "josiah", "zephaniah": "josiah" }, evidence: [
    { book: "jeremiah", ref: "1:2", quote: "Josiah the son of Amon king of Judah" },
    { book: "zephaniah", ref: "1:1", quote: "Josiah the son of Amon, king of Judah" } ] },
  { ids: { "2kings": "josiah", "zephaniah": "josiah" }, evidence: [
    { book: "2kings", ref: "21:26", quote: "Josiah his son reigned in his stead" },
    { book: "zephaniah", ref: "1:1", quote: "Josiah the son of Amon, king of Judah" } ] },
  { ids: { "ezra": "haggai", "haggai": "haggai" }, evidence: [
    { book: "ezra", ref: "5:1", quote: "Haggai the prophet" },
    { book: "haggai", ref: "1:1", quote: "Haggai the prophet" } ] },
  { ids: { "ezra": "zechariah", "zechariah": "zechariah" }, evidence: [
    { book: "ezra", ref: "5:1", quote: "Zechariah the son of Iddo" },
    { book: "zechariah", ref: "1:1", quote: "Zechariah, the son of Berechiah, the son of Iddo the prophet" } ] },
  { ids: { "ezra": "zerubbabel", "haggai": "zerubbabel" }, evidence: [
    { book: "ezra", ref: "5:2", quote: "Zerubbabel the son of Shealtiel" },
    { book: "haggai", ref: "1:1", quote: "Zerubbabel the son of Shealtiel" } ] },
  { ids: { "haggai": "zerubbabel", "zechariah": "zerubbabel" }, evidence: [
    { book: "haggai", ref: "1:14", quote: "the spirit of Zerubbabel the son of Shealtiel" },
    { book: "zechariah", ref: "4:9", quote: "The hands of Zerubbabel have laid the foundation of this house" } ] },
  { ids: { "haggai": "joshua", "zechariah": "joshua" }, evidence: [
    { book: "haggai", ref: "1:1", quote: "Joshua the son of Josedech, the high priest" },
    { book: "zechariah", ref: "6:11", quote: "Joshua the son of Josedech, the high priest" } ] },
  { ids: { "ezra": "darius", "haggai": "darius" }, evidence: [
    { book: "ezra", ref: "4:24", quote: "the second year of the reign of Darius king of Persia" },
    { book: "haggai", ref: "1:1", quote: "In the second year of Darius the king" } ] },
  { ids: { "haggai": "darius", "zechariah": "darius" }, evidence: [
    { book: "haggai", ref: "1:1", quote: "In the second year of Darius the king" },
    { book: "zechariah", ref: "1:1", quote: "in the second year of Darius" } ] },
  { ids: { "1kings": "elijah", "malachi": "elijah" }, evidence: [
    { book: "1kings", ref: "18:36", quote: "Elijah the prophet" },
    { book: "malachi", ref: "4:5", quote: "Elijah the prophet" } ] }
];
